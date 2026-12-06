import type { APIRoute } from "astro";
import { getCoursesPlan } from "../../../lib/server/w1do/courses";
import { jsonResponse } from "../../../lib/server/w1do/courses-auth";

/**
 * GET /api/courses/plan — цена и код плана подписки для оффера и модалки.
 * Пока плана нет в каталоге платформы, отдаёт значение из настроек сайта.
 */

export const prerender = false;

export const GET: APIRoute = async () => {
    const plan = await getCoursesPlan();
    return jsonResponse(plan);
};
