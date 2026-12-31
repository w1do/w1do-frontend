export interface CaseCard {
    id: string;
    group: string;
    tag: string;
    title: string;
    summary: string;
    task: string;
    solution: string;
    result: string;
    poster: string;
    posterAlt: string;
    href: string;
}

export const CASE_GROUPS = [
    { id: "all", title: "Все" },
    { id: "sales", title: "Продажи" },
    { id: "support", title: "Поддержка" },
    { id: "documents", title: "Документы" },
    { id: "analytics", title: "Аналитика" },
];

export const CASE_CARDS: CaseCard[] = [
    {
        id: "autoservice",
        group: "sales",
        tag: "Автосервис",
        title: "Запись и обработка звонков",
        summary: "Агент принимает звонок и собирает заявку",
        task: "Мастер занят машиной, и звонок остаётся без ответа.",
        solution: "Агент спрашивает марку, симптомы и удобное время.",
        result: "Сотрудник получает понятную заявку.",
        poster: "/images/cases/autoservice.webp",
        posterAlt: "Стойка приёмки автосервиса с ноутбуком и телефоном",
        href: "/case/autoservice-automation",
    },
    {
        id: "support",
        group: "support",
        tag: "Поддержка клиентов",
        title: "Классификация и ответы",
        summary: "Типовые вопросы закрываются по базе знаний",
        task: "Клиент повторяет вопрос, когда обращение попало не в ту очередь.",
        solution: "Агент определяет тему и ищет ответ в базе знаний.",
        result: "Нестандартный вопрос уходит сотруднику вместе с деталями.",
        poster: "/images/cases/support.webp",
        posterAlt: "Оператор поддержки в гарнитуре перед двумя мониторами",
        href: "/case/client-service-antigravity",
    },
    {
        id: "knowledge",
        group: "documents",
        tag: "База знаний",
        title: "Ответы по внутренним документам",
        summary: "Ответ со ссылками на регламенты",
        task: "Сотруднику трудно найти нужный пункт регламента.",
        solution: "Агент находит фрагменты и отвечает с опорой на них.",
        result: "К ответу приложены выдержки и ссылки на документы.",
        poster: "/images/hero-service-claude-code.webp",
        posterAlt: "Рабочее место с двумя мониторами",
        href: "/case/rag-knowledge-base",
    },
    {
        id: "restaurant",
        group: "analytics",
        tag: "Ресторан",
        title: "Прогнозирование спроса",
        summary: "Подсказывает, что запасать на кухне",
        task: "Спрос меняется по дням и сезонам, закупки трудно планировать.",
        solution: "Модель считает спрос по блюдам из истории продаж.",
        result: "Менеджер видит диапазон и сам решает, сколько закупать.",
        poster: "/images/hero-service-ai-agents.webp",
        posterAlt: "Агент между карточками документов и графиков",
        href: "/case/restaurant-ai",
    },
];
