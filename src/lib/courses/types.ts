/**
 * Модель данных раздела /courses: категории-кластеры, курсы и уроки.
 * Источник — коллекции CMS; если они недоступны, каталог собирается из seed.ts.
 * Поле body урока хранит HTML (как в других коллекциях CMS) и выводится через set:html.
 */

export type CourseLevel = "beginner" | "middle" | "advanced";

export interface CourseFaq {
    question: string;
    answer: string;
}

export interface CourseCategory {
    slug: string;
    title: string;
    h1: string;
    description: string;
    seoTitle: string;
    seoDescription: string;
    order: number;
    /** HTML-текст SEO-блока: h2/h3/p/ul/li/a. Для пустого кластера — текст под запрос. */
    seoText: string;
    /** Вопросы кластера: выводятся в SEO-блоке и в FAQPage JSON-LD. */
    faq?: CourseFaq[];
    /** Ключевые фразы кластера: только для текстов, в разметку не выводятся. */
    keywords: string[];
    intro?: string;
}

export interface Course {
    slug: string;
    categorySlug: string;
    title: string;
    description: string;
    seoTitle: string;
    seoDescription: string;
    level: CourseLevel;
    order: number;
    summary?: string;
    /** HTML-текст SEO-блока страницы курса: h2/h3/p/ul/li/a. */
    seoText?: string;
    /** Вопросы страницы курса: выводятся в FAQ-секции и в FAQPage JSON-LD. */
    faq?: CourseFaq[];
    /** Ключевые фразы курса: только для текстов, в разметку не выводятся. */
    keywords?: string[];
    /** Вводный абзац первого экрана страницы курса. */
    intro?: string;
    lessonSlugs: string[];
}

export interface Lesson {
    slug: string;
    courseSlug: string;
    title: string;
    summary: string;
    order: number;
    isFree: boolean;
    durationMinutes?: number;
    /** Ссылка на видео в S3; пока пусто — на месте плеера выводится пометка «Скоро появится видео». */
    videoUrl?: string;
    /** Тело урока: HTML. Тело платного урока не попадает в HTML без grants_access. */
    body?: string;
}

/** Урок в том виде, в котором его можно отдавать посетителю. */
export interface PublicLesson {
    slug: string;
    title: string;
    summary: string;
    order: number;
    isFree: boolean;
    durationMinutes?: number;
    videoUrl?: string;
    body?: string;
}

/** План подписки из каталога бэкенда: цена в минорных единицах валюты. */
export interface CoursesPlan {
    code: string;
    name: string;
    priceMinor: number;
    currency: string;
}

export interface CoursesCatalog {
    categories: CourseCategory[];
    courses: Course[];
    lessons: Lesson[];
}

/** Посетитель раздела курсов. Приходит из /api/v1/auth/* и GET /api/v1/auth/me без токена. */
export interface CoursesUser {
    id?: number | string;
    name?: string;
    email?: string;
}

/** Платёж по подписке: после создания у него есть ссылка на страницу оплаты. */
export interface CoursesPayment {
    id?: number | string;
    status?: string;
    amountMinor?: number;
    currency?: string;
    redirectUrl?: string;
}

/** Подписка посетителя из GET /api/v1/pay/subscriptions. */
export interface CoursesSubscription {
    id?: number | string;
    status: string;
    grantsAccess: boolean;
    currentPeriodEndsAt?: string;
    payment?: CoursesPayment;
}

/** Ответ GET /api/courses/access: что можно показать текущему посетителю. */
export interface CoursesAccess {
    authenticated: boolean;
    user?: CoursesUser;
    subscription?: CoursesSubscription;
    /** Цена и код плана нужны офферу и модалке: в гостевом HTML их нет. */
    plan: CoursesPlan;
}

/** Тело и видео урока: отдаётся только при grants_access = true либо для бесплатного урока. */
export interface CoursesLessonContent {
    title: string;
    summary?: string;
    body?: string;
    videoUrl?: string;
}

/** Ошибка API раздела курсов: свои сообщения или маппинг ответа платформы. */
export interface CoursesApiError {
    code: string;
    message: string;
    details?: Record<string, string[]>;
}
