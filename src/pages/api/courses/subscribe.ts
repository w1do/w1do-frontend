import { createHash } from "node:crypto";
import type { APIRoute } from "astro";
import { getCoursesPlan } from "../../../lib/server/w1do/courses";
import {
    clearSessionCookie,
    coursesReturnUrl,
    createSubscription,
    errorResponse,
    fetchMe,
    idempotencyKey,
    jsonResponse,
    platformFailure,
    readJsonPayload,
    readSessionToken,
    sanitizeReturnPath,
} from "../../../lib/server/w1do/courses-auth";

/**
 * POST /api/courses/subscribe — оформление подписки на курсы.
 * Без cookie отвечаем 401: гостю сначала нужно войти или зарегистрироваться.
 * Ключ идемпотентности берём из заголовка клиента, иначе считаем сами.
 */

export const prerender = false;

const MAX_BODY_BYTES = 4 * 1024;
const IDEMPOTENCY_PATTERN = /^[A-Za-z0-9._:-]{8,200}$/;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

export const POST: APIRoute = async ({ request, cookies, url }) => {
    const token = readSessionToken(cookies);
    if (!token) return errorResponse(platformFailure(401, "unauthenticated", "Войдите, чтобы оформить подписку."));

    const payload = await readJsonPayload(request, MAX_BODY_BYTES);
    if (payload === "too-large") {
        return jsonResponse({ error: { code: "validation_failed", message: "Слишком длинный запрос." } }, 413);
    }
    if (payload === "unreadable") {
        return jsonResponse({ error: { code: "validation_failed", message: "Некорректный формат запроса." } }, 400);
    }

    const plan = await getCoursesPlan();
    const requestedPlan = text(payload.planCode);
    if (requestedPlan && requestedPlan !== plan.code) {
        return jsonResponse({
            error: { code: "validation_failed", message: "Этот план недоступен для подписки на курсы." },
        }, 422);
    }

    // Ключ идемпотентности: uid посетителя нужен только для детерминированного ключа.
    const me = await fetchMe(token);
    if (!me.ok) {
        if (me.status === 401) clearSessionCookie(cookies, url);
        return errorResponse(me);
    }
    const headerKey = text(request.headers.get("idempotency-key"));
    const uid = me.data?.id ?? createHash("sha256").update(token).digest("hex");
    const key = IDEMPOTENCY_PATTERN.test(headerKey) ? headerKey : idempotencyKey(uid, plan.code);

    const result = await createSubscription(token, plan.code, coursesReturnUrl(sanitizeReturnPath(payload.to)), key);
    if (!result.ok) {
        if (result.status === 401) clearSessionCookie(cookies, url);
        return errorResponse(result);
    }

    const subscription = result.data.subscription;
    const payment = result.data.payment;
    if (!payment?.redirectUrl) {
        console.error("[courses] платформа не вернула ссылку на оплату.");
        return errorResponse(platformFailure(502, "provider_error", "Платёж не создан. Попробуйте позже."));
    }

    return jsonResponse({
        subscription: subscription
            ? {
                status: subscription.status,
                grantsAccess: subscription.grantsAccess,
                currentPeriodEndsAt: subscription.currentPeriodEndsAt,
            }
            : null,
        payment: {
            status: payment.status,
            amountMinor: payment.amountMinor,
            currency: payment.currency,
            redirectUrl: payment.redirectUrl,
        },
    });
};
