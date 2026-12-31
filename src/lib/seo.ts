export const DEFAULT_OG_IMAGE = "/images/og/agentic-ai.jpg";

export function robotsDirective(isIndex: boolean | undefined, seoRobots?: string | null): string | undefined {
  if (isIndex === false) return "noindex,follow";
  const robots = seoRobots?.trim();
  return robots || undefined;
}

// Обложки блога лежат в /images/blog/<slug>.svg, для соцсетей и JSON-LD нужен растровый OG JPG.
export function ogImagePath(image?: string): string {
  const value = image || DEFAULT_OG_IMAGE;
  if (value.startsWith("/images/og-")) return DEFAULT_OG_IMAGE;
  if (value.startsWith("/images/blog/") && value.endsWith(".svg")) {
    return value.replace("/images/blog/", "/images/og/").replace(/\.svg$/, ".jpg");
  }
  return value.split("?")[0].toLowerCase().endsWith(".svg") ? DEFAULT_OG_IMAGE : value;
}

export const pageSeo: Record<string, { title: string; description: string; keywords: string }> = {
  "/": {
    title: "ИИ для бизнеса в Тюмени: агенты и чат-боты | AiCRAFT",
    description: "Разрабатываем ИИ-агентов и чат-ботов для бизнеса в Тюмени, подключаем CRM и 1С. Пилот за 2–4 недели от 15 000 ₽. Звоните +7 (908) 871-20-26.",
    keywords: "ии для бизнеса в тюмени, внедрение ии тюмень, ии агенты тюмень, разработка чат-ботов тюмень, автоматизация бизнеса тюмень, разработка сайтов тюмень, ии агенты для бизнеса, ии агенты, ai агент, внедрение ии, ии для бизнеса, ai бизнес, ии агенты под ключ, ии агенты для бизнеса купить, разработка ии агентов, ии агент для продаж, ии для продаж, ии компании, услуги ии, интеграция ии, нейросеть для бизнеса, ии агенты для малого бизнеса, ии агенты для бизнеса в россии, ии агенты для бизнеса обучение, готовые ии агенты, кто такие ии агенты, агентный ии, agentic ai, ии агентство",
  },
  "/about": {
    title: "Об AiCRAFT: разработка ИИ для бизнеса в Тюмени",
    description: "Команда AiCRAFT разрабатывает ИИ-агентов и автоматизацию для компаний Тюмени. Разбираем процессы и проверяем пилот на ваших примерах.",
    keywords: "агентство AiCRAFT, команда AiCRAFT, подход к ИИ-проектам",
  },
  "/contact": {
    title: "Контакты AiCRAFT: ИИ и сайты для бизнеса в Тюмени",
    description: "Позвоните +7 (908) 871-20-26 или оставьте заявку: ИИ-агенты, чат-боты, автоматизация и сайты для бизнеса в Тюмени. Пилот от 15 000 ₽.",
    keywords: "контакты AiCRAFT, написать AiCRAFT, реквизиты AiCRAFT",
  },
  "/services": {
    title: "Внедрение ИИ и чат-боты в Тюмени: услуги | AiCRAFT",
    description: "Услуги для бизнеса в Тюмени: ИИ-агенты, чат-боты, подключение CRM и 1С, сайты и автоматизация заявок. Аудит от 5 000 ₽, пилот от 15 000 ₽.",
    keywords: "услуги по внедрению ии тюмень, услуги по внедрению ии в бизнес, внедрение ии в бизнес, разработка ии агентов, ии агенты для бизнеса, автоматизация бизнес процессов с помощью ии, интеграция ии в бизнес, заказать ии агента, внедрение ии агентов",
  },
  "/pricing": {
    title: "Сколько стоит внедрение ИИ: цены и состав работ | AiCRAFT",
    description: "Стоимость ИИ считаем по этапам: аудит процесса от 5 000 ₽, пилот от 15 000 ₽, внедрение — по объёму работ. Оценка ИИ начинается с аудита.",
    keywords: "стоимость ии, цена ии, сколько стоит ии, сколько стоит внедрение ии, внедрение ии, оценка ии, стоимость внедрения ии",
  },
  "/calculator": {
    title: "Калькулятор стоимости ИИ для бизнеса | AiCRAFT",
    description: "Оцените бюджет по своим задачам. Выберите автоматизацию, ИИ-агента, автоответы, автообзвоны или консультанта и получите предварительный расчёт.",
    keywords: "калькулятор стоимости ИИ, рассчитать стоимость ИИ-агента, предварительная смета автоматизации",
  },
  "/knowledge": {
    title: "База знаний об ИИ-агентах, RAG и пилотах | AiCRAFT",
    description: "Отвечаем на вопросы о внедрении ИИ-агентов. Как выбрать модель, подключить базу знаний, ограничить доступы и проверить результат пилота.",
    keywords: "база знаний AiCRAFT, вопросы об ИИ-агентах, вопросы о RAG, проверка пилота ИИ",
  },
  "/testimonials": {
    title: "Отзывы о проектах AiCRAFT и обратная связь",
    description: "Расскажите, как прошла работа с командой AiCRAFT. На странице можно перейти к форме обратной связи и опубликованным кейсам.",
    keywords: "отзывы AiCRAFT, отзывы о разработке ИИ",
  },
  "/case": {
    title: "Кейсы внедрения ИИ и автоматизации | AiCRAFT",
    description: "Показываем, как решали задачи поддержки, документооборота и аналитики. Разбираем исходный процесс, интеграции и результаты проектов.",
    keywords: "кейсы внедрения ИИ, примеры автоматизации, кейсы ИИ-агентов",
  },
  "/opensource": {
    title: "Открытые проекты AiCRAFT и репозитории",
    description: "Публикуем инструменты для чата на своём сервере и работы с памятью ИИ-агентов. Откройте репозитории, инструкции и примеры использования.",
    keywords: "открытые проекты AiCRAFT, репозитории AiCRAFT, инструменты разработки ИИ",
  },
  "/blog": {
    title: "Блог об ИИ-агентах и автоматизации | AiCRAFT",
    description: "Пишем о разработке и внедрении ИИ-агентов. Разбираем инструменты, интеграции и способы проверить, подходит ли автоматизация для задачи.",
    keywords: "блог AiCRAFT, статьи об ИИ-агентах, статьи об автоматизации",
  },
  "/blog/categories": {
    title: "Рубрики блога AiCRAFT об ИИ и разработке",
    description: "Выберите рубрику блога. Собрали статьи об ИИ-агентах, внедрении ИИ, разработке, профессиях, автоматизации и электронной коммерции.",
    keywords: "категории блога, темы ИИ, автоматизация, разработка",
  },
  "/chat": {
    title: "Онлайн-чат с ИИ-консультантом AiCRAFT",
    description: "Спросите ИИ-консультанта об услугах AiCRAFT, этапах пилота или подготовке к первому разговору. Для оценки проекта можно оставить заявку.",
    keywords: "ИИ-консультант AiCRAFT, онлайн-чат AiCRAFT, вопросы об услугах AiCRAFT",
  },
};

const isSchemaObject = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null && !Array.isArray(value);

const schemaTypes = (item: Record<string, unknown>): string[] => {
    const type = item["@type"];
    return Array.isArray(type) ? type.map(String) : typeof type === "string" ? [type] : [];
};

// Ключ элемента для склейки массивов: разметка одного объекта узнаётся по @type и @id.
const schemaItemKey = (item: unknown): string | undefined => {
    if (!isSchemaObject(item)) return undefined;
    const type = schemaTypes(item).join(",");
    const id = typeof item["@id"] === "string" ? item["@id"] : "";
    if (!id && !type) return undefined;
    return `${type}|${id}`;
};

const mergeSchemaArrays = (codeItems: unknown[], cmsItems: unknown[]): unknown[] => {
    const merged = [...codeItems];
    const positions = new Map<string, number>();
    merged.forEach((item, position) => {
        const key = schemaItemKey(item);
        if (key) positions.set(key, position);
    });
    for (const cmsItem of cmsItems) {
        const key = schemaItemKey(cmsItem);
        const position = key ? positions.get(key) : undefined;
        if (key && position !== undefined) {
            merged[position] = mergeSchemaItem(merged[position] as Record<string, unknown>, cmsItem as Record<string, unknown>);
        } else if (key) {
            positions.set(key, merged.length);
            merged.push(cmsItem);
        } else if (!merged.some((existing) => JSON.stringify(existing) === JSON.stringify(cmsItem))) {
            merged.push(cmsItem);
        }
    }
    return merged;
};

// Поля CMS приоритетнее, но поля кода, которых нет в CMS (offers, priceRange, areaServed, provider), сохраняются.
function mergeSchemaItem(code: Record<string, unknown>, cms: Record<string, unknown>): Record<string, unknown> {
    const merged: Record<string, unknown> = { ...code };
    for (const [key, cmsValue] of Object.entries(cms)) {
        const codeValue = merged[key];
        if (isSchemaObject(codeValue) && isSchemaObject(cmsValue)) {
            merged[key] = mergeSchemaItem(codeValue, cmsValue);
        } else if (Array.isArray(codeValue) && Array.isArray(cmsValue)) {
            merged[key] = mergeSchemaArrays(codeValue, cmsValue);
        } else {
            merged[key] = cmsValue;
        }
    }
    return merged;
}

// JSON-LD из CMS дополняет собранную кодом разметку того же @type: один объект на тип, без дублей Schema.org.
export function mergeJsonLd(
    codeSchema: Array<Record<string, unknown> | null | undefined>,
    cmsSchema: unknown,
): Array<Record<string, unknown>> {
    const cmsItems = (Array.isArray(cmsSchema) ? cmsSchema : cmsSchema ? [cmsSchema] : [])
        .filter((item): item is Record<string, unknown> => typeof item === "object" && item !== null);
    const codeItems = codeSchema.filter((item): item is Record<string, unknown> => Boolean(item));
    const pending = [...cmsItems];
    const merged = codeItems.map((item) => {
        const types = schemaTypes(item);
        const cmsIndex = pending.findIndex((cmsItem) => schemaTypes(cmsItem).some((type) => types.includes(type)));
        if (cmsIndex < 0) return item;
        const [cmsItem] = pending.splice(cmsIndex, 1);
        return mergeSchemaItem(item, cmsItem);
    });
    return [...merged, ...pending];
}
