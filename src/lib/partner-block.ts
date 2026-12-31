export interface PartnerCard {
    id: string;
    name: string;
    price: string;
    priceNote: string;
    summary: string;
    description: string;
    badge?: string;
    image?: string;
}

export const PARTNER_CARDS: readonly PartnerCard[] = [
    {
        id: "easy",
        name: "Easy",
        price: "990 ₽",
        priceNote: "за выпуск",
        summary: "Регулярные подписки на AI-сервисы",
        image: "/images/partner/card-easy.webp",
        description: "Пополняемая карта для подписок и AI-сервисов: подходит для регулярных списаний ChatGPT Plus, Claude Pro, Gemini и Midjourney.",
    },
    {
        id: "smart",
        name: "Smart",
        price: "1 590 ₽",
        priceNote: "за выпуск",
        summary: "Подписки и оплата телефоном",
        badge: "Хит",
        image: "/images/partner/card-smart.webp",
        description: "Подписки и оплата за границей: карту можно добавить в Apple Pay, Google Pay и Samsung Pay и платить телефоном.",
    },
    {
        id: "gift",
        name: "Gift",
        price: "от 429 ₽",
        priceNote: "подарочная карта",
        summary: "App Store, Steam и другие",
        description: "Подарочные карты App Store, PlayStation, Steam, Nintendo eShop и Battle.net: выбираем сервис и номинал, код приходит в Telegram.",
    },
    {
        id: "prepaid",
        name: "Prepaid",
        price: "0 ₽",
        priceNote: "за выпуск",
        summary: "Разовая покупка от 10 до 200 USD",
        description: "Разовая карта с фиксированным номиналом: пополняем на сумму от 10 до 200 USD под конкретную покупку, без ежемесячной платы.",
    },
];

export const PARTNER_PROMO = {
    code: "W1DO",
    discount: "скидка 30% на первые 6 покупок",
    telegramUrl: "https://telegram.me/WantToPayBot?start=w17851188–NJBWY",
    siteUrl: "https://wanttopay.net/?pid=NJBWY",
    siteLabel: "wanttopay.net",
} as const;

export const PARTNER_ASSETS = {
    logo: { src: "/images/partner/wanttopay-logo.webp", width: 415, height: 63, alt: "wanttopay" },
    mark: { src: "/images/partner/wanttopay-mark.webp", width: 130, height: 126 },
} as const;

export const PARTNER_SECTION = {
    subTitle: "Партнёрский сервис",
    title: "Виртуальная карта для оплаты нейросетей",
    description: "ChatGPT, Claude, Codex, Gemini и Midjourney. Пополняем карту в рублях.",
    cardsLabel: "Карты wanttopay",
    promoLabel: "Промокод",
    ctaLabel: "Оформить карту в Telegram",
    copyLabel: "Скопировать",
    copiedLabel: "Скопировано",
    manualCopyLabel: "Скопируйте код вручную: W1DO",
    detailsLabel: "Подробнее об оплате нейросетей из России",
    siteLinkLabel: "Сайт сервиса",
} as const;

export const PARTNER_SEO = {
    title: "Карта для оплаты ChatGPT, Claude и других AI-сервисов",
    paragraphs: [
        "Зарубежные сервисы не принимают карты российских банков, и подписка обрывается в самый неудобный момент. Виртуальную карту для оплаты нейросетей выпускает wanttopay прямо в Telegram: пополняем её в рублях и оплачиваем зарубежные подписки из России по обычным реквизитам.",
        "Для подписки ChatGPT Plus и оплаты Claude обычно берут Easy или Smart, на них удобно держать регулярные списания. OpenAI и Codex по API оплачиваются с той же карты по фактическому расходу, Gemini и Midjourney тоже.",
        "Gift и Prepaid нужны под один платёж: проверить сервис, продлить месяц или оплатить генерацию. Поможем выбрать номинал и покажем, как пополнить карту. По промокоду W1DO скидка 30% на оформление и обслуживание первых 6 покупок.",
    ],
} as const;

export function isPartnerBlockEnabled(): boolean {
    const raw = typeof process !== "undefined" ? process.env?.PARTNER_BLOCK_ENABLED : undefined;
    const value = raw?.trim().toLowerCase();
    if (!value) return true;
    return value !== "false" && value !== "0" && value !== "off";
}
