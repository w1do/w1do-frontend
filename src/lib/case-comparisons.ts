export interface CaseComparison {
    photo: string;
    photoAlt: string;
    exampleLabel: string;
    hint: string;
    before: {
        title: string;
        caption: string;
        alert: string;
        alertTimes: string[];
        phoneLabel: string;
        missed: number;
        notes: string[];
        complaint: string;
        verdict: string;
    };
    after: {
        title: string;
        caption: string;
        status: string;
        agentName: string;
        chat: { from: "client" | "agent"; text: string }[];
        requestTitle: string;
        request: { label: string; value: string }[];
        weekTitle: string;
        slot: string;
        dayTitle: string;
        day: string[];
        verdict: string;
    };
}

export const CASE_COMPARISONS: Record<string, CaseComparison> = {
    "autoservice-automation": {
        photo: "/images/cases/autoservice.webp",
        photoAlt: "Стойка приёмки автосервиса с ноутбуком и телефоном",
        exampleLabel: "Пример",
        hint: "Потяните, чтобы увидеть разницу",
        before: {
            title: "Было",
            caption: "Мастер под машиной, телефон звонит впустую.",
            alert: "Пропущенный звонок",
            alertTimes: ["10:24", "10:17", "09:58", "09:43", "09:12", "08:55"],
            phoneLabel: "Пропущенный вызов",
            missed: 17,
            notes: ["Перезвонить!", "Какая машина?", "Кто звонил?", "Записать на пятницу?", "Где номер?"],
            complaint: "Где вы? Жду уже полчаса",
            verdict: "Клиент ушёл",
        },
        after: {
            title: "Теперь",
            caption: "Агент отвечает, пока мастер занят.",
            status: "Звонок принят",
            agentName: "ИИ-ассистент",
            chat: [
                { from: "agent", text: "Здравствуйте! Чем помочь?" },
                { from: "client", text: "Стучит подвеска, хочу на диагностику" },
                { from: "agent", text: "Записываю. Удобно в среду в 10:00?" },
            ],
            requestTitle: "Заявка мастеру",
            request: [
                { label: "Марка", value: "Toyota" },
                { label: "Симптомы", value: "стук в подвеске" },
                { label: "Время", value: "среда, 10:00" },
            ],
            weekTitle: "Запись на неделю",
            slot: "10:00",
            dayTitle: "Уже записаны",
            day: ["10:00 · Toyota, подвеска", "12:30 · Kia, замена масла", "16:00 · Lada, диагностика"],
            verdict: "Клиент записан",
        },
    },
};
