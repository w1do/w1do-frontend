/**
 * Каталог навигации сайта: единственный источник правды для шапки, панели «Услуги»,
 * мобильного аккордеона и групп каталога `/services`.
 * Компоненты и страницы берут отсюда ссылки и тексты и не хардкодят их в разметке.
 */

export interface NavLink {
    title: string;
    href: string;
}

/** Направление панели «Услуги»: карточка направления и все её услуги. */
export interface NavDirection extends NavLink {
    /** Стабильный ключ направления для id и aria-controls. */
    id: string;
    /** Короткое описание для карточки панели: 90–110 знаков, две строки без обрезки. */
    description: string;
    /** Описание одной строкой для заголовка группы в каталоге `/services`. */
    summary: string;
    /** Inline-SVG иконки направления: внутренняя разметка для `<svg viewBox="0 0 24 24">`. */
    icon: string;
    /** Кластер услуги-владельца направления (служебное, для сопоставления с CMS). */
    iconCluster: string;
    services: NavLink[];
}

/** Содержимое панели «Услуги». */
export interface NavPanel {
    label: string;
    popularTitle: string;
    popular: NavLink[];
    allLabel: string;
    allHref: string;
    directions: NavDirection[];
}

export type NavItemKind = "panel" | "dropdown" | "link";

/** Пункт верхнего уровня новой навигации. */
export interface NavTopItem extends NavLink {
    id: string;
    kind: NavItemKind;
    /** Ссылки небольшого выпадающего списка (`kind: "dropdown"`). */
    items?: NavLink[];
}

export const SERVICES_PANEL: NavPanel = {
    label: "Услуги",
    popularTitle: "Популярное",
    allLabel: "Все услуги",
    allHref: "/services",
    popular: [
        { title: "Разработка ИИ-агентов", href: "/ai-agents" },
        { title: "Внедрение ИИ в бизнес", href: "/services/ai-integration" },
        { title: "Консультация по ИИ", href: "/consultation" },
        { title: "Разработка сайтов", href: "/services/web-development" },
        { title: "Вайб-кодинг и MLOps", href: "/vibe-coding" },
    ],
    directions: [
        {
            id: "ai-agents",
            title: "ИИ-агенты и автоматизация",
            description: "Разрабатываем ИИ-агентов и ассистентов, подключаем их к 1С и CRM, снимаем рутину с команды.",
            summary: "Агенты, чат-боты и автоматизация процессов",
            href: "/ai-agents",
            iconCluster: "ai-agent-development",
            icon: '<rect x="4.5" y="8" width="15" height="10" rx="3"/><path d="M12 8V5.2"/><circle cx="12" cy="4" r="1.2"/><path d="M9 12.5v2M15 12.5v2"/><path d="M2.5 12v3M21.5 12v3"/>',
            services: [
                { title: "Разработка ИИ-ассистентов", href: "/services/ai-assistants-chatbots" },
                { title: "ИИ агенты для Авито", href: "/services/ai-bot-avito" },
                { title: "Настройка n8n", href: "/services/n8n-automation" },
                { title: "Интеграция с 1С и CRM", href: "/services/ai-integration-1c-crm" },
            ],
        },
        {
            id: "ai-implementation",
            title: "Внедрение ИИ в бизнес",
            description: "Разбираем процессы, данные и звонки, находим участки, где ИИ окупается, и внедряем в работу.",
            summary: "Процессы, данные и звонки: внедрение с эффектом",
            href: "/vnedrenie-ii",
            iconCluster: "ai-integration",
            icon: '<path d="M4 19V5M4 19h16"/><path d="M7 15l4-4 3 2 4-6"/><path d="M15 7h3v3"/>',
            services: [
                { title: "Внедрение ИИ в бизнес", href: "/services/ai-integration" },
                { title: "AI Видеоаналитика", href: "/services/ai-video-surveillance" },
                { title: "Анализ звонков", href: "/services/speech-recognition-analysis" },
                { title: "AI Маркетинг", href: "/services/ai-marketing-content" },
                { title: "Парсинг и сбор данных", href: "/services/ai-data-scraping" },
            ],
        },
        {
            id: "consultation",
            title: "Консультации и аудит",
            description: "Оцениваем задачу и данные, собираем roadmap внедрения с бюджетом, сроками и рисками проекта.",
            summary: "Аудит, roadmap и обучение работе с ИИ",
            href: "/consultation",
            iconCluster: "consultation",
            icon: '<path d="M20 6.5v8a2 2 0 0 1-2 2H9l-5 3V8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/><path d="M8.5 11l2 2 4-4"/>',
            services: [
                { title: "AI Консалтинг и Roadmap", href: "/services/ai-roadmap-consulting" },
                { title: "Обучение работе с ИИ", href: "/services/ai-workshops-education" },
                { title: "Обучение ИИ", href: "/services/ai-training" },
                { title: "Аудит и roadmap", href: "/consultation/ai-audit" },
                { title: "Стоимость внедрения", href: "/consultation/stoimost-vnedreniya-ai" },
                { title: "Онлайн-консультация", href: "/consultation/online-ai-consultation" },
            ],
        },
        {
            id: "vibe-coding",
            title: "Вайб-кодинг и MVP",
            description: "Прототипируем и собираем MVP на Claude Code, настраиваем MLOps и доводим продукт до релиза.",
            summary: "Прототипы, MVP и MLOps на Claude Code",
            href: "/vibe-coding",
            iconCluster: "vibe-coding",
            icon: '<path d="M9 8l-4 4 4 4"/><path d="M15 8l4 4-4 4"/><path d="M13.2 6l-2.4 12"/>',
            services: [
                { title: "Вайб-кодинг и MLOps", href: "/vibe-coding/mlops-engineer" },
                { title: "Прототипы и MVP", href: "/services/mvp-prototyping" },
                { title: "Low-code сайты с AI", href: "/services/low-code-claude" },
                { title: "Настройка Claude Code", href: "/services/claude-setup" },
                { title: "Разработка RAG и ИИ-агентов с поиском по документам", href: "/vibe-coding/ai-agents-rag-development" },
            ],
        },
        {
            id: "web",
            title: "Веб-разработка и сайты",
            description: "Делаем сайты и мобильные приложения, подключаем оплату и CMS и поддерживаем после запуска.",
            summary: "Сайты, приложения и интеграции",
            href: "/services/web-development",
            iconCluster: "web-development",
            icon: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M3.5 9.5h17"/><path d="M7 7.3h.01M9.6 7.3h.01"/>',
            services: [
                { title: "Верстка HTML/CSS", href: "/services/html-layout" },
                { title: "Поддержка сайтов", href: "/services/web-support" },
                { title: "Мобильные приложения", href: "/services/mobile-apps" },
                { title: "Платежные системы", href: "/services/payment-integration" },
                { title: "Настройка Directus", href: "/services/directus-setup" },
            ],
        },
        {
            id: "infrastructure",
            title: "Инфраструктура и MLOps",
            description: "Разворачиваем инфраструктуру, проектируем AI-системы, настраиваем бэкапы и запуск проектов.",
            summary: "Серверы, архитектура и сопровождение",
            href: "/services/infrastructure-dokploy",
            iconCluster: "infrastructure-dokploy",
            icon: '<rect x="4" y="4.5" width="16" height="6" rx="2"/><rect x="4" y="13.5" width="16" height="6" rx="2"/><path d="M7.6 7.5h.01M7.6 16.5h.01"/>',
            services: [
                { title: "Проектирование и разработка AI-систем", href: "/services/ai-solution-architecture" },
                { title: "Рефакторинг и оптимизация", href: "/services/code-refactoring" },
                { title: "Резервное копирование и перенос проектов", href: "/services/backup-migration" },
            ],
        },
    ],
};

export const TOP_LEVEL_NAV: NavTopItem[] = [
    { id: "services", title: "Услуги", href: "/services", kind: "panel" },
    {
        id: "ai-agents",
        title: "ИИ-агенты",
        href: "/ai-agents",
        kind: "dropdown",
        items: [
            { title: "Разработка ИИ-агентов", href: "/ai-agents" },
            { title: "Разработка agent harness", href: "/services/ai-solution-architecture/ai-agent-development" },
            { title: "Внедрение в процессы", href: "/ai-agents/ai-agent-implementation" },
            { title: "Внедрение ИИ", href: "/vnedrenie-ii" },
        ],
    },
    { id: "courses", title: "Курсы", href: "/courses", kind: "link" },
    { id: "cases", title: "Кейсы", href: "/case", kind: "link" },
    { id: "blog", title: "Блог", href: "/blog", kind: "link" },
    {
        id: "agency",
        title: "Агентство",
        href: "/about",
        kind: "dropdown",
        items: [
            { title: "Об AiCRAFT", href: "/about" },
            { title: "Цены", href: "/pricing" },
            { title: "Калькулятор", href: "/calculator" },
            { title: "Обучение разработке с ИИ", href: "/ai-training" },
            { title: "Открытые проекты", href: "/opensource" },
            { title: "База знаний", href: "/knowledge" },
        ],
    },
];

/** Все ссылки услуг из панели: по этому списку проверяют, что в навигации ничего не потерялось. */
export const ALL_SERVICE_LINKS: NavLink[] = SERVICES_PANEL.directions.flatMap((direction) => direction.services);

/** Группа каталога `/services`: направление, его описание и услуги-хабы. */
export interface ServiceGroup<T> {
    direction: NavDirection;
    items: T[];
}

/** Заголовок группы для услуг, которых нет ни в одном направлении. */
export const OTHER_SERVICE_GROUP = {
    id: "other",
    title: "Другое",
    summary: "Услуги вне основных направлений",
};

/**
 * Раскладывает хабы услуг из CMS по направлениям панели: сначала по совпадению адреса,
 * затем по кластеру услуги. Всё, что не совпало ни разу, возвращается в `other`,
 * чтобы каталог не терял услуги.
 */
export function groupHubsByDirection<T extends { url: string; cluster: string }>(
    entries: ReadonlyArray<T>,
): { groups: Array<ServiceGroup<T>>; other: T[] } {
    const buckets = new Map<string, T[]>(SERVICES_PANEL.directions.map((direction) => [direction.id, []]));
    const other: T[] = [];

    for (const entry of entries) {
        const byLink = SERVICES_PANEL.directions.find(
            (direction) => direction.href === entry.url || direction.services.some((service) => service.href === entry.url),
        );
        const byCluster = byLink || SERVICES_PANEL.directions.find((direction) => direction.iconCluster === entry.cluster);
        const direction = byCluster || null;

        if (direction) buckets.get(direction.id)?.push(entry);
        else other.push(entry);
    }

    return {
        groups: SERVICES_PANEL.directions.map((direction) => ({
            direction,
            items: buckets.get(direction.id) || [],
        })),
        other,
    };
}
