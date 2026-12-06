import type { APIRoute } from "astro";
import {
    clearSessionCookie,
    jsonResponse,
    platformLogout,
    readSessionToken,
} from "../../../../lib/server/w1do/courses-auth";

/**
 * POST /api/courses/auth/logout — выход посетителя.
 * Cookie снимаем всегда: даже если платформа не ответила, на сайте сессии больше нет.
 */

export const prerender = false;

export const POST: APIRoute = async ({ cookies, url }) => {
    await platformLogout(readSessionToken(cookies));
    clearSessionCookie(cookies, url);
    return jsonResponse({ ok: true });
};
