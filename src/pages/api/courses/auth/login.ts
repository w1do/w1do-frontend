import type { APIRoute } from "astro";
import {
    jsonResponse,
    platformLogin,
    readJsonPayload,
    setSessionCookie,
} from "../../../../lib/server/w1do/courses-auth";

/**
 * POST /api/courses/auth/login — вход посетителя в раздел курсов.
 * Прокси на /api/v1/auth/login платформы: токен остаётся в httpOnly-cookie,
 * в ответе только данные посетителя.
 */

export const prerender = false;

const MAX_BODY_BYTES = 8 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_PASSWORD_LENGTH = 200;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

export const POST: APIRoute = async ({ request, cookies, url }) => {
    const payload = await readJsonPayload(request, MAX_BODY_BYTES);
    if (payload === "too-large") {
        return jsonResponse({ error: { code: "validation_failed", message: "Слишком длинный запрос." } }, 413);
    }
    if (payload === "unreadable") {
        return jsonResponse({ error: { code: "validation_failed", message: "Некорректный формат запроса." } }, 400);
    }

    const email = text(payload.email);
    const password = typeof payload.password === "string" ? payload.password : "";
    const details: Record<string, string[]> = {};
    if (!EMAIL_PATTERN.test(email) || email.length > MAX_EMAIL_LENGTH) details.email = ["Укажите корректный email."];
    if (!password || password.length > MAX_PASSWORD_LENGTH) details.password = ["Введите пароль."];
    if (Object.keys(details).length) {
        return jsonResponse({ error: { code: "validation_failed", message: "Проверьте заполнение полей.", details } }, 422);
    }

    const result = await platformLogin(email.toLowerCase(), password);
    if (!result.ok) {
        // Платформа отвечает 422 и английским текстом: для входа это неверная пара email/пароль.
        const message = result.status === 422 ? "Неверный email или пароль." : result.message;
        return jsonResponse({ error: { code: result.code, message } }, result.status, result.retryAfterSeconds
            ? { "Retry-After": String(result.retryAfterSeconds) }
            : {});
    }

    setSessionCookie(cookies, result.data.token, url);
    return jsonResponse({ user: result.data.user ?? null });
};
