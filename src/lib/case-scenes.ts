import type { StoryScene } from "./case-story";

export const CASE_SCENES: Record<string, Record<number, Partial<StoryScene>>> = {
    "autoservice-automation": {
        0: { scene: "call", items: ["Марка", "Симптомы", "Время"], lines: ["Здравствуйте, стучит подвеска", "Подскажите марку машины и когда удобно приехать?"] },
        1: { scene: "calendar" },
        2: { scene: "review", items: ["Обычный звонок", "Шумный звонок", "Незнакомая деталь"] },
    },
    "client-service-antigravity": {
        0: { scene: "routing", items: ["Обращение", "Тема определена", "Не хватает деталей", "Очередь"] },
        1: { scene: "documents", items: ["База знаний", "Нужный фрагмент", "Ответ клиенту"] },
        2: { scene: "routing", items: ["Вопрос клиента", "Есть в базе", "Нужно решение", "Оператор"] },
    },
    "rag-knowledge-base": {
        0: { scene: "documents", items: ["Регламенты", "Метки", "Индекс"] },
        1: { scene: "review", items: ["Права доступа", "Свежая редакция", "Обновление индекса"] },
        2: { scene: "review", items: ["Фрагмент найден", "Ответ совпадает с источником", "Отказ без подтверждения"] },
    },
    "restaurant-ai": {
        0: { scene: "documents", items: ["Продажи из кассы", "Меню", "Остатки"] },
        1: { scene: "chart", items: ["Блюда", "Дни недели", "Диапазон"] },
        2: { scene: "calendar" },
    },
};
