import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from "react";
import { subscriptionPeriodLabel, subscriptionPriceLabel } from "../../lib/courses/labels";
import type { CoursesAccess, CoursesApiError, CoursesPlan } from "../../lib/courses/types";
import { trackGoal } from "../../lib/analytics";
import "./SubscriptionModal.css";

/**
 * Модалка подписки 2500 ₽/мес: вход или регистрация, оформление, завершение оплаты.
 * Окно рисует остров CourseAccess, данные о доступе приходят из GET /api/courses/access.
 * Доступ открывается только по ответу платформы: ошибки не разблокируют уроки.
 */

type Tab = "login" | "register";

const NETWORK_ERROR = "Не удалось связаться с сервисом оплаты. Проверьте соединение и попробуйте снова.";
const UNAVAILABLE_ERROR = "Сервис временно недоступен, попробуйте позже.";
const LOGIN_REQUIRED = "Войдите, чтобы оформить подписку.";
const KEY_PREFIX = "courses-subscription-key:";
const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex='-1'])";

interface SubscriptionModalProps {
    open: boolean;
    planCode: string;
    plan?: CoursesPlan;
    access: CoursesAccess | null;
    /** Путь страницы курса: на него вернут после оплаты. */
    returnPath: string;
    onClose: () => void;
    /** Перечитать доступ после входа или регистрации. */
    refreshAccess: () => Promise<CoursesAccess | null>;
    /** Доступ открылся: остров разблокирует уроки без перезагрузки. */
    onAccessGranted: (access: CoursesAccess) => void;
}

interface ModalError {
    message: string;
    details?: Record<string, string[]>;
}

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

function readError(payload: unknown): CoursesApiError | null {
    if (!payload || typeof payload !== "object") return null;
    const error = (payload as { error?: unknown }).error;
    if (!error || typeof error !== "object") return null;
    const raw = error as Record<string, unknown>;
    const details = raw.details && typeof raw.details === "object" && !Array.isArray(raw.details)
        ? Object.fromEntries(Object.entries(raw.details as Record<string, unknown>).map(([field, messages]) => [
            field,
            (Array.isArray(messages) ? messages : [messages]).filter((item): item is string => typeof item === "string"),
        ]))
        : undefined;
    return { code: text(raw.code) || "provider_error", message: text(raw.message), details };
}

function accountKey(access: CoursesAccess | null): string {
    return String(access?.user?.id ?? access?.user?.email ?? "guest");
}

function idempotencyStorageKey(access: CoursesAccess | null, planCode: string): string {
    return `${KEY_PREFIX}${accountKey(access)}:${planCode}`;
}

function readIdempotencyKey(name: string): string {
    try {
        return window.sessionStorage.getItem(name) || "";
    } catch {
        return "";
    }
}

/** Ключ идемпотентности на пару «посетитель + план»: повторный клик не создаёт второй платёж. */
function ensureIdempotencyKey(name: string): string {
    const existing = readIdempotencyKey(name);
    if (existing) return existing;
    const value = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    try {
        window.sessionStorage.setItem(name, value);
    } catch {
        // Приватный режим без sessionStorage: ключ уйдёт только на серверную детерминированную замену.
    }
    return value;
}

export default function SubscriptionModal({
    open,
    planCode,
    plan,
    access,
    returnPath,
    onClose,
    refreshAccess,
    onAccessGranted,
}: SubscriptionModalProps) {
    const [tab, setTab] = useState<Tab>("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<ModalError | null>(null);
    const [notice, setNotice] = useState("");
    const [retryAfter, setRetryAfter] = useState(0);
    const dialogRef = useRef<HTMLDivElement>(null);
    const titleId = useId();
    const priceLabel = plan ? subscriptionPriceLabel(plan) : "";
    const planName = plan?.name || "Подписка на курсы AiCRAFT";
    // Срок подписки показываем только если платформа его отдала: даты не додумываем.
    const periodLabel = subscriptionPeriodLabel(access?.subscription?.currentPeriodEndsAt);

    const authenticated = access?.authenticated === true;
    const active = access?.subscription?.grantsAccess === true;
    const pendingLink = access?.subscription?.payment?.redirectUrl || "";
    const pending = !active && Boolean(pendingLink);

    useEffect(() => {
        if (!open) return;
        trackGoal("popup_open_subscription");
        const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        document.body.classList.add("courses-modal-open");
        const first = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE);
        first?.focus({ preventScroll: true });

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                onClose();
                return;
            }
            if (event.key !== "Tab" || !dialogRef.current) return;
            const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
                .filter(item => item.offsetParent !== null);
            if (!items.length) return;
            const firstItem = items[0];
            const lastItem = items[items.length - 1];
            if (event.shiftKey && document.activeElement === firstItem) {
                event.preventDefault();
                lastItem.focus();
            } else if (!event.shiftKey && document.activeElement === lastItem) {
                event.preventDefault();
                firstItem.focus();
            }
        };

        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.classList.remove("courses-modal-open");
            previous?.focus({ preventScroll: true });
        };
    }, [open, onClose]);

    useEffect(() => {
        if (retryAfter <= 0) return;
        const timer = window.setTimeout(() => setRetryAfter(value => Math.max(0, value - 1)), 1000);
        return () => window.clearTimeout(timer);
    }, [retryAfter]);

    useEffect(() => {
        if (!open) {
            setError(null);
            setNotice("");
            setBusy(false);
        }
    }, [open]);

    const handleFailure = useCallback(async (response: Response, payload: unknown, errorCode?: string) => {
        const parsed = readError(payload);
        const header = Number.parseInt(response.headers.get("retry-after") || "", 10);
        const retry = Number.isFinite(header) && header > 0 ? Math.min(header, 900) : 30;
        const code = errorCode || parsed?.code || "";

        if (response.status === 429) {
            setRetryAfter(retry);
            setError({ message: `Слишком много запросов, повторите через ${retry} с.` });
            return;
        }
        if (response.status === 401 || code === "unauthenticated") {
            await refreshAccess();
            setTab("login");
            setError(null);
            setNotice(LOGIN_REQUIRED);
            return;
        }
        if (response.status === 503) {
            setError({ message: parsed?.message || UNAVAILABLE_ERROR });
            return;
        }
        setError({ message: parsed?.message || "Не удалось выполнить запрос. Попробуйте позже.", details: parsed?.details });
    }, [refreshAccess]);

    async function submitAuth(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (busy || retryAfter > 0) return;
        setBusy(true);
        setError(null);
        setNotice("");
        try {
            const response = await fetch(`/api/courses/auth/${tab}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(tab === "login" ? { email, password } : { email, password, name }),
            });
            const payload = await response.json().catch(() => null);
            if (!response.ok) {
                await handleFailure(response, payload);
                return;
            }
            setPassword("");
            const next = await refreshAccess();
            if (next?.authenticated) {
                setNotice("Вы вошли. Оформите подписку — доступ откроется после оплаты.");
            }
        } catch {
            setError({ message: NETWORK_ERROR });
        } finally {
            setBusy(false);
        }
    }

    async function subscribe() {
        if (busy || retryAfter > 0) return;
        setBusy(true);
        setError(null);
        setNotice("");
        const key = ensureIdempotencyKey(idempotencyStorageKey(access, planCode));
        try {
            const response = await fetch("/api/courses/subscribe", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                    "Idempotency-Key": key,
                },
                body: JSON.stringify({ planCode, to: returnPath }),
            });
            const payload = await response.json().catch(() => null);
            if (!response.ok) {
                await handleFailure(response, payload);
                return;
            }
            const redirect = text((payload as { payment?: { redirectUrl?: unknown } } | null)?.payment?.redirectUrl);
            if (!redirect) {
                setError({ message: "Платформа не вернула ссылку на оплату. Попробуйте позже." });
                return;
            }
            window.location.assign(redirect);
        } catch {
            setError({ message: NETWORK_ERROR });
        } finally {
            setBusy(false);
        }
    }

    function completePayment() {
        if (pendingLink) window.location.assign(pendingLink);
    }

    async function signOut() {
        if (busy) return;
        setBusy(true);
        setError(null);
        setNotice("");
        try {
            // JSON-тип обязателен: без него Astro отбивает POST как cross-site форму.
            await fetch("/api/courses/auth/logout", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: "{}",
                credentials: "same-origin",
            });
            const next = await refreshAccess();
            setPassword("");
            setTab("login");
            if (next?.authenticated) {
                setError({ message: "Не удалось выйти из аккаунта. Попробуйте ещё раз." });
                return;
            }
            setNotice("Вы вышли из аккаунта. Чтобы открыть уроки, войдите снова.");
        } catch {
            setError({ message: NETWORK_ERROR });
        } finally {
            setBusy(false);
        }
    }

    function fieldError(field: string): string {
        return error?.details?.[field]?.[0] || "";
    }

    if (!open) return null;

    const title = access === null ? "Подписка на курсы"
        : active ? "Подписка активна"
        : pending ? "Оплата не завершена"
        : authenticated ? "Оформите подписку"
        : "Вход в курсы AiCRAFT";

    return (
        <div className="courses-modal" onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
            <div className="courses-modal__dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
                <button type="button" className="courses-modal__close" onClick={onClose} aria-label="Закрыть окно">
                    <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>

                <h2 className="courses-modal__title" id={titleId}>{title}</h2>

                {access === null ? (
                    <p className="courses-modal__status">
                        <i className="fa-solid fa-circle-notch fa-spin" aria-hidden="true" />
                        <span>Проверяем состояние подписки…</span>
                    </p>
                ) : active ? (
                    <>
                        <p className="courses-modal__lead">
                            Доступ к урокам открыт. Смотрите программу курса — платные уроки уже разблокированы.
                        </p>
                        {periodLabel && <p className="courses-modal__lead">Подписка действует {periodLabel}.</p>}
                        <div className="courses-modal__actions">
                            <button type="button" className="btn-default" onClick={() => {
                                if (access) onAccessGranted(access);
                                onClose();
                            }}>Перейти к урокам</button>
                            <button type="button" className="courses-modal__link" onClick={signOut} disabled={busy}>
                                Выйти
                            </button>
                        </div>
                    </>
                ) : pending ? (
                    <>
                        <p className="courses-modal__lead">
                            Подписка создана, но оплата ещё не завершена. Продолжите на странице оплаты — доступ
                            откроется после подтверждения платежа.
                        </p>
                        {periodLabel && <p className="courses-modal__lead">Период подписки — {periodLabel}.</p>}
                        <div className="courses-modal__actions">
                            <button type="button" className="btn-default" onClick={completePayment}>Завершить оплату</button>
                            <button type="button" className="courses-modal__link" onClick={signOut} disabled={busy}>
                                Выйти
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <p className="courses-modal__lead">
                            Подписка открывает уроки всех курсов раздела. Первый урок каждого курса открыт без подписки.
                        </p>
                        {priceLabel && (
                            <p className="courses-modal__price">
                                <span className="courses-modal__price-value">{priceLabel}</span>
                                <span className="courses-modal__price-plan">{planName}</span>
                            </p>
                        )}

                        {authenticated ? (
                            <div className="courses-modal__actions">
                                <button type="button" className="btn-default" onClick={subscribe} disabled={busy || retryAfter > 0}>
                                    {busy ? "Создаём платёж…" : "Оформить подписку"}
                                </button>
                                <button type="button" className="courses-modal__link" onClick={signOut} disabled={busy}>
                                    Выйти
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="courses-modal__tabs" role="tablist" aria-label="Вход и регистрация">
                                    <button type="button" role="tab" id={`${titleId}-login`} aria-selected={tab === "login"}
                                        className="courses-modal__tab" onClick={() => { setTab("login"); setError(null); }}>
                                        Войти
                                    </button>
                                    <button type="button" role="tab" id={`${titleId}-register`} aria-selected={tab === "register"}
                                        className="courses-modal__tab" onClick={() => { setTab("register"); setError(null); }}>
                                        Регистрация
                                    </button>
                                </div>

                                <form className="courses-modal__fields" onSubmit={submitAuth} noValidate>
                                    {tab === "register" && (
                                        <div className="courses-modal__field">
                                            <label className="courses-modal__label" htmlFor={`${titleId}-name`}>Имя</label>
                                            <input className="courses-modal__input" id={`${titleId}-name`} name="name"
                                                type="text" autoComplete="name" value={name} aria-invalid={Boolean(fieldError("name"))}
                                                onChange={event => setName(event.target.value)} />
                                            {fieldError("name") && <p className="courses-modal__field-error">{fieldError("name")}</p>}
                                        </div>
                                    )}
                                    <div className="courses-modal__field">
                                        <label className="courses-modal__label" htmlFor={`${titleId}-email`}>Email</label>
                                        <input className="courses-modal__input" id={`${titleId}-email`} name="email"
                                            type="email" autoComplete="email" required value={email}
                                            aria-invalid={Boolean(fieldError("email"))}
                                            onChange={event => setEmail(event.target.value)} />
                                        {fieldError("email") && <p className="courses-modal__field-error">{fieldError("email")}</p>}
                                    </div>
                                    <div className="courses-modal__field">
                                        <label className="courses-modal__label" htmlFor={`${titleId}-password`}>Пароль</label>
                                        <input className="courses-modal__input" id={`${titleId}-password`} name="password"
                                            type="password" autoComplete={tab === "login" ? "current-password" : "new-password"}
                                            required value={password} aria-invalid={Boolean(fieldError("password"))}
                                            onChange={event => setPassword(event.target.value)} />
                                        {fieldError("password") && <p className="courses-modal__field-error">{fieldError("password")}</p>}
                                    </div>
                                    <div className="courses-modal__actions">
                                        <button type="submit" className="btn-default" disabled={busy || retryAfter > 0}>
                                            {busy ? "Проверяем…" : tab === "login" ? "Войти" : "Создать аккаунт"}
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}

                        {retryAfter > 0 && (
                            <div className="courses-modal__actions">
                                <button type="button" className="courses-modal__link"
                                    onClick={() => { setRetryAfter(0); setError(null); }}>
                                    Повторить сейчас
                                </button>
                            </div>
                        )}
                    </>
                )}

                {notice && <p className="courses-modal__notice" role="status">{notice}</p>}
                {error && <p className="courses-modal__error" role="alert">{error.message}</p>}
            </div>
        </div>
    );
}
