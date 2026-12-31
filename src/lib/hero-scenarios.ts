export interface HeroMessage {
    from: "client" | "agent";
    text: string;
}

export interface HeroScenario {
    id: string;
    tab: string;
    business: string;
    messages: HeroMessage[];
    result: { title: string; detail: string };
}

export const HERO_SCENARIOS: HeroScenario[] = [
    {
        id: "sales",
        tab: "Продажи",
        business: "автосервис",
        messages: [
            { from: "client", text: "Здравствуйте! Можно заменить масло в четверг?" },
            { from: "agent", text: "Да. Есть 11:00 и 16:30, какое время удобнее?" },
            { from: "client", text: "В 16:30" },
        ],
        result: { title: "Клиент записан", detail: "Сделка в amoCRM · четверг, 16:30" },
    },
    {
        id: "support",
        tab: "Поддержка",
        business: "интернет-магазин",
        messages: [
            { from: "client", text: "Добрый день! Ещё можно поменять адрес доставки?" },
            { from: "agent", text: "Да, заказ пока на складе. Напишите новый адрес." },
            { from: "client", text: "Лесная, 12, квартира 5" },
        ],
        result: { title: "Адрес изменён", detail: "Задача складу в Bitrix24" },
    },
    {
        id: "documents",
        tab: "Документы",
        business: "отдел продаж",
        messages: [
            { from: "client", text: "Какой у нас срок гарантии на монтаж?" },
            { from: "agent", text: "Он записан в типовом договоре, в разделе о гарантии. Прислать пункт целиком?" },
            { from: "client", text: "Да, пришли" },
        ],
        result: { title: "Пункт отправлен в чат", detail: "Со ссылкой на типовой договор" },
    },
];
