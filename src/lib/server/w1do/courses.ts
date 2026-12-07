import {
    COURSES_CATEGORIES_COLLECTION,
    COURSES_COLLECTION,
    COURSES_LESSONS_COLLECTION,
    COURSES_PLAN_CODE,
    LEADS_API_BASE_URL,
    LEADS_API_KEY,
} from "astro:env/server";
import { cached } from "../cache";
import { seedCategories, seedCourses, seedLessons } from "../../courses/seed";
import type {
    Course,
    CourseCategory,
    CourseFaq,
    CourseLevel,
    CoursesCatalog,
    CoursesPlan,
    Lesson,
    PublicLesson,
} from "../../courses/types";

/**
 * Каталог курсов из коллекций W1DO.
 * Источник выбирается целиком: если коллекции курсов недоступны (404, 429, 503, сеть)
 * или пусты, страницы собираются из встроенного набора seed.ts. Источники не смешиваются.
 */

const DEFAULT_API_URL = "https://backend.w1do.ru";
// Бэкенд ограничивает per_page: при значении больше 48 отвечает 422.
const PAGE_SIZE = 48;
// v3: у курсов появились seoText, faq, keywords и intro — старый кеш в Redis другой формы.
const CATALOG_KEY = "w1do:courses-catalog:v3";
const PLAN_KEY = "w1do:courses-plan";
const CACHE_TTL_MS = 300_000;
const CACHE_STALE_MS = 86_400_000;

const DEFAULT_CATEGORIES_COLLECTION = "course-categories";
const DEFAULT_COURSES_COLLECTION = "courses";
const DEFAULT_LESSONS_COLLECTION = "course-lessons";
const DEFAULT_PLAN_CODE = "courses";
const FALLBACK_PLAN: Omit<CoursesPlan, "code"> = { name: "Подписка на курсы", priceMinor: 250_000, currency: "RUB" };

interface ContentEntry {
    title?: string | null;
    slug?: string | null;
    status?: string | null;
    position?: number | null;
    seo_title?: string | null;
    seo_description?: string | null;
    values?: Record<string, unknown> | null;
}

interface EntriesResponse {
    data?: ContentEntry[];
    meta?: { last_page?: number };
}

interface PlanApiEntry {
    code?: string;
    name?: string;
    price_minor?: number;
    currency?: string;
    archived?: boolean;
}

const text = (value: unknown, fallback = ""): string =>
    typeof value === "string" && value.trim() ? value.trim() : fallback;

const slugOf = (value: unknown): string => {
    const slug = text(value);
    return /^[a-z0-9-]+$/.test(slug) ? slug : "";
};

const list = (value: unknown): string[] => {
    if (Array.isArray(value)) {
        return value.map(item => (typeof item === "string" ? item.trim() : "")).filter(Boolean);
    }
    if (typeof value === "string") return value.split(",").map(item => item.trim()).filter(Boolean);
    return [];
};

/** Ключи храним строчными и без повторов: в разметку они не выводятся. */
const keywordList = (value: unknown): string[] =>
    [...new Set(list(value).map(item => item.toLowerCase()))];

/** Вопросы могут прийти массивом объектов или JSON-строкой из CMS. */
const faqList = (value: unknown): CourseFaq[] => {
    let items: unknown = value;
    if (typeof value === "string") {
        try {
            items = JSON.parse(value);
        } catch {
            return [];
        }
    }
    if (!Array.isArray(items)) return [];
    return items.flatMap((item) => {
        if (!item || typeof item !== "object") return [];
        const entry = item as { question?: unknown; answer?: unknown };
        const question = text(entry.question);
        const answer = text(entry.answer);
        return question && answer ? [{ question, answer }] : [];
    });
};

const flag = (value: unknown, fallback = false): boolean => {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value === 1;
    if (typeof value === "string") return ["1", "true", "yes", "да"].includes(value.trim().toLowerCase());
    return fallback;
};

const positive = (value: unknown): number | undefined => {
    const parsed = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : undefined;
};

const httpsUrl = (value: unknown): string | undefined => {
    const url = text(value);
    return /^https?:\/\//i.test(url) ? url : undefined;
};

function orderOf(entry: ContentEntry, values: Record<string, unknown>): number {
    if (typeof entry.position === "number") return entry.position;
    return positive(values.order) ?? 0;
}

function normalizeLevel(value: unknown): CourseLevel {
    const level = text(value).toLowerCase();
    return level === "beginner" || level === "middle" || level === "advanced" ? level : "beginner";
}

function collectionSlug(value: string | undefined, fallback: string): string {
    return slugOf(value) || fallback;
}

function mapCategory(entry: ContentEntry): CourseCategory | null {
    const slug = slugOf(entry.slug);
    const title = text(entry.title);
    if (!slug || !title) return null;
    const values = entry.values || {};
    const description = text(values.description) || text(entry.seo_description) || title;
    const faq = faqList(values.faq);

    return {
        slug,
        title,
        h1: text(values.h1, title),
        description,
        seoTitle: text(entry.seo_title) || text(values.seo_title) || title,
        seoDescription: text(entry.seo_description) || text(values.seo_description) || description,
        order: orderOf(entry, values),
        seoText: text(values.seo_text),
        faq: faq.length ? faq : undefined,
        keywords: keywordList(values.keywords),
        intro: text(values.intro) || undefined,
    };
}

function mapCourse(entry: ContentEntry): Course | null {
    const slug = slugOf(entry.slug);
    const title = text(entry.title);
    const categorySlug = slugOf((entry.values || {}).category_slug);
    if (!slug || !title || !categorySlug) return null;
    const values = entry.values || {};
    const faq = faqList(values.faq);

    return {
        slug,
        categorySlug,
        title,
        description: text(values.description) || title,
        seoTitle: text(entry.seo_title) || text(values.seo_title) || title,
        seoDescription: text(entry.seo_description) || text(values.seo_description) || text(values.description) || title,
        level: normalizeLevel(values.level),
        order: orderOf(entry, values),
        summary: text(values.summary) || undefined,
        seoText: text(values.seo_text) || undefined,
        faq: faq.length ? faq : undefined,
        keywords: keywordList(values.keywords),
        intro: text(values.intro) || undefined,
        lessonSlugs: list(values.lesson_slugs).length ? list(values.lesson_slugs) : list(values.lessons),
    };
}

function mapLesson(entry: ContentEntry): Lesson | null {
    const slug = slugOf(entry.slug);
    const title = text(entry.title);
    if (!slug || !title) return null;
    const values = entry.values || {};

    return {
        slug,
        courseSlug: slugOf(values.course_slug),
        title,
        summary: text(values.summary) || text(values.description),
        order: orderOf(entry, values),
        isFree: flag(values.is_free),
        durationMinutes: positive(values.duration_minutes),
        videoUrl: httpsUrl(values.video_url),
        body: text(values.body) || undefined,
    };
}

const byOrder = <T extends { order: number; slug: string }>(a: T, b: T): number =>
    a.order - b.order || a.slug.localeCompare(b.slug);

/** Связывает уроки с курсами и отбрасывает записи, которые не попали в каталог. */
function assembleCatalog(
    rawCategories: CourseCategory[],
    rawCourses: Course[],
    rawLessons: Lesson[],
): CoursesCatalog {
    const categories = [...rawCategories].sort(byOrder);
    const categorySlugs = new Set(categories.map(category => category.slug));
    const lessonsByCourse = new Map<string, Lesson[]>();
    for (const lesson of rawLessons) {
        if (!lesson.courseSlug) continue;
        lessonsByCourse.set(lesson.courseSlug, [...(lessonsByCourse.get(lesson.courseSlug) || []), lesson]);
    }
    const lessonBySlug = new Map(rawLessons.map(lesson => [lesson.slug, lesson]));

    const seen = new Set<string>();
    const courses: Course[] = [];
    for (const course of [...rawCourses].sort(byOrder)) {
        if (!categorySlugs.has(course.categorySlug) || seen.has(course.slug)) continue;
        const attached = (lessonsByCourse.get(course.slug) || []).sort(byOrder);
        const lessonSlugs = attached.length
            ? attached.map(lesson => lesson.slug)
            : course.lessonSlugs.filter(slug => lessonBySlug.has(slug));
        if (!lessonSlugs.length) continue;
        seen.add(course.slug);
        courses.push({ ...course, lessonSlugs });
    }

    const allowed = new Set(courses.flatMap(course => course.lessonSlugs));
    const lessons = rawLessons
        .filter(lesson => allowed.has(lesson.slug))
        .map(lesson => lesson.courseSlug ? lesson : { ...lesson, courseSlug: ownerOf(lesson.slug, courses) })
        .sort(byOrder);

    return { categories, courses, lessons };
}

function ownerOf(lessonSlug: string, courses: Course[]): string {
    return courses.find(course => course.lessonSlugs.includes(lessonSlug))?.slug || "";
}

async function fetchEntries(collection: string): Promise<ContentEntry[]> {
    if (!LEADS_API_KEY) throw new Error("W1DO API key is not configured.");
    const baseUrl = LEADS_API_BASE_URL || DEFAULT_API_URL;
    const entries: ContentEntry[] = [];
    let page = 1;
    let lastPage = 1;

    do {
        const url = new URL(`/api/v1/content/collections/${collection}/entries`, baseUrl);
        url.searchParams.set("locale", "ru");
        url.searchParams.set("per_page", String(PAGE_SIZE));
        url.searchParams.set("page", String(page));
        const response = await fetch(url, {
            headers: { Accept: "application/json", "X-Api-Key": LEADS_API_KEY },
            signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) {
            throw new Error(`W1DO courses API returned HTTP ${response.status} for "${collection}".`);
        }
        const result = await response.json() as EntriesResponse;
        if (!Array.isArray(result.data)) {
            throw new Error(`W1DO courses API returned invalid data for "${collection}".`);
        }
        entries.push(...result.data);
        lastPage = Math.max(1, result.meta?.last_page || 1);
        page += 1;
    } while (page <= lastPage);

    return entries.filter(entry => entry.status === "published");
}

async function loadCatalog(): Promise<CoursesCatalog> {
    try {
        const [categoryEntries, courseEntries, lessonEntries] = await Promise.all([
            fetchEntries(collectionSlug(COURSES_CATEGORIES_COLLECTION, DEFAULT_CATEGORIES_COLLECTION)),
            fetchEntries(collectionSlug(COURSES_COLLECTION, DEFAULT_COURSES_COLLECTION)),
            fetchEntries(collectionSlug(COURSES_LESSONS_COLLECTION, DEFAULT_LESSONS_COLLECTION)),
        ]);
        const categories = categoryEntries.map(mapCategory).filter((item): item is CourseCategory => item !== null);
        const courses = courseEntries.map(mapCourse).filter((item): item is Course => item !== null);
        const lessons = lessonEntries.map(mapLesson).filter((item): item is Lesson => item !== null);
        const catalog = assembleCatalog(categories, courses, lessons);
        if (!catalog.categories.length || !catalog.courses.length) {
            throw new Error("коллекции категорий или курсов пусты");
        }
        return catalog;
    } catch (error) {
        console.warn(`[courses] Каталог из CMS недоступен (${error instanceof Error ? error.message : "unknown error"}). Показываем встроенный набор.`);
        return assembleCatalog(seedCategories, seedCourses, seedLessons);
    }
}

export async function loadCoursesCatalog(): Promise<CoursesCatalog> {
    return cached(CATALOG_KEY, { ttlMs: CACHE_TTL_MS, staleMs: CACHE_STALE_MS }, loadCatalog);
}

export async function getCategories(): Promise<CourseCategory[]> {
    return (await loadCoursesCatalog()).categories;
}

export async function getCategory(categorySlug: string): Promise<CourseCategory | undefined> {
    if (!slugOf(categorySlug)) return undefined;
    return (await loadCoursesCatalog()).categories.find(category => category.slug === categorySlug);
}

export async function getCourses(categorySlug?: string): Promise<Course[]> {
    const courses = (await loadCoursesCatalog()).courses;
    if (!categorySlug) return courses;
    return courses.filter(course => course.categorySlug === categorySlug);
}

export async function getCourse(categorySlug: string, courseSlug: string): Promise<Course | undefined> {
    if (!slugOf(categorySlug) || !slugOf(courseSlug)) return undefined;
    const catalog = await loadCoursesCatalog();
    if (!catalog.categories.some(category => category.slug === categorySlug)) return undefined;
    return catalog.courses.find(course => course.categorySlug === categorySlug && course.slug === courseSlug);
}

export async function getCourseLessons(courseSlug: string): Promise<Lesson[]> {
    if (!slugOf(courseSlug)) return [];
    const catalog = await loadCoursesCatalog();
    const course = catalog.courses.find(item => item.slug === courseSlug);
    if (!course) return [];
    const bySlug = new Map(catalog.lessons.map(lesson => [lesson.slug, lesson]));
    return course.lessonSlugs
        .map(slug => bySlug.get(slug))
        .filter((lesson): lesson is Lesson => lesson !== undefined);
}

/**
 * Урок для посетителя. Тело и ссылка на видео есть только у открытого урока:
 * первый урок (isFree) или любой урок при grantsAccess === true.
 */
export function publicLessonView(lesson: Lesson, options: { grantsAccess?: boolean } = {}): PublicLesson {
    const view: PublicLesson = {
        slug: lesson.slug,
        title: lesson.title,
        summary: lesson.summary,
        order: lesson.order,
        isFree: lesson.isFree,
        durationMinutes: lesson.durationMinutes,
    };
    if (!lesson.isFree && options.grantsAccess !== true) return view;
    return { ...view, videoUrl: lesson.videoUrl, body: lesson.body };
}

function fallbackPlan(): CoursesPlan {
    return { code: slugOf(COURSES_PLAN_CODE) || DEFAULT_PLAN_CODE, ...FALLBACK_PLAN };
}

async function loadPlan(): Promise<CoursesPlan> {
    const code = slugOf(COURSES_PLAN_CODE) || DEFAULT_PLAN_CODE;
    try {
        if (!LEADS_API_KEY) throw new Error("W1DO API key is not configured.");
        const baseUrl = LEADS_API_BASE_URL || DEFAULT_API_URL;
        const response = await fetch(new URL("/api/v1/pay/plans", baseUrl), {
            headers: { Accept: "application/json", "X-Api-Key": LEADS_API_KEY },
            signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) throw new Error(`W1DO plans API returned HTTP ${response.status}.`);
        const result = await response.json() as { data?: PlanApiEntry[] };
        const plans = Array.isArray(result.data) ? result.data : [];
        const plan = plans.find(item => item.code === code && !item.archived);
        if (!plan) throw new Error(`план "${code}" не найден в каталоге`);
        return {
            code,
            name: text(plan.name, FALLBACK_PLAN.name),
            priceMinor: positive(plan.price_minor) ?? FALLBACK_PLAN.priceMinor,
            currency: text(plan.currency, FALLBACK_PLAN.currency),
        };
    } catch (error) {
        console.warn(`[courses] Каталог планов недоступен (${error instanceof Error ? error.message : "unknown error"}). Цена подписки — из настроек сайта.`);
        return fallbackPlan();
    }
}

export async function getCoursesPlan(): Promise<CoursesPlan> {
    return cached(PLAN_KEY, { ttlMs: CACHE_TTL_MS, staleMs: CACHE_STALE_MS }, loadPlan);
}
