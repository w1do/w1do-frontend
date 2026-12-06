import { createHash } from "node:crypto";
import type { AstroCookies } from "astro";
import { LEADS_API_BASE_URL, LEADS_API_KEY } from "astro:env/server";
import { readBoundedBody } from "../leads/read-request-body";
import { SITE_ORIGIN } from "../../site";
import { getCoursesPlan } from "./courses";
import type {
    CoursesAccess,
    CoursesPayment,
    CoursesSubscription,
    CoursesUser,
} from "../../courses/types";

/**
 * Сессия посетителя в разделе курсов и прокси к платформе W1DO.
 * Токен платформы живёт только в httpOnly-cookie: страницы и API проверяют доступ
 * сами, браузерный JS токена не видит и в JSON он не попадает.
 */

/** Имя cookie сессии посетителя. Меняется только здесь. */
export const COURSES_SESSION_COOKIE = "aicraft_courses_token";
/** Срок жизни cookie сессии — 30 дней, как у токена платформы. */
export const COURSES_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export const COURSES_NO_STORE = "no-store, max-age=0";
export const COURSES_UNAVAILABLE = "Сервис временно недоступен, попробуйте позже.";
export const COURSES_NETWORK_ERROR = "Не удалось связаться с сервисом оплаты. Проверьте соединение и попробуйте снова.";

const DEFAULT_API_URL = "https://backend.w1do.ru";
const REQUEST_TIMEOUT_MS = 10_000;
// Статусы платформы, которые отдаём клиенту как есть: у них есть понятный code.
const PASSTHROUGH_STATUSES = new Set([400, 401, 402, 403, 404, 409, 422, 429, 503]);
const SESSION_TOKEN_PATTERN = /^[\x21-\x7e]{16,4096}$/;

const CODES = {
    unauthenticated: "unauthenticated",
    validation: "validation_failed",
    notFound: "not_found",
    forbidden: "forbidden",
    planFeature: "plan_feature_required",
    rateLimited: "too_many_attempts",
    unavailable: "service_unavailable",
    provider: "provider_error",
} as const;

/** Русские сообщения по коду платформы: английские тексты API в интерфейс не выводим. */
const MESSAGES: Record<string, string> = {
    unauthenticated: "Войдите, чтобы продолжить.",
    validation_failed: "Проверьте заполнение полей.",
    plan_feature_required: "Для оформления подписки нужен доступ к плану.",
    forbidden: "Действие недоступно для этого аккаунта.",
    not_found: "Не нашли запись на платформе.",
    too_many_attempts: "Слишком много запросов, повторите позже.",
    service_unavailable: COURSES_UNAVAILABLE,
    provider_error: "Платформа не приняла запрос. Попробуйте позже.",
};

/** Ошибка платформы или сети в том виде, в котором её отдаёт наш API. */
export interface PlatformFailure {
    ok: false;
    /** HTTP-статус ответа нашему клиенту. */
    status: number;
    code: string;
    message: string;
    details?: Record<string, string[]>;
    /** Секунды из Retry-After: есть только у 429 и 503. */
    retryAfterSeconds?: number;
}

export type PlatformResult<T> = { ok: true; data: T } | PlatformFailure;

export interface CourseAccessCheck {
    grantsAccess: boolean;
    /** Платформа ответила 401: cookie пора снять. */
    sessionExpired: boolean;
}

interface RequestOptions {
    path: string;
    method?: "GET" | "POST";
    token?: string;
    body?: unknown;
    idempotencyKey?: string;
}

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

const positive = (value: unknown): number | undefined => {
    const parsed = typeof value === "number" ? value : Number.parseInt(String(value ?? ""), 10);
    return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : undefined;
};

const flag = (value: unknown): boolean => {
    if (typeof value === "boolean") return value;
    if (typeof value === "number") return value === 1;
    if (typeof value === "string") return ["1", "true", "yes"].includes(value.trim().toLowerCase());
    return false;
};

/** Токен платформы приходит из cookie: проверяем формат, прежде чем уйти с ним в сеть. */
export function isSessionToken(value: unknown): value is string {
    return typeof value === "string" && SESSION_TOKEN_PATTERN.test(value);
}

function readRetryAfter(value: string | null): number | undefined {
    const seconds = Number.parseInt(value || "", 10);
    return Number.isFinite(seconds) && seconds > 0 ? Math.min(seconds, 3600) : undefined;
}

function readDetails(value: unknown): Record<string, string[]> | undefined {
    if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
    const entries = Object.entries(value as Record<string, unknown>)
        .map(([field, messages]): [string, string[]] => [
            field,
            (Array.isArray(messages) ? messages : [messages]).filter((item): item is string => typeof item === "string"),
        ])
        .filter(([, messages]) => messages.length > 0);
    return entries.length ? Object.fromEntries(entries) : undefined;
}

function failure(status: number, code: string, message: string, extra: Partial<PlatformFailure> = {}): PlatformFailure {
    return { ok: false, status, code, message, ...extra };
}

/** Своя ошибка в том же виде, что и ответ платформы. */
export const platformFailure = failure;

async function readEnvelope(response: Response): Promise<Record<string, unknown> | null> {
    try {
        const parsed = await response.json();
        return parsed && typeof parsed === "object" ? parsed as Record<string, unknown> : null;
    } catch {
        return null;
    }
}

/**
 * Запрос к платформе с нашим ключом и токеном посетителя.
 * В лог уходят только путь, статус и code: тело ответа и токен не пишем.
 */
async function platformRequest<T>(options: RequestOptions): Promise<PlatformResult<T>> {
    const apiKey = LEADS_API_KEY;
    if (!apiKey) {
        console.error(`[courses] LEADS_API_KEY не задан: запрос ${options.path} не отправлен.`);
        return failure(503, CODES.unavailable, COURSES_UNAVAILABLE);
    }

    const url = new URL(options.path, LEADS_API_BASE_URL || DEFAULT_API_URL);
    const headers: Record<string, string> = { Accept: "application/json", "X-Api-Key": apiKey };
    if (options.token) headers.Authorization = `Bearer ${options.token}`;
    if (options.body !== undefined) headers["Content-Type"] = "application/json";
    if (options.idempotencyKey) headers["Idempotency-Key"] = options.idempotencyKey;

    let response: Response;
    try {
        response = await fetch(url, {
            method: options.method ?? "GET",
            headers,
            body: options.body === undefined ? undefined : JSON.stringify(options.body),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });
    } catch {
        console.error(`[courses] платформа недоступна: ${options.method ?? "GET"} ${options.path}`);
        return failure(503, CODES.unavailable, COURSES_UNAVAILABLE);
    }

    const envelope = await readEnvelope(response);

    if (!response.ok) {
        const rawError = envelope?.error;
        const error = rawError && typeof rawError === "object" ? rawError as Record<string, unknown> : {};
        const code = text(error.code) || CODES.provider;
        const traceId = text(error.trace_id);
        console.error(
            `[courses] платформа отклонила запрос: ${options.path} status=${response.status} code=${code}`,
            traceId ? `trace_id=${traceId}` : "",
        );
        const status = PASSTHROUGH_STATUSES.has(response.status) ? response.status : 502;
        const message = MESSAGES[code] || (status === 502 ? MESSAGES.provider_error : "Не удалось выполнить запрос. Попробуйте позже.");
        return failure(status, status === 502 ? CODES.provider : code, message, {
            details: status === 502 ? undefined : readDetails(error.details),
            retryAfterSeconds: readRetryAfter(response.headers.get("retry-after")),
        });
    }

    if (!envelope) return failure(502, CODES.provider, MESSAGES.provider_error);
    return { ok: true, data: (envelope.data ?? envelope) as T };
}

function mapUser(value: unknown): CoursesUser | undefined {
    if (!value || typeof value !== "object") return undefined;
    const raw = value as Record<string, unknown>;
    const id = typeof raw.id === "number" || typeof raw.id === "string" ? raw.id : undefined;
    const user: CoursesUser = {};
    if (id !== undefined) user.id = id;
    if (text(raw.name)) user.name = text(raw.name);
    if (text(raw.email)) user.email = text(raw.email);
    return Object.keys(user).length ? user : undefined;
}

function mapPayment(value: unknown): CoursesPayment | undefined {
    if (!value || typeof value !== "object") return undefined;
    const raw = value as Record<string, unknown>;
    const redirectUrl = text(raw.redirect_url);
    const payment: CoursesPayment = {
        id: typeof raw.id === "number" || typeof raw.id === "string" ? raw.id : undefined,
        status: text(raw.status) || undefined,
        amountMinor: positive(raw.amount_minor),
        currency: text(raw.currency) || undefined,
        redirectUrl: /^https?:\/\//i.test(redirectUrl) ? redirectUrl : undefined,
    };
    return Object.values(payment).some(item => item !== undefined) ? payment : undefined;
}

function mapSubscription(value: unknown): CoursesSubscription | null {
    if (!value || typeof value !== "object") return null;
    const raw = value as Record<string, unknown>;
    const status = text(raw.status);
    if (!status) return null;
    return {
        id: typeof raw.id === "number" || typeof raw.id === "string" ? raw.id : undefined,
        status,
        grantsAccess: flag(raw.grants_access),
        currentPeriodEndsAt: text(raw.current_period_ends_at) || undefined,
        payment: mapPayment(raw.payment),
    };
}

/**
 * Подписка, которую показываем посетителю: сначала та, что уже открывает доступ,
 * иначе — с незавершённой оплатой, иначе первая из ответа.
 */
export function pickSubscription(items: CoursesSubscription[]): CoursesSubscription | undefined {
    return items.find(item => item.grantsAccess)
        ?? items.find(item => item.payment?.redirectUrl)
        ?? items[0];
}

export async function fetchSubscriptions(token: string): Promise<PlatformResult<CoursesSubscription[]>> {
    const result = await platformRequest<unknown>({ path: "/api/v1/pay/subscriptions", token });
    if (!result.ok) return result;
    const items = Array.isArray(result.data) ? result.data : [];
    return { ok: true, data: items.map(mapSubscription).filter((item): item is CoursesSubscription => item !== null) };
}

export async function fetchMe(token: string): Promise<PlatformResult<CoursesUser | undefined>> {
    const result = await platformRequest<unknown>({ path: "/api/v1/auth/me", token });
    if (!result.ok) return result;
    return { ok: true, data: mapUser(result.data) };
}

export async function platformLogin(email: string, password: string): Promise<PlatformResult<{ token: string; user?: CoursesUser }>> {
    const result = await platformRequest<unknown>({
        path: "/api/v1/auth/login",
        method: "POST",
        body: { email, password },
    });
    if (!result.ok) return result;
    return sessionFrom(result.data);
}

export async function platformRegister(
    email: string,
    password: string,
    name: string,
): Promise<PlatformResult<{ token: string; user?: CoursesUser }>> {
    const result = await platformRequest<unknown>({
        path: "/api/v1/auth/register",
        method: "POST",
        body: { email, password, name },
    });
    if (!result.ok) return result;
    return sessionFrom(result.data);
}

function sessionFrom(data: unknown): PlatformResult<{ token: string; user?: CoursesUser }> {
    const raw = data && typeof data === "object" ? data as Record<string, unknown> : {};
    const token = text(raw.token);
    if (!isSessionToken(token)) {
        console.error("[courses] платформа не вернула токен посетителя.");
        return failure(502, CODES.provider, MESSAGES.provider_error);
    }
    return { ok: true, data: { token, user: mapUser(raw.user) } };
}

/** Выход на платформе: ответ не разбираем, cookie снимаем в любом случае. */
export async function platformLogout(token: string | undefined): Promise<void> {
    if (!token || !LEADS_API_KEY) return;
    try {
        const response = await fetch(new URL("/api/v1/auth/logout", LEADS_API_BASE_URL || DEFAULT_API_URL), {
            method: "POST",
            headers: { Accept: "application/json", "X-Api-Key": LEADS_API_KEY, Authorization: `Bearer ${token}` },
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });
        if (!response.ok) console.error(`[courses] выход на платформе не подтверждён: status=${response.status}`);
    } catch {
        console.error("[courses] выход на платформе не подтверждён: платформа недоступна.");
    }
}

/** Оформление подписки: подписка и платёж, на страницу которого уходит браузер. */
export interface CoursesCheckout {
    subscription?: CoursesSubscription;
    payment?: CoursesPayment;
}

/**
 * POST /api/v1/pay/subscriptions с нашим Idempotency-Key.
 * Повтор с тем же ключом возвращает существующую подписку, второй платёж не создаётся.
 */
export async function createSubscription(
    token: string,
    planCode: string,
    returnUrl: string,
    key: string,
): Promise<PlatformResult<CoursesCheckout>> {
    const result = await platformRequest<unknown>({
        path: "/api/v1/pay/subscriptions",
        method: "POST",
        token,
        body: { plan_code: planCode, return_url: returnUrl },
        idempotencyKey: key,
    });
    if (!result.ok) return result;

    const raw = result.data && typeof result.data === "object" ? result.data as Record<string, unknown> : {};
    return {
        ok: true,
        data: {
            subscription: mapSubscription(raw.subscription) ?? undefined,
            payment: mapPayment(raw.payment),
        },
    };
}

/**
 * Доступ к платным урокам по cookie сессии.
 * Ошибку платформы не пробрасываем: страница и модалка показывают «нет доступа».
 */
export async function hasCourseAccess(token: string | undefined): Promise<CourseAccessCheck> {
    if (!isSessionToken(token)) return { grantsAccess: false, sessionExpired: false };
    const result = await fetchSubscriptions(token);
    if (!result.ok) return { grantsAccess: false, sessionExpired: result.status === 401 };
    return { grantsAccess: result.data.some(item => item.grantsAccess), sessionExpired: false };
}

/** Состояние посетителя для GET /api/courses/access и страницы возврата. */
export async function readAccessState(token: string | undefined): Promise<CoursesAccess> {
    const plan = await getCoursesPlan();
    if (!isSessionToken(token)) return { authenticated: false, plan };

    const [me, subscriptions] = await Promise.all([fetchMe(token), fetchSubscriptions(token)]);
    // Истёкший токен платформы считаем выходом: cookie снимет вызывающая сторона.
    if ((!me.ok && me.status === 401) || (!subscriptions.ok && subscriptions.status === 401)) {
        return { authenticated: false, plan };
    }

    return {
        authenticated: true,
        user: me.ok ? me.data : undefined,
        subscription: subscriptions.ok ? pickSubscription(subscriptions.data) : undefined,
        plan,
    };
}

/* ---------- cookie сессии ---------- */

function isSecureRequest(url: URL): boolean {
    // TLS может стоять на прокси: публичный origin сайта важнее схемы входящего запроса.
    return url.protocol === "https:" || SITE_ORIGIN.startsWith("https:");
}

export function readSessionToken(cookies: AstroCookies): string | undefined {
    const token = cookies.get(COURSES_SESSION_COOKIE)?.value;
    return isSessionToken(token) ? token : undefined;
}

export function setSessionCookie(cookies: AstroCookies, token: string, url: URL): void {
    cookies.set(COURSES_SESSION_COOKIE, token, {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: isSecureRequest(url),
        maxAge: COURSES_SESSION_MAX_AGE_SECONDS,
    });
}

export function clearSessionCookie(cookies: AstroCookies, url: URL): void {
    cookies.delete(COURSES_SESSION_COOKIE, {
        path: "/",
        httpOnly: true,
        sameSite: "lax",
        secure: isSecureRequest(url),
    });
}

/* ---------- вспомогательное для маршрутов и страниц ---------- */

/**
 * Ключ идемпотентности: sha256 от uid, кода плана и месяца.
 * Повторный клик в том же месяце возвращает существующий платёж, а не создаёт второй.
 */
export function idempotencyKey(uid: string | number, planCode: string, date: Date = new Date()): string {
    const month = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
    return createHash("sha256").update(`courses:${uid}:${planCode}:${month}`).digest("hex");
}

/** Куда вернуть посетителя после оплаты: только свой раздел курсов. */
export function sanitizeReturnPath(value: unknown): string {
    const path = text(value);
    if (!/^\/courses(?:[/?#]|$)/.test(path)) return "/courses";
    if (path.startsWith("//") || path.includes("\\")) return "/courses";
    return path.slice(0, 512);
}

export function coursesReturnUrl(to: string): string {
    return `${SITE_ORIGIN}/courses/checkout/return?to=${encodeURIComponent(sanitizeReturnPath(to))}`;
}

/** Тело POST-запроса: ограничено по размеру, читается один раз, без секретов в логах. */
export async function readJsonPayload(
    request: Request,
    maxBytes: number,
): Promise<Record<string, unknown> | "too-large" | "unreadable"> {
    const raw = await readBoundedBody(request, maxBytes);
    if (raw === "too-large" || raw === "unreadable") return raw;
    try {
        const parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(raw));
        return parsed && typeof parsed === "object" && !Array.isArray(parsed)
            ? parsed as Record<string, unknown>
            : "unreadable";
    } catch {
        return "unreadable";
    }
}

export function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
    return new Response(JSON.stringify(body), {
        status,
        headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": COURSES_NO_STORE, ...headers },
    });
}

export function errorResponse(error: PlatformFailure): Response {
    const body: Record<string, unknown> = { error: { code: error.code, message: error.message } };
    if (error.details) (body.error as Record<string, unknown>).details = error.details;
    return jsonResponse(body, error.status, error.retryAfterSeconds ? { "Retry-After": String(error.retryAfterSeconds) } : {});
}

/**
 * Страница собрана под конкретного посетителя: её нельзя ни отдать из общего кеша,
 * ни положить в него. middleware пропускает такие ответы по Cache-Control: no-store,
 * а запросы с cookie сессии курсов вообще не смотрит в кеш.
 */
export function markPrivateHtml(headers: Headers): void {
    headers.set("Cache-Control", COURSES_NO_STORE);
    headers.set("Vary", "Cookie");
    headers.set("Content-Type", "text/html; charset=utf-8");
}
