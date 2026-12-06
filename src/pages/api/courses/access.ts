import type { APIRoute } from "astro";
import {
    clearSessionCookie,
    jsonResponse,
    readAccessState,
    readSessionToken,
} from "../../../lib/server/w1do/courses-auth";

/**
 * GET /api/courses/access — состояние посетителя для острова и страницы возврата.
 * Без cookie отвечаем только планом: платный контент и токен в ответ не попадают.
 */

export const prerender = false;

export const GET: APIRoute = async ({ cookies, url }) => {
    const token = readSessionToken(cookies);
    if (!token) {
        const { plan } = await readAccessState(undefined);
        return jsonResponse({ authenticated: false, plan });
    }

    const access = await readAccessState(token);
    if (!access.authenticated) {
        // Платформа ответила 401: сессии больше нет, cookie убираем.
        clearSessionCookie(cookies, url);
        return jsonResponse({ authenticated: false, plan: access.plan });
    }

    return jsonResponse(access);
};
