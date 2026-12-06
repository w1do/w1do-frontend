import type { APIRoute } from "astro";
import {
    jsonResponse,
    platformRegister,
    readJsonPayload,
    setSessionCookie,
} from "../../../../lib/server/w1do/courses-auth";

/**
 * POST /api/courses/auth/register — регистрация посетителя раздела курсов.
 * Прокси на /api/v1/auth/register платформы: токен остаётся в httpOnly-cookie,
 * в ответе только данные посетителя.
 */

export const prerender = false;

const MAX_BODY_BYTES = 8 * 1024;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 200;
const MAX_NAME_LENGTH = 100;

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
    const name = text(payload.name);
    const details: Record<string, string[]> = {};
    if (!EMAIL_PATTERN.test(email) || email.length > MAX_EMAIL_LENGTH) details.email = ["Укажите корректный email."];
    if (password.length < MIN_PASSWORD_LENGTH || password.length > MAX_PASSWORD_LENGTH) {
        details.password = [`Пароль не короче ${MIN_PASSWORD_LENGTH} символов.`];
    }
    if (!name || name.length > MAX_NAME_LENGTH) details.name = ["Укажите имя."];
    if (Object.keys(details).length) {
        return jsonResponse({ error: { code: "validation_failed", message: "Проверьте заполнение полей.", details } }, 422);
    }

    const result = await platformRegister(email.toLowerCase(), password, name);
    if (!result.ok) {
        const message = result.status === 422
            ? "Не удалось создать аккаунт. Проверьте email и пароль — возможно, такой email уже зарегистрирован."
            : result.message;
        return jsonResponse({ error: { code: result.code, message } }, result.status, result.retryAfterSeconds
            ? { "Retry-After": String(result.retryAfterSeconds) }
            : {});
    }

    setSessionCookie(cookies, result.data.token, url);
    return jsonResponse({ user: result.data.user ?? null });
};
