import type { APIRoute } from "astro";
import { getCourse, getCourseLessons } from "../../../lib/server/w1do/courses";
import {
    clearSessionCookie,
    errorResponse,
    hasCourseAccess,
    jsonResponse,
    platformFailure,
    readJsonPayload,
    readSessionToken,
} from "../../../lib/server/w1do/courses-auth";

/**
 * POST /api/courses/lesson — тело и видео урока для острова разблокировки.
 * Без cookie и без grants_access отвечаем 402 и не отдаём ни тела, ни ссылки на видео.
 * Бесплатный урок отдаём сразу: он открыт и в серверной разметке.
 */

export const prerender = false;

const MAX_BODY_BYTES = 4 * 1024;
const SLUG_PATTERN = /^[a-z0-9-]{1,64}$/;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

export const POST: APIRoute = async ({ request, cookies, url }) => {
    const payload = await readJsonPayload(request, MAX_BODY_BYTES);
    if (payload === "too-large") {
        return jsonResponse({ error: { code: "validation_failed", message: "Слишком длинный запрос." } }, 413);
    }
    if (payload === "unreadable") {
        return jsonResponse({ error: { code: "validation_failed", message: "Некорректный формат запроса." } }, 400);
    }

    const categorySlug = text(payload.categorySlug);
    const courseSlug = text(payload.courseSlug);
    const lessonSlug = text(payload.lessonSlug);
    if (![categorySlug, courseSlug, lessonSlug].every(value => SLUG_PATTERN.test(value))) {
        return jsonResponse({ error: { code: "validation_failed", message: "Некорректный адрес урока." } }, 422);
    }

    const course = await getCourse(categorySlug, courseSlug);
    const lesson = course ? (await getCourseLessons(course.slug)).find(item => item.slug === lessonSlug) : undefined;
    if (!course || !lesson) {
        return errorResponse(platformFailure(404, "not_found", "Такого урока нет."));
    }

    const content = { title: lesson.title, summary: lesson.summary, body: lesson.body, videoUrl: lesson.videoUrl };
    if (lesson.isFree) return jsonResponse(content);

    const token = readSessionToken(cookies);
    if (!token) return errorResponse(platformFailure(402, "subscription_required", "Урок открывается по подписке."));

    const access = await hasCourseAccess(token);
    if (access.sessionExpired) {
        clearSessionCookie(cookies, url);
        return errorResponse(platformFailure(401, "unauthenticated", "Сессия истекла. Войдите снова."));
    }
    if (!access.grantsAccess) return errorResponse(platformFailure(402, "subscription_required", "Урок открывается по подписке."));

    return jsonResponse(content);
};
