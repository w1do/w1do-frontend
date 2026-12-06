import { formatRubleAmount } from "../pricing";
import type { CourseLevel, CoursesPlan } from "./types";

/** Пометка на месте плеера, пока видео урока не загружено в S3. */
export const VIDEO_SOON_NOTE = "Скоро появится видео";

export const LEVEL_LABELS: Record<CourseLevel, string> = {
    beginner: "Начальный уровень",
    middle: "Средний уровень",
    advanced: "Продвинутый уровень",
};

/** Русские формы множественного числа: 1 курс, 2 курса, 5 курсов. */
export function pluralize(count: number, forms: [string, string, string]): string {
    const abs = Math.abs(count) % 100;
    if (abs >= 11 && abs <= 14) return forms[2];
    const last = abs % 10;
    if (last === 1) return forms[0];
    if (last >= 2 && last <= 4) return forms[1];
    return forms[2];
}

export function coursesCountLabel(count: number): string {
    return `${count} ${pluralize(count, ["курс", "курса", "курсов"])}`;
}

export function lessonsCountLabel(count: number): string {
    return `${count} ${pluralize(count, ["урок", "урока", "уроков"])}`;
}

/** «2 500 ₽/мес» из каталога планов. */
export function subscriptionPriceLabel(plan: CoursesPlan): string {
    const amount = formatRubleAmount(Math.round(plan.priceMinor / 100));
    return plan.currency === "RUB" ? `${amount} ₽/мес` : `${amount} ${plan.currency}/мес`;
}

const MONTHS_GENITIVE = [
    "января", "февраля", "марта", "апреля", "мая", "июня",
    "июля", "августа", "сентября", "октября", "ноября", "декабря",
];

/**
 * «до 12 января 2027» из current_period_ends_at платформы.
 * Пустое, неполное или несуществующее значение даёт пустую строку: дату не додумываем.
 */
export function subscriptionPeriodLabel(value?: string): string {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec((value || "").trim());
    if (!match) return "";
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return "";
    return `до ${day} ${MONTHS_GENITIVE[month - 1]} ${year}`;
}
