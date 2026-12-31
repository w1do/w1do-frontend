import { AUDIENCES, AUDIENCE_COUNT, AUDIENCE_SECTION } from "./audience-directions";
import { STARTING_PROJECT_PRICE, formatRubleAmount } from "./pricing";

export interface ShowcaseLink {
    title: string;
    href: string;
}

export interface ShowcaseCard {
    icon: string;
    title: string;
    text: string;
    tags: string[];
    link: ShowcaseLink;
}

export interface ShowcaseFeature {
    icon: string;
    title: string;
    task: string;
    steps: string[];
    result: string;
    link: ShowcaseLink;
}

export interface ShowcaseArticle {
    title: string;
    paragraphs: string[];
}

export interface ShowcaseGroup {
    icon: string;
    title: string;
    names: string[];
}

export interface ShowcaseDirections {
    label: string;
    hint: string;
    heading: string;
    intro: string;
    groups: ShowcaseGroup[];
    disclaimer: string;
}

export interface AudienceShowcaseContent {
    eyebrow: string;
    title: string;
    titleAccent: string;
    description: string;
    featured: ShowcaseFeature;
    cards: ShowcaseCard[];
    pilot: { title: string; note: string; ctaLabel: string };
    articles: ShowcaseArticle[];
    services: ShowcaseLink[];
    directions: ShowcaseDirections;
}

const services = {
    agents: { title: "Разработка ИИ-агентов", href: "/ai-agents" },
    integration: { title: "Внедрение ИИ в бизнес-процессы", href: "/services/ai-integration" },
    crm: { title: "Интеграция с 1С и CRM", href: "/services/ai-integration-1c-crm" },
    assistants: { title: "ИИ-ассистенты и чат-боты", href: "/services/ai-assistants-chatbots" },
    marketing: { title: "Автоматизация маркетинга", href: "/services/ai-marketing-content" },
    architecture: { title: "Архитектура ИИ-систем", href: "/services/ai-solution-architecture" },
};

const groupIcons: Record<string, string> = {
    management: "fa-briefcase",
    "legal-finance": "fa-scale-balanced",
    marketing: "fa-bullhorn",
    commerce: "fa-cart-shopping",
    "construction-property": "fa-building",
    "industry-logistics": "fa-industry",
    "automotive-transport": "fa-car",
    "health-beauty": "fa-heart-pulse",
    "education-media": "fa-graduation-cap",
    "hospitality-tourism": "fa-bell-concierge",
    "it-b2b": "fa-laptop-code",
    "local-community": "fa-house",
};

const industryGroups: ShowcaseGroup[] = [...new Set(AUDIENCES.map((audience) => audience.groupId))].map((groupId) => {
    const members = AUDIENCES.filter((audience) => audience.groupId === groupId);
    return {
        icon: groupIcons[groupId] ?? "fa-briefcase",
        title: members[0].groupLabel,
        names: members.map((audience) => audience.label),
    };
});

const support = AUDIENCES.find((audience) => audience.slug === "support-centers")!;

export const AUDIENCE_SHOWCASE: AudienceShowcaseContent = {
    eyebrow: AUDIENCE_SECTION.eyebrow,
    title: "Разработка ИИ-агентов",
    titleAccent: "для вашей сферы",
    description: "Разрабатываем и внедряем ИИ-агентов для бизнеса: они отвечают в поддержке, помогают продавать, записывают клиентов и разбирают документы.",
    featured: {
        icon: "fa-headset",
        title: "ИИ-агент для техподдержки",
        task: support.pain,
        steps: [
            "Читает переписку по обращению",
            "Находит нужную инструкцию",
            "Предлагает ответ и подсказывает, кому передать сложный случай",
        ],
        result: "черновик ответа с источниками, который проверяет оператор",
        link: services.assistants,
    },
    cards: [
        {
            icon: "fa-cart-shopping",
            title: "ИИ-агент для интернет-магазина",
            text: "Отвечает по каталогу и передаёт менеджеру запрос с выбранными товарами.",
            tags: ["каталог", "заказы"],
            link: services.crm,
        },
        {
            icon: "fa-square-plus",
            title: "ИИ-агент для клиники",
            text: "Уточняет, с чем обращается пациент, оформляет запись или зовёт сотрудника.",
            tags: ["запись", "расписание"],
            link: services.assistants,
        },
        {
            icon: "fa-car",
            title: "ИИ-агент для автосервиса",
            text: "Спрашивает марку и что случилось, согласует время и передаёт заявку мастеру.",
            tags: ["диагностика", "заявки"],
            link: services.agents,
        },
        {
            icon: "fa-file-lines",
            title: "ИИ-агент для юристов",
            text: "Сравнивает договор с вашим шаблоном и показывает различия по пунктам.",
            tags: ["договоры", "замечания"],
            link: services.architecture,
        },
    ],
    pilot: {
        title: "Пилот на одном процессе за 2–4 недели",
        note: `от ${formatRubleAmount(STARTING_PROJECT_PRICE)} ₽. До запуска проверяем агента на ваших примерах.`,
        ctaLabel: "Обсудить задачу",
    },
    articles: [
        {
            title: "Где ИИ-агент забирает рутину",
            paragraphs: [
                "ИИ-агенты для бизнеса нужны там, где каждый день разбирают сообщения, заявки и документы. Юристу агент ищет по материалам, продавцу заполняет CRM.",
                "В техподдержке он находит инструкцию и готовит ответ, а решение остаётся за оператором.",
            ],
        },
        {
            title: "Как мы внедряем ИИ-агента",
            paragraphs: [
                "Разработка ИИ-агентов начинается с вашего процесса. Подключаем агента к базе знаний, каталогу, внутренним документам и системам, где уже работает команда.",
                "Если вопрос требует специалиста, агент передаёт его человеку.",
            ],
        },
        {
            title: "С чего начать внедрение",
            paragraphs: [
                "Чтобы заказать разработку ИИ-агента, опишите одну задачу. Заранее договоримся, что измерять: например, сколько минут уходит на одну заявку.",
                "Данные нельзя отдавать наружу? Тогда рассмотрим локальную модель.",
            ],
        },
    ],
    services: Object.values(services),
    directions: {
        label: `Все ${AUDIENCE_COUNT} направлений`,
        hint: `Разобрали по отраслям: ${industryGroups.length} разделов`,
        heading: "ИИ-агенты для бизнеса по отраслям",
        intro: "Найдите свою сферу в списке. Если её здесь нет, опишите задачу, и мы подберём похожий сценарий.",
        groups: industryGroups,
        disclaimer: AUDIENCE_SECTION.disclaimer,
    },
};
