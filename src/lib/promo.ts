export interface PromoOffer {
    enabled: boolean;
    discount: number;
    endsAt?: string;
    barText: string;
    barShortText: string;
    barCta: string;
    label: string;
    title: string;
    description: string;
    scope: string;
    submitLabel: string;
    declineLabel: string;
    leadNote: string;
    delaySeconds: number;
    quietPaths: string[];
}

const DISCOUNT = 15;
const UNTIL = "до 11 января";

export const PROMO_OFFER: PromoOffer = {
    enabled: true,
    discount: DISCOUNT,
    endsAt: "2027-01-11T23:59:59+03:00",
    barText: `Новогодняя скидка ${DISCOUNT}% на услуги AiCRAFT ${UNTIL}`,
    barShortText: `Скидка ${DISCOUNT}% ${UNTIL}`,
    barCta: "Получить скидку",
    label: `Новогоднее предложение ${UNTIL}`,
    title: "Заберите скидку на\u00a0ИИ\u2011агента",
    description: "Оставьте телефон: перезвоним, расспросим о задаче и закрепим скидку за проектом.",
    scope: "на услуги по разработке ИИ",
    submitLabel: "Закрепить скидку",
    declineLabel: "Нет, спасибо",
    leadNote: `Новогодняя скидка ${DISCOUNT}% ${UNTIL}`,
    delaySeconds: 20,
    quietPaths: ["/contact", "/chat", "/courses/checkout"],
};

export function isPromoActive(offer: PromoOffer, now = new Date()) {
    return offer.enabled && (!offer.endsAt || now <= new Date(offer.endsAt));
}
