export type PartnerCardKind = "main" | "one-time";

export interface PartnerCard {
    id: string;
    name: string;
    price: string;
    priceNote: string;
    kind: PartnerCardKind;
    description: string;
    badge?: string;
    image?: string;
}

export const PARTNER_CARD_KIND_LABELS: Record<PartnerCardKind, string> = {
    main: "основной продукт",
    "one-time": "разовая покупка",
};

export const PARTNER_CARDS: readonly PartnerCard[] = [
    {
        id: "easy",
        name: "Easy",
        price: "990 ₽",
        priceNote: "за выпуск",
        kind: "main",
        image: "/images/partner/card-easy.webp",
        description: "Пополняемая карта для подписок и AI-сервисов: подходит для регулярных списаний ChatGPT Plus, Claude Pro, Gemini и Midjourney.",
    },
    {
        id: "smart",
        name: "Smart",
        price: "1 590 ₽",
        priceNote: "за выпуск",
        kind: "main",
        badge: "Хит",
        image: "/images/partner/card-smart.webp",
        description: "Подписки и оплата за границей: карту можно добавить в Apple Pay, Google Pay и Samsung Pay и платить телефоном.",
    },
    {
        id: "gift",
        name: "Gift",
        price: "От 429 ₽",
        priceNote: "подарочные карты",
        kind: "one-time",
        description: "Подарочные карты App Store, PlayStation, Steam, Nintendo eShop и Battle.net: выбираем сервис и номинал, код приходит в Telegram.",
    },
    {
        id: "prepaid",
        name: "Prepaid",
        price: "0 ₽",
        priceNote: "бесплатный выпуск",
        kind: "one-time",
        description: "Разовая карта с фиксированным номиналом: пополняем на сумму от 10 до 200 USD под конкретную покупку, без ежемесячной платы.",
    },
];

export const PARTNER_PROMO = {
    code: "W1DO",
    discount: "скидка 30% на оформление и обслуживание первых 6 покупок",
    telegramUrl: "https://telegram.me/WantToPayBot?start=w17851188–NJBWY",
    siteUrl: "https://wanttopay.net/?pid=NJBWY",
    siteLabel: "wanttopay.net",
} as const;

export const PARTNER_SERVICES = ["ChatGPT", "Claude", "Codex", "Gemini", "Midjourney"] as const;

export const PARTNER_ASSETS = {
    logo: { src: "/images/partner/wanttopay-logo.webp", width: 415, height: 63, alt: "WANTH TO PAY" },
    mark: { src: "/images/partner/wanttopay-mark.webp", width: 130, height: 126 },
} as const;

export const PARTNER_PROMO_FACTS = [
    {
        title: "Пополнение в рублях",
        description: "Виртуальную карту для оплаты зарубежных сервисов пополняем из России: баланс в рублях, списание в валюте сервиса.",
    },
    {
        title: "Одна карта на AI-подписки",
        description: "Подписки ChatGPT Plus и Claude Pro, Gemini, Midjourney и API-вызовы Codex списываются с одного баланса.",
    },
    {
        title: "Скидка 30% на 6 покупок",
        description: "Промокод действует на оформление и обслуживание: скидка распространяется на первые шесть покупок.",
    },
] as const;

export const PARTNER_SECTION = {
    subTitle: "Партнёрский сервис",
    title: "Виртуальная карта для оплаты нейросетей",
    description: "Оплачиваем ChatGPT, Claude, Gemini, Midjourney и API-вызовы картой WANTH TO PAY. По промокоду W1DO — скидка 30% на оформление и обслуживание первых 6 покупок.",
    servicesLabel: "Сервисы, которые оплачиваем картой",
    cardsLabel: "Карты WANTH TO PAY",
    ctaLabel: "Оформить карту в Telegram",
    cardCtaLabel: "Оформить в Telegram",
    copyLabel: "Скопировать промокод",
    copiedLabel: "Скопировано",
    manualCopyLabel: "Скопируйте код вручную: W1DO",
    siteLinkLabel: "Сайт сервиса",
    prevSlideLabel: "Предыдущая карта",
    nextSlideLabel: "Следующая карта",
} as const;

export const PARTNER_SEO = {
    title: "Карта для оплаты ChatGPT, Claude и других AI-сервисов",
    keys: [
        "оплата нейросетей",
        "виртуальная карта для оплаты нейросетей",
        "подписка ChatGPT Plus",
        "карта для оплаты Claude",
        "оплата OpenAI и Codex",
        "Gemini и Midjourney",
        "зарубежные подписки из России",
    ],
    paragraphs: [
        "Оплата нейросетей из России упирается в платёжные ограничения: зарубежные сервисы не принимают карты российских банков, и подписка обрывается в самый неудобный момент. Виртуальную карту для оплаты нейросетей выпускает WANTH TO PAY прямо в Telegram: пополняем её в рублях и платим по обычным реквизитам. Это закрывает оплату AI-сервисов и зарубежных подписок из России без поездок и посредников.",
        "Для подписки ChatGPT Plus и карты для оплаты Claude обычно берут Easy и Smart — на них удобно держать регулярные списания. Оплата OpenAI и Codex по API идёт с той же карты: списывается фактический расход. Gemini, Midjourney и остальные сервисы оплачиваем так же — одной картой на все подписки.",
        "Gift и Prepaid — разовые покупки под конкретный платёж: проверить сервис, продлить один месяц или оплатить генерацию. По промокоду W1DO действует скидка 30% на оформление и обслуживание первых 6 покупок, так что карта со скидкой для нейросетей обходится дешевле. Помогаем выбрать номинал под ваш набор сервисов и объясняем, как пополнить карту и провести первый платёж.",
    ],
} as const;

// Флаг читается на этапе рендера (SSR): выключение — только явное false/0/off.
export function isPartnerBlockEnabled(): boolean {
    const raw = typeof process !== "undefined" ? process.env?.PARTNER_BLOCK_ENABLED : undefined;
    const value = raw?.trim().toLowerCase();
    if (!value) return true;
    return value !== "false" && value !== "0" && value !== "off";
}
