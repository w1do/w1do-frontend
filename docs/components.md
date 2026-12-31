# Карта компонентов

Документ описывает все компоненты в `src/components/` (75 компонента `.astro`/`.tsx`: 65 вне `courses/` и 10 в `courses/`). Стилевые файлы (`.css`) и `shared/VoiceInput.css` в счёт не входят; `courses/CourseAccess.css` и `courses/SubscriptionModal.css` упомянуты в разделе курсов.

Ширину и центрирование секций задаёт `src/styles/sections.css`. Компоненты не задают свой `max-width` и не создают собственный `.container` для ширины; вертикальные отступы остаются за вызывающей разметкой.

Условные обозначения:
- **Статус**: активен — импортируется и рендерится; `устарел` — импортируется только в устаревших местах или заменён; `не используется` — импортов нет.
- **Props**: обязательные пропсы отмечены как `required`, остальные — опциональные. Значения по умолчанию указаны в скобках. Все данные взяты из `interface Props` и деструктуризации `Astro.props` / параметров React-компонента.
- Астро-компоненты (`.astro`) подключаются как `import X from "…"`. React-острова (`.tsx`) гидратируются директивой `client:*`.

---

## Главный экран и секции страницы (корень `components/`)

### About.astro
- **Путь**: `src/components/About.astro`
- **Статус**: активен (`src/pages/about.astro`, `src/pages/services.astro` и другие страницы)
- **Назначение**: блок «О компании» с заголовком, описанием, счётчиком и ссылкой. Заголовок и подзаголовок по умолчанию — «Об агентстве AiCRAFT» и «Помогаем встроить ИИ в работу компании». Ссылка выводится только если заданы оба — `linkHref` и `linkText`.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| homeOriginal | boolean | нет | — |
| subTitle | string | нет | — |
| title | string | нет | — |
| description | string | нет | — |
| counterValue | string | нет | — |
| counterTag | string | нет | — |
| counterDescription | string | нет | — |
| linkHref | string | нет | — |
| linkText | string | нет | — |

- **Пример**:
```astro
---
import About from "../components/About.astro";
---
<About title="О команде AiCRAFT" linkHref="/about" linkText="Подробнее" />
```

### Awards.astro
- **Путь**: `src/components/Awards.astro`
- **Статус**: активен
- **Назначение**: блок наград и достижений со счётчиком и слайдером.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| awards | AwardItem[] | нет | встроенный список |
| counterValue | string | нет | — |
| counterDesc | string | нет | — |
| sliderText | string | нет | — |
| showSocialLinks | boolean | нет | — |

- **Пример**:
```astro
---
import Awards from "../components/Awards.astro";
---
<Awards counterValue="10+" counterDesc="лет на рынке" showSocialLinks />
```

### Choose.astro
- **Путь**: `src/components/Choose.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/pricing.astro`, `src/pages/services.astro`, `src/layouts/LandingClusterLayout.astro`)
- **Назначение**: блок «Как проверяем ИИ-решение» с двумя преимуществами и карточкой цены. На главной (`src/pages/index.astro`) блок выводится с заголовком и текстами по умолчанию из кода.
- **Props**: `homeOriginal` (boolean, по умолчанию `false`), `subTitle` (по умолчанию «Подход к внедрению»), `title` (по умолчанию «Как проверяем ИИ-решение»), `description`, `benefit1Title`, `benefit1Desc`, `benefit2Title`, `benefit2Desc`, `priceTitle` (по умолчанию «Оценка проекта»), `priceDesc`, `priceValue`, `priceNote`, `secondaryContactHref` — все опциональные. Значения по умолчанию заданы в frontmatter компонента.
- **Пример**:
```astro
---
import Choose from "../components/Choose.astro";
---
<Choose benefit1Title="Понятные сроки" priceValue="от 300 000 ₽" />
```

### Cta.astro
- **Путь**: `src/components/Cta.astro`
- **Статус**: активен (`src/components/Cta.astro`, лендинги)
- **Назначение**: призыв к действию с формой. Передаёт параметры в `ContactForm` в варианте `compact`.
- **Props**: `homeOriginal` (boolean), `subTitle`, `title`, `description`, `formTitle`, `source`, `formId`, `btnText`, `btnLink` — все опциональные.
- **Пример**:
```astro
---
import Cta from "../components/Cta.astro";
---
<Cta title="Обсудим задачу" formId="cta-main" source="landing" />
```

### Faqs.astro
- **Путь**: `src/components/Faqs.astro`
- **Статус**: активен (`src/pages/index.astro`)
- **Назначение**: блок FAQ на базе `shared/faq/FaqItem.astro`.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| homeOriginal | boolean | нет | — |
| withBottomSpacing | boolean | нет | — |
| subTitle | string | нет | — |
| title | string | нет | — |
| description | string | нет | — |
| customFaqs | `{ question: string; answer: string }[]` | нет | встроенный набор |

- **Пример**:
```astro
---
import Faqs from "../components/Faqs.astro";
---
<Faqs customFaqs={[{ question: "Сколько стоит пилот?", answer: "От 300 000 ₽." }]} />
```

### Feature.astro
- **Путь**: `src/components/Feature.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/pricing.astro`, `src/pages/services.astro`)
- **Назначение**: блок «Архитектура и запуск» с кнопкой и ссылкой на валидацию. При `homeOriginal={true}` (главная) выводится вариант с блоками «Нейросеть, чат-бот, ИИ-ассистент и ИИ-агент» (box-1), box-3 и box-5 и кнопкой «Связаться» (ссылка на Telegram из `PUBLIC_TELEGRAM_URL`).
- **Props**: `homeOriginal` (boolean, по умолчанию `false`), `subTitle`, `title`, `description`, `buttonHref`, `buttonText`, `validationHref` — все опциональные. По умолчанию `buttonHref` зависит от `homeOriginal`.
- **Пример**:
```astro
---
import Feature from "../components/Feature.astro";
---
<Feature title="Как проектируем окружение" buttonText="Обсудить" />
```

### HeroAgentDemo.astro
- **Путь**: `src/components/HeroAgentDemo.astro`
- **Статус**: активен (`src/pages/index.astro`)
- **Назначение**: главный экран главной: H1, подзаголовок, заявка в одну строку (`hero/HeroLeadForm.tsx`, `layout="inline"`), строка о бесплатном разборе, ссылка в Telegram (`shared/TelegramBotCta.astro`, вариант `link`), рейтинг, пример диалога `hero/AgentDialogDemo.astro`. Атрибуты `data-winter-avoid` и `data-winter-robot-right` задают новогоднему роботу `shared/WinterTheme.astro` занятые зоны и сторону на телефоне.
- **Props**: `title`, `description`, `submitLabel`, `reviewNote`, `telegramLabel`, `telegramGoal`, `ratingValue`, `ratingNote` (все `string`), `scenarios: HeroScenario[]` обязательны; `formSource?: string`, по умолчанию `"hero"`.
- **Слот**: `after-hero`.
- **Пример**:
```astro
<HeroAgentDemo
    title="ИИ-агенты для бизнеса"
    description="Запускаем пилот на одном процессе."
    submitLabel="Рассчитать проект"
    reviewNote="Разбор бесплатный."
    telegramLabel="или напишите в Telegram"
    telegramGoal="cta_click_hero_telegram"
    ratingValue="4.9 из 5"
    ratingNote="более 100 отзывов на фриланс-биржах"
    scenarios={HERO_SCENARIOS}
/>
```

### shared/IntegrationsAssistant.astro
- **Путь**: `src/components/shared/IntegrationsAssistant.astro`
- **Статус**: активен (`src/pages/index.astro`, слот `after-hero` у `HeroAgentDemo`)
- **Назначение**: листаемая лента интеграций (стрелки, перетаскивание, свайп) с линейными значками и карточка заказа услуги через ассистента с фоном `public/images/assistant-orbits-{960,1920}.webp`: заголовок, подзаголовок, кнопка на бота и пример переписки, который проигрывается при появлении на экране. Ширину держит `shared/Section.astro`, размеры считаются в `cqw` от ширины блока.
- **Props**: `integrations: { name, icon: "amocrm" | "bitrix24" | "1c" | "telegram" | "phone" | "whatsapp" | "mail" | "avito" | "site" | "api" | "mcp", active? }[]`, `integrationsLabel: string`, `title: string[]`, `lead: string[]` (строки переносов), `cta: { label, href?, goal? }` (`href` по умолчанию `TELEGRAM_BOT_URL`), `chat: { label, question: string[], questionTime, answer: string[], answerTime }` обязательны; `id?: string`.
- **Пример**:
```astro
<IntegrationsAssistant
    integrationsLabel="Подключаем"
    integrations={[{ name: "Telegram", icon: "telegram", active: true }]}
    title={["Закажите услугу", "через нашего ассистента"]}
    lead={["Расскажите всё подробно."]}
    cta={{ label: "Написать ассистенту", goal: "cta_click_integrations_telegram" }}
    chat={{ label: "Пример переписки", question: ["Нужен бот."], questionTime: "11:42", answer: ["Принял задачу."], answerTime: "11:43" }}
/>
```

### hero/AgentDialogDemo.astro
- **Путь**: `src/components/hero/AgentDialogDemo.astro`
- **Статус**: активен (`src/components/HeroAgentDemo.astro`)
- **Назначение**: пример работы агента: вкладки сценариев на radio, диалог и карточка результата. Реплики появляются по очереди средствами CSS; небольшой скрипт компонента переключает вкладки по кругу (8 с), ставит паузу при наведении, фокусе и вне экрана и отключает автопереключение после выбора пользователя. При `prefers-reduced-motion: reduce` всё показано сразу. Переключение рассчитано на три сценария. Данные лежат в `src/lib/hero-scenarios.ts`.
- **Props**: `scenarios: HeroScenario[]`; `legend?: string`, `agentName?: string`, `exampleLabel?: string` со значениями по умолчанию.
- **Пример**:
```astro
<AgentDialogDemo scenarios={HERO_SCENARIOS} />
```

### Hero.astro
- **Путь**: `src/components/Hero.astro`
- **Статус**: не подключён; на главной заменён на `HeroAgentDemo.astro`, сохранён для отката
- **Назначение**: главный экран с заголовком, описанием, CTA в Telegram-бота (`shared/TelegramBotCta.astro`, вариант `hero`) в колонке `.hero-copy`, форм-лидом `HeroLeadForm` и блоком доказательств.
- **Props**: `title?: string`, `description?: string`, `ctaLabel?: string`, `ctaNote?: string`, `ctaGoal?: string`. Значения по умолчанию заданы в коде; главная передаёт тексты CTA пропсами.
- **Внутри**: React-остров `hero/HeroLeadForm.tsx`, подключён в `Hero.astro` с `client:load` и `source="hero"`.
- **Пример**:
```astro
---
import Hero from "../components/Hero.astro";
---
<Hero
    title="ИИ-агенты для бизнеса"
    description="Внедряем агентов в ваши системы."
    ctaLabel="Начать консультацию в Telegram"
    ctaNote="Предварительная консультация и первичная заявка — в переписке с ИИ-ассистентом."
    ctaGoal="cta_click_hero_telegram"
/>
```

### IntroVideo.astro
- **Путь**: `src/components/IntroVideo.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/pricing.astro`, `src/pages/services.astro`, `src/layouts/LandingClusterLayout.astro`)
- **Назначение**: вводный видеоблок с бегущей строкой.
- **Props**: `homeOriginal` (boolean, по умолчанию `false`), `subTitle` (по умолчанию «Видео»), `title`, `description`, `tickerItems?: string[]` (по умолчанию «ИИ-агенты», «Интеграции», «Проверка качества», «Запуск»), `linkHref`, `linkText` — все опциональные. Ссылка выводится только если заданы оба.
- **Пример**:
```astro
---
import IntroVideo from "../components/IntroVideo.astro";
---
<IntroVideo tickerItems={["Агенты", "RAG", "MCP"]} linkHref="/services" linkText="Все услуги" />
```

### Pricing.astro
- **Путь**: `src/components/Pricing.astro`
- **Статус**: активен (`src/pages/pricing.astro` и лендинги)
- **Назначение**: сетка тарифов. Каждый пакет описывается интерфейсом `PricingItem`.
- **Props**:

| Пропс | Тип | Обязательный |
|---|---|---|
| homeOriginal | boolean | нет |
| subTitle | string | нет |
| title | string | нет |
| description | string | нет |
| pricingItems | PricingItem[] | нет |
| contactHref | string | нет |
| calculatorNote | string | нет |
| secondaryHref | string | нет |
| secondaryText | string | нет |

`PricingItem`: `title` (required), `price?`, `unit?`, `estimateBasis?`, `description` (required), `features: string[]` (required), `icon?`, `term?`, `highlighted?`.

- **Значения по умолчанию**: если `pricingItems` не передан, карточки строятся из `getPackages()` (`src/lib/pricing.ts`): `title` ← `name`, `price` ← `formatPrice(pkg)`, `term`, `icon`, `highlighted`. `features` в `PricingItem` — это `string[]`; в `lib/pricing` `features` имеет тип `PricingFeature[]`, поэтому при маппинге берётся только `feature.title`: описания пунктов не выводятся, только заголовки. Тексты заголовка и описания тоже имеют значения по умолчанию (см. `Props` выше).

- **Пример**:
```astro
---
import Pricing from "../components/Pricing.astro";
---
<Pricing pricingItems={[{ title: "Пилот", description: "Один процесс", features: ["Интеграция", "Тесты"] }]} />
```

### Process.astro
- **Путь**: `src/components/Process.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/services.astro`, `src/pages/pricing.astro`)
- **Назначение**: блок из четырёх шагов процесса работы.
- **Props**: `homeOriginal`, `subTitle`, `title`, `description`, `buttonText`, `buttonHref`, `step1Title`…`step4Title`, `step1Desc`…`step4Desc` — все опциональные строки.
- **Пример**:
```astro
---
import Process from "../components/Process.astro";
---
<Process step1Title="Анализ" step1Desc="Разбираем процесс и данные." />
```

### Segments.astro
- **Путь**: `src/components/Segments.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/pricing.astro`)
- **Назначение**: карточки сегментов задач. Для каждого указаны задача и результат. Компонент переиспользуется на главной и на `/pricing`: без пропсов выводятся четыре карточки по умолчанию (Поддержка клиентов, Продажи и заявки с `featured: true`, Документы и регламенты, Производство), поэтому вывод `/pricing` не меняется.
- **Props**: `subTitle` (по умолчанию «Типовые задачи»), `title` (по умолчанию «Какие задачи бизнеса можно поручить ИИ-агенту»), `description`, `items?: Segment[]` — все опциональные. `Segment`: `title`, `icon`, `task`, `result` (required), `featured?`.
- **Внутри**: набор `workflowNodes` / `workflows` и кастомный элемент `aicraft-workflow` для визуализации сценария.
- **Пример**:
```astro
---
import Segments from "../components/Segments.astro";
---
<Segments title="Где применяем агентов" />
```

### Services.astro
- **Путь**: `src/components/Services.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/services.astro`)
- **Назначение**: список услуг, передаётся в `services/ServicesList.astro`.
- **Props**: `homeOriginal`, `subTitle`, `title`, `description` (опциональные), `limit?: number`.
- **Пример**:
```astro
---
import Services from "../components/Services.astro";
---
<Services homeOriginal limit={4} />
```

### Testimonials.astro
- **Путь**: `src/components/Testimonials.astro`
- **Статус**: активен (`src/pages/index.astro`, `src/pages/case.astro`, `src/pages/services.astro`, `src/layouts/ServiceLandingLayout.astro`)
- **Назначение**: отзывы клиентов.
- **Props**: `homeOriginal` (boolean, по умолчанию `false`), `subTitle`, `title`, `description`, `testimonials?: TestimonialItem[]`, `ctaText`, `showFeedback?` (boolean, по умолчанию `false`), `secondaryHref`, `secondaryText` — опциональные. Ссылка `secondaryHref` + `secondaryText` выводится только если заданы оба. Если `testimonials` пуст и `showFeedback` не `true`, компонент ничего не выводит. `TestimonialItem`: `rating: number`, `text`, `authorName`, `authorRole`, `authorImage` (все required).
- **Пример**:
```astro
---
import Testimonials from "../components/Testimonials.astro";
---
<Testimonials showFeedback />
```

### Works.astro
- **Путь**: `src/components/Works.astro`
- **Статус**: активен (`src/layouts/ServiceLandingLayout.astro`)
- **Назначение**: список инструментов и моделей (ChatGPT, Claude и др.) со значками из `/images/llm/`.
- **Props**: `servicePath?: string`. Остальное — встроенный список `WorksItem`: `name`, `description`, `icon`, `year?`.
- **Пример**:
```astro
---
import Works from "../components/Works.astro";
---
<Works servicePath="/services/ai-agents" />
```

### ExpertiseVideos.astro
- **Путь**: `src/components/ExpertiseVideos.astro`
- **Статус**: активен (`src/pages/index.astro`)
- **Назначение**: видеоблок экспертизы с JSON-LD разметкой (`shared/JsonLd.astro`).
- **Props**: `formId: string` (required).
- **Пример**:
```astro
---
import ExpertiseVideos from "../components/ExpertiseVideos.astro";
---
<ExpertiseVideos formId="expertise-form" />
```

---

## Блог — `blog/`

### blog/Blog.astro
- **Путь**: `src/components/blog/Blog.astro`
- **Статус**: активен (`src/pages/index.astro`)
- **Назначение**: обёртка страницы блога, загружает посты через `getBlogPosts`.
- **Props**: `title?: string`, `description?: string`.
- **Пример**:
```astro
---
import Blog from "../components/blog/Blog.astro";
---
<Blog title="Блог AiCRAFT" />
```

### blog/BlogBreadcrumbs.astro
- **Путь**: `src/components/blog/BlogBreadcrumbs.astro`
- **Статус**: активен (`src/layouts/BlogLayout.astro`)
- **Назначение**: хлебные крошки записи блога.
- **Props**: `title` (required), `pubDate?`, `breadcrumbItems?`, `author?`.
- **Пример**:
```astro
---
import BlogBreadcrumbs from "../components/blog/BlogBreadcrumbs.astro";
---
<BlogBreadcrumbs title="Как мы внедряем RAG" pubDate={new Date()} />
```

### blog/BlogList.astro
- **Путь**: `src/components/blog/BlogList.astro`
- **Статус**: активен (`src/pages/blog/index.astro`, `src/pages/blog/page/[page].astro`, `src/pages/blog/categories/[...slug].astro`)
- **Назначение**: список постов с пагинацией.
- **Props**: `posts` (required), `currentPage?: number`, `totalPages?: number`.
- **Пример**:
```astro
---
import BlogList from "../components/blog/BlogList.astro";
---
<BlogList posts={posts} currentPage={1} totalPages={3} />
```

### blog/BlogTopics.astro
- **Путь**: `src/components/blog/BlogTopics.astro`
- **Статус**: активен (`src/pages/blog/index.astro`, `src/pages/blog/page/[page].astro`)
- **Назначение**: список категорий (тем) блога.
- **Props**: `categories: BlogCategory[]` (required).
- **Пример**:
```astro
---
import BlogTopics from "../components/blog/BlogTopics.astro";
---
<BlogTopics categories={categories} />
```

### blog/CategoryCards.astro
- **Путь**: `src/components/blog/CategoryCards.astro`
- **Статус**: активен (`src/pages/blog/categories.astro`)
- **Назначение**: карточки категорий блога.
- **Props**: `categories: BlogCategory[]` (required).
- **Пример**:
```astro
---
import CategoryCards from "../components/blog/CategoryCards.astro";
---
<CategoryCards categories={categories} />
```

---

## Чат — `chat/`

### chat/AiChat.tsx
- **Путь**: `src/components/chat/AiChat.tsx`
- **Статус**: активен (`src/pages/chat.astro`, `chat/ChatPopup.tsx`)
- **Назначение**: интерфейс AI-чата. Логика — в `src/hooks/useAiChat`.
- **Props** (`AiChatProps`): `variant?: string`, `source?: string` — опциональные.
- **Пример**:

```astro
---
import AiChat from "../components/chat/AiChat";
---
<AiChat client:load variant="page" source="chat-page" />
```

### chat/ChatConsent.tsx
- **Путь**: `src/components/chat/ChatConsent.tsx`
- **Статус**: активен (импорт в `chat/AiChat.tsx`)
- **Назначение**: блок согласия пользователя на обработку данных в чате.
- **Props**: `disabled?: boolean`, `onAccept?: () => void`.
- **Пример**:

Внутренний компонент `AiChat`; отдельно не подключается. Вызов из `AiChat.tsx`:

```tsx
{consentRequired && !consentAccepted && <ChatConsent disabled={loading} onAccept={acceptConsent} />}
```

### chat/ChatLeadCard.tsx
- **Путь**: `src/components/chat/ChatLeadCard.tsx`
- **Статус**: активен (внутри чата)
- **Назначение**: карточка лида, которую чат показывает после сбора контактов.
- **Props**: `draft` (required), `disabled?: boolean`, `onConfirm?: () => void`, `onDismiss?: () => void`.
- **Пример**:

Внутренний компонент `AiChat`; отдельно не подключается. Вызов из `AiChat.tsx`:

```tsx
<ChatLeadCard
    draft={leadDraft}
    disabled={loading}
    onConfirm={confirmLead}
    onDismiss={dismissLeadDraft}
/>
```

### chat/ChatPopup.tsx
- **Путь**: `src/components/chat/ChatPopup.tsx`
- **Статус**: активен (`src/layouts/Layout.astro`)
- **Назначение**: всплывающее окно чата на всех страницах. Пропсов нет. При открытии отправляет цель Метрики `popup_open_chat` через `trackGoal` (`src/lib/analytics.ts`).
- **Props**: нет.
- **Пример**:

```astro
---
import ChatPopup from "../components/chat/ChatPopup";
---
<ChatPopup client:idle />
```

### chat/chat-markdown.ts
- **Путь**: `src/components/chat/chat-markdown.ts`
- **Статус**: активен (`tests/chat-markdown.test.ts`)
- **Назначение**: разбор markdown ответов чата. Экспортирует `LINK_PATTERN`, `parseMarkdown`, `parseInline`.
- **Props**: не компонент, пропсов нет.
- **Пример**:
```ts
import { parseMarkdown } from "../components/chat/chat-markdown.ts";
const html = parseMarkdown("**Привет**");
```

---

## Контакты и форма — `contact/`

### contact/ContactForm.tsx
- **Путь**: `src/components/contact/ContactForm.tsx`
- **Статус**: активен (импорт в лендингах и `src/components/Cta.astro`)
- **Назначение**: форма заявки. Использует `shared/VoiceInput.tsx` и `legal/LegalConsent.tsx`.
- **Props** (`ContactFormProps`): `variant?` (например, `compact`), `source?`, `formId?`, `title?`, `homeOriginal?` — опциональные.
- **Пример**:

```astro
---
import ContactForm from "../components/contact/ContactForm";
---
<ContactForm client:idle variant="full" source="contact-page" />
```

### contact/RequestModal.astro
- **Путь**: `src/components/contact/RequestModal.astro`
- **Статус**: активен (`src/layouts/Layout.astro`)
- **Назначение**: модальное окно заявки на всех страницах. Список услуг захардкожен в файле, ссылка на Telegram читается из `PUBLIC_TELEGRAM_URL`. При открытии отправляет цель Метрики `popup_open_request` через `trackGoal` (`src/lib/analytics.ts`).
- **Props**: нет.
- **Пример**:
```astro
---
import RequestModal from "../components/contact/RequestModal.astro";
---
<RequestModal />
```

---

## Главный экран — `hero/`

### hero/HeroVideoBackground.astro
- **Путь**: `src/components/hero/HeroVideoBackground.astro`
- **Статус**: активен (`src/components/HeroAgentDemo.astro`, проп `backdrop`)
- **Назначение**: фон главного экрана из нескольких роликов, которые по кругу сменяют друг друга кроссфейдом. Видео грузятся после `load` по одному; на экранах уже 1024px берётся вертикальный `mobileVideo`. При `prefers-reduced-motion` и экономии трафика остаётся постер первого слайда. Пауза вне экрана и в скрытой вкладке.
- **Пропсы**: `slides: HeroBackdropSlide[]` (`video`, `mobileVideo?`, `poster`, `mobilePoster?`), данные — `src/lib/hero-backdrop.ts`, файлы — `public/videos/hero/`.
- **Пример**:
```astro
<HeroVideoBackground slides={HERO_BACKDROP} />
```

### hero/HeroLeadForm.tsx
- **Путь**: `src/components/hero/HeroLeadForm.tsx`
- **Статус**: активен (`src/components/HeroAgentDemo.astro`, `src/components/Hero.astro`)
- **Назначение**: форма лида на главном экране: имя, телефон, согласие и ловушка от ботов. Имя обязательно и на сервере.
- **Props**: `source?: string` (по умолчанию `"hero"`), `layout?: "stacked" | "inline"` (в `inline` кнопка идёт перед согласием), `submitLabel?: string`, `note?: string` (пустая строка убирает подпись), `service?: string` (уходит в заявке как услуга). Стили `.hero-lead__*` задаёт родительский hero.
- **Пример**:

```astro
---
import HeroLeadForm from "../components/hero/HeroLeadForm";
---
<HeroLeadForm client:load source="hero" layout="inline" submitLabel="Рассчитать проект" note="" />
```

---

## Юридические тексты — `legal/`

### legal/LegalConsent.tsx
- **Путь**: `src/components/legal/LegalConsent.tsx`
- **Статус**: активен (`contact/ContactForm.tsx`)
- **Назначение**: чекбокс согласия с политикой обработки данных.
- **Props**: `id?: string`.
---

## Медиа — `media/`

- **Пример**:

Внутренний компонент формы; отдельно не подключается. Вызов из `ContactForm.tsx` и `HeroLeadForm.tsx`:

```tsx
<LegalConsent id={`${formId}-legal`} />
```

### media/MediaResources.astro
- **Путь**: `src/components/media/MediaResources.astro`
- **Статус**: активен (`src/pages/index.astro`)
- **Назначение**: блок ссылок на публикации в СМИ.
- **Props**: `subTitle?`, `title?`, `description?`, `counterValue?`, `counterDesc?`, `resources?: MediaResource[]` — все опциональные. По умолчанию берутся `MEDIA_SECTION` и `MEDIA_RESOURCES`.
- **Пример**:
```astro
---
import MediaResources from "../components/media/MediaResources.astro";
---
<MediaResources counterValue="30+" counterDesc="публикаций" />
```

---

## Проекты — `projects/`

### projects/ProjectCard.astro
- **Путь**: `src/components/projects/ProjectCard.astro`
- **Статус**: активен (`src/components/projects/Projects.astro`, `src/components/projects/ProjectsList.astro`)
- **Назначение**: карточка одного кейса.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| project | ProjectCardEntry | да | — |
| delay | string | нет | — |
| className | string | нет | — |
| basePath | string | нет | — |
| actionText | string | нет | — |

`ProjectCardEntry`: `id` (required), `title` (required), `description?`, `category?`, `categorySlug?`, `image?`.

- **Пример**:
```astro
---
import ProjectCard from "../components/projects/ProjectCard.astro";
---
<ProjectCard project={{ id: "1", title: "CRM-агент", category: "AI" }} />
```

### projects/Projects.astro
- **Путь**: `src/components/projects/Projects.astro`
- **Статус**: активен (лендинги через `src/content/landings/*`, `src/pages/index.astro`, `src/pages/case.astro`)
- **Назначение**: секция проектов с фильтрами по категориям.
- **Props**: `homeOriginal`, `subTitle`, `title`, `description`, `filterAll`, `filterSeo`, `filterAi`, `filterAutomation`, `footerText`, `footerLinkText` — все опциональные.
- **Пример**:
```astro
---
import Projects from "../components/projects/Projects.astro";
---
<Projects title="Наши проекты" filterAll="Все" />
```

### projects/ProjectsList.astro
- **Путь**: `src/components/projects/ProjectsList.astro`
- **Статус**: активен (`src/pages/case.astro`, `src/pages/opensource.astro`)
- **Назначение**: список карточек проектов.
- **Props**: `projects` (required, тип `ProjectCardEntry[]`), `basePath?` (по умолчанию `/case`), `actionText?` (по умолчанию `Смотреть проект`).
- **Пример**:
```astro
---
import ProjectsList from "../components/projects/ProjectsList.astro";
---
<ProjectsList projects={projects} basePath="/case" />
```

---

## Услуги — `services/`

### services/ServiceCard.astro
- **Путь**: `src/components/services/ServiceCard.astro`
- **Статус**: активен (`src/components/services/ServicesList.astro`, `src/pages/services.astro`)
- **Назначение**: карточка услуги.
- **Props**: `no` (required, строка), `title` (required), `description` (required), `icon` (required), `tags: string[]` (required), `link` (required), `delay?` (по умолчанию `"0s"`), `isListPage?` (по умолчанию `false`).
- **Пример**:
```astro
---
import ServiceCard from "../components/services/ServiceCard.astro";
---
<ServiceCard no="1" title="ИИ-агенты" description="Внедрение." icon="fa-robot" tags={["RAG"]} link="/services/ai-agents" />
```

### services/ServicePriceNote.astro
- **Путь**: `src/components/services/ServicePriceNote.astro`
- **Статус**: активен (`src/layouts/ServiceLandingLayout.astro`, `src/layouts/ServiceLayout.astro`)
- **Назначение**: строка с ценой услуги.
- **Props**: `offer: PublicServiceOffer` (required), `cluster?: string`, `fromHub?: boolean` (по умолчанию `false`).
- **Пример**:
```astro
---
import ServicePriceNote from "../components/services/ServicePriceNote.astro";
---
<ServicePriceNote offer={offer} cluster="ai-agents" />
```

### services/ServicesList.astro
- **Путь**: `src/components/services/ServicesList.astro`
- **Статус**: активен (`src/components/Services.astro`)
- **Назначение**: список карточек `ServiceCard`.
- **Props**: `services: any[]` (required), `isListPage?: boolean`.
- **Пример**:
```astro
---
import ServicesList from "../components/services/ServicesList.astro";
---
<ServicesList services={services} isListPage />
```

### services/ServicesCatalog.astro
- **Путь**: `src/components/services/ServicesCatalog.astro`
- **Статус**: активен (`src/pages/services.astro`)
- **Назначение**: каталог услуг на `/services`, сгруппированный по шести направлениям из `src/lib/navigation/menu.ts`. Сверху — панель якорей-чипов (6 ссылок, активное состояние по скроллу через `IntersectionObserver`, без библиотек), дальше группы: заголовок направления, короткое описание одной строкой (`NavDirection.summary`), ссылка «Все услуги направления» и карточки `services/ServiceCard.astro` в существующей сетке. Состав групп не хардкодится: раскладку делает `groupHubsByDirection` (сначала по адресу, затем по кластеру); услуги CMS вне маппинга попадают в группу «Другое», а не теряются. Отступы: `shared/Section.astro` снаружи, `.page-services` держит вертикальные отступы каталога, локальных `max-width` нет.
- **Props**: `services: CatalogService[]` (required) — хабы из `getServiceHubs()` с полями `no`, `title`, `description`, `icon`, `tags`, `link`, `delay?`, `url`, `cluster`.
- **Пример**:
```astro
---
import ServicesCatalog from "../components/services/ServicesCatalog.astro";
const services = (await getServiceHubs()).map((service) => ({ ...service, link: service.url }));
---
<ServicesCatalog services={services} />
```

### services/ServiceShowDetail.astro
- **Путь**: `src/components/services/ServiceShowDetail.astro`
- **Статус**: не используется
- **Комментарий**: импортов в `src/` нет. Содержимое — заготовка с английскими заглушками («Explore Our Services», «Website Design & Development») и ссылками `href="#"`.
- **Назначение**: Шаблон страницы детального описания услуги: сайдбар со списком услуг, CTA, FAQ и блок призыва. Содержимое — заготовка.
- **Props**: нет.
- **Вывод**: не подключать без переработки. Либо удалить файл, либо заменить содержимое на реальные данные через пропсы.

- **Пример**:

```astro
---
import ServiceShowDetail from "../components/services/ServiceShowDetail.astro";
---
<ServiceShowDetail />
```

### services/cluster/ClusterSpokes.astro
- **Путь**: `src/components/services/cluster/ClusterSpokes.astro`
- **Статус**: активен (`src/layouts/ServiceLayout.astro`, `src/layouts/LandingClusterLayout.astro`)
- **Назначение**: список дочерних страниц кластера (spokes); на странице спицы — блок «Другие направления» со ссылкой на хаб.
- **Props**: `spokes: Spoke[]` (required), `title?`, `description?`, `hubLink?: { title, description?, url }` — карточка-ссылка на хаб в конце списка.
- **Пример**:
```astro
---
import ClusterSpokes from "../components/services/cluster/ClusterSpokes.astro";
---
<ClusterSpokes spokes={spokes} title="Смежные услуги" />
<ClusterSpokes spokes={siblingSpokes} title="Другие направления" hubLink={{ title: "Консультации", url: "/consultation" }} />
```

### services/cluster/SpokeCard.astro
- **Путь**: `src/components/services/cluster/SpokeCard.astro`
- **Статус**: активен (`src/components/services/cluster/ClusterSpokes.astro`)
- **Назначение**: карточка дочерней страницы кластера.
- **Props**: `title` (required), `description` (required), `icon?`, `link` (required), `delay?`.
- **Пример**:
```astro
---
import SpokeCard from "../components/services/cluster/SpokeCard.astro";
---
<SpokeCard title="Чат-боты" description="Для поддержки." link="/services/chatbots" />
```

---

## Сегменты аудиторий — `segments/`

### segments/AudienceShowcase.astro
- **Путь**: `src/components/segments/AudienceShowcase.astro`
- **Статус**: активен (`src/pages/index.astro`)
- **Назначение**: второй экран главной: крупная карточка техподдержки, четыре карточки сфер, полоса пилота, три SEO-текста, ссылки на услуги и свёрнутый список всех направлений. Только HTML и CSS, без скрипта и анимаций. Заменил `segments/AudienceDirections.astro`.
- **Props**: поля `AudienceShowcaseContent` из `src/lib/audience-showcase.ts` (`eyebrow`, `title`, `titleAccent`, `description`, `featured`, `cards`, `pilot`, `articles`, `services`, `directions`); `id?: string`, по умолчанию `"directions"`.
- **Пример**:

```astro
<AudienceShowcase {...AUDIENCE_SHOWCASE} />
```

---

## Партнёрский блок — `partner/`

### partner/PartnerCardsBlock.astro
- **Путь**: `src/components/partner/PartnerCardsBlock.astro`
- **Статус**: активен. Монтируется в `src/pages/index.astro` (слот `after-hero`, внутри `<Hero>`), `src/pages/pricing.astro` (между `<About />` и `<DevPricing />`) и `src/layouts/LandingClusterLayout.astro` — только при `partnerBlock: true` во frontmatter лендинга (сейчас у `src/content/landings/ai-agents/index.md`). Показ управляется переменной `PARTNER_BLOCK_ENABLED`: блок выключен только при значениях `false`, `0` или `off` (без учёта регистра); если переменной нет или она пустая, блок включён. Флаг читается на сервере при рендере, при `false` разметка в HTML отсутствует.
- **Назначение**: компактный партнёрский блок карт wanttopay для оплаты нейросетей на серой подложке `bg-section` с шапкой как у `ExpertiseVideos` (метка, заголовок слева, логотип и пояснение справа): в панели слева промокод с копированием и кнопка в Telegram, справа четыре строки карт (строка целиком ведёт в бота), ниже свёрнутый раздел с SEO-текстом, описаниями карт и ссылкой на сайт сервиса.
- **Обёртка и стили**: `shared/Section.astro`; стили глобальные с префиксом `.partner-cards`, потому что корень секции рендерит `Section`.
- **Props**: `id?`, `subTitle?`, `title?`, `description?`, `cards?: readonly PartnerCard[]`, `seoTitle?`, `seoParagraphs?`, `ctaLabel?`; значения по умолчанию из `src/lib/partner-block.ts`.
- **Карточка `PartnerCard`**: `id`, `name`, `price`, `priceNote`, `summary` (строка в списке), `description` (в свёрнутом разделе), `badge?`, `image?`.
- **Пример**:

```astro
---
import PartnerCardsBlock from "../components/partner/PartnerCardsBlock.astro";
---
<PartnerCardsBlock id="partner-pricing" />
```

---

## Тарифы — `pricing/`, `consultation/`, `hire/`, `training/`

`pricing/DevPricing.astro` принимает пропсы (описаны ниже). Остальные блоки раздела — `consultation/ConsultationPricing.astro`, `hire/HirePricing.astro`, `training/TrainingPricing.astro` — пропсов не принимают; цены и сроки берутся из `src/lib/pricing.ts`.

### pricing/DevPricing.astro
- **Путь**: `src/components/pricing/DevPricing.astro`
- **Статус**: активен (`src/pages/pricing.astro`)
- **Назначение**: Блок прайса на разработку и внедрение ИИ. Основные карточки — `items` (по умолчанию `getPackages()` из `lib/pricing`), карточка поддержки — `retainer` (по умолчанию `RETAINER`; `null` — не выводить). Внизу — блок калькулятора (`/calculator` по умолчанию) и список преимуществ `benefits`.
- **Props**:

| Пропс | Тип | По умолчанию |
|---|---|---|
| id | string | `"pricing-dev"` |
| subTitle | string | `"Тарифы и цены"` |
| title | string | `"Сколько стоит разработка и внедрение ИИ"` |
| description | string | «Аудит процесса — от 2 500 ₽ за 1–3 дня, пилот ИИ-агента — от 5 000 ₽ за 2–3 недели. Внедрение в рабочие процессы считаем индивидуально: обычно 4–8 недель.» |
| items | PricingPackage[] | `getPackages()` |
| retainer | PricingPackage \| null | `RETAINER` |
| featuresTitle | string | `"Что входит:"` |
| featuresNote | string | не задан |
| benefits | `{ icon, text }[]` | три пункта-преимущества |
| contactHref | string | `"/contact"` |
| ctaLabel | string | не задан (берётся `ctaLabel` из данных карточки) |
| calculatorNote | string | текст про выбор услуг |
| calculatorHref | string | `"/calculator"` |
| calculatorLabel | string | `"Рассчитать стоимость"` |
| showCalculator | boolean | `true` |
| secondaryHref | string | не задан |
| secondaryText | string | не задан |

- **Пример**:
```astro
---
import DevPricing from "../components/pricing/DevPricing.astro";
---
<DevPricing />
<DevPricing showCalculator={false} retainer={null} />
```

### consultation/ConsultationPricing.astro
- **Путь**: `src/components/consultation/ConsultationPricing.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`)
- **Назначение**: Блок тарифов на консультации по ИИ: почасовая работа и другие форматы с ценами из `lib/pricing`.
- **Props**: нет.
- **Пример**:
```astro
---
import ConsultationPricing from "../components/consultation/ConsultationPricing.astro";
---
<ConsultationPricing />
```

### consultation/ConsultationFaqs.astro
- **Путь**: `src/components/consultation/ConsultationFaqs.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`)
- **Назначение**: Аккордеон вопросов перед консультацией с контактной кнопкой.
- **Props**: нет. Текст захардкожен в файле.
- **Пример**:
```astro
---
import ConsultationFaqs from "../components/consultation/ConsultationFaqs.astro";
---
<ConsultationFaqs />
```

### hire/HirePricing.astro
- **Путь**: `src/components/hire/HirePricing.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`)
- **Назначение**: Блок стоимости и состава работ для страницы найма разработчиков ИИ.
- **Props**: нет.
- **Пример**:
```astro
---
import HirePricing from "../components/hire/HirePricing.astro";
---
<HirePricing />
```

### hire/HireFaqs.astro
- **Путь**: `src/components/hire/HireFaqs.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`)
- **Назначение**: Аккордеон частых вопросов для страницы найма: стек, интеграция в команду, оценка качества.
- **Props**: нет. Текст захардкожен в файле.
- **Пример**:
```astro
---
import HireFaqs from "../components/hire/HireFaqs.astro";
---
<HireFaqs />
```

### training/TrainingPricing.astro
- **Путь**: `src/components/training/TrainingPricing.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`)
- **Назначение**: Блок форматов обучения ИИ (консультация, интенсив, обучение на проекте) с ценами из `lib/pricing`.
- **Props**: нет.
- **Пример**:
```astro
---
import TrainingPricing from "../components/training/TrainingPricing.astro";
---
<TrainingPricing />
```

### Данные: `src/lib/pricing.ts`
- **Путь**: `src/lib/pricing.ts`
- **Назначение**: единственный источник цен, сроков и текстов карточек тарифов. Цены, сроки и тексты меняются только в этом файле; компоненты их не хардкодят.
- **Типы**:
  - `PriceUnit` = `"project" | "month"`.
  - `PricingFeature` — `title`, `description`.
  - `PricingPackage` — `id`, `name`, `priceFrom: number | null` (`null` — цена индивидуальная), `unit: PriceUnit`, `term`, `description`, `features: PricingFeature[]`, `audience`, `icon`, `highlighted?`, `ctaLabel`, `priceNote?`, `keys?`.
  - `keys` — служебное поле с ключевыми фразами карточки; в разметку не выводится. SEO-блок страницы выводится через `shared/SeoBlock.astro` (слотом; поле `keys` не используется).
- **Экспорты**:
  - `PACKAGES: PricingPackage[]` — пакеты услуг.
  - `RETAINER: PricingPackage` — карточка «Поддержка и развитие» (`id: "support"`, `unit: "month"`, `priceFrom: null`).
  - `PRICING_SERVICES: readonly PricingService[]` — список работ с `name`, `description`, `priceFrom?`; тип `PricingService` не экспортируется. Используется `src/pages/pricing.astro`.
  - `getPackages()` — возвращает `PACKAGES`.
  - `getPricingItems()` — возвращает `[...PACKAGES, RETAINER]`.
  - `formatPrice(pkg)` — строка цены: `"Индивидуально"` при `priceFrom: null`; `"от X ₽/мес"` для `unit: "month"`; иначе `"от X ₽"`.
  - `formatRubleAmount(amount)` — число в формате `ru-RU` с пробелами.
  - `STARTING_CONSULTATION_PRICE = 2500`, `STARTING_PROJECT_PRICE = 5000`, `INDIVIDUAL_PRICE_LABEL = "Индивидуально"`.
- **Нейминг карточек**: `name` карточек пишется нейтрально, без привязки к конкретному заказчику или отрасли (например, «Аудит процесса и оценка ИИ», «Пилот ИИ-агента», «Внедрение ИИ в бизнес», «Поддержка и развитие ИИ-агента»). Новые карточки называем так же.
- **Пример**:
```ts
import { getPricingItems, formatPrice } from "../lib/pricing";
const cards = getPricingItems().map((pkg) => ({ title: pkg.name, price: formatPrice(pkg) }));
```

#### Страница `/pricing` — `src/pages/pricing.astro`
- Собирает секции из `pricing/DevPricing.astro` (блок тарифов с заголовком «Сколько стоит разработка и внедрение ИИ»), таблицы `PRICING_SERVICES` из `lib/pricing` и `shared/SeoBlock.astro` (inline, текст слотом, `labelledBy="pricing-seo-title"`).
- `<Layout>` получает `title`, `description`, `keywords` и `schema` (хлебные крошки и `FAQPage` из массива `pricingFaqs`) прямо в файле. Значения совпадают с `pageSeo["/pricing"]` в `src/lib/seo.ts`; при правке меняем оба места.
- `DevPricing` получает `subTitle`, `title` и `description` явно (строки ~101–105): значения совпадают с дефолтами компонента, поэтому страница переопределяет дефолты теми же текстами. При смене текста правим в двух местах — в `pricing.astro` и в дефолтах `DevPricing.astro`; данные карточек — в `src/lib/pricing.ts`.

---

## Общие компоненты — `shared/`

Стилевой файл `shared/VoiceInput.css` — не компонент; он подключается как стили для `shared/VoiceInput.tsx` и в карту не входит.

### shared/Breadcrumbs.astro
- **Путь**: `src/components/shared/Breadcrumbs.astro`
- **Статус**: активен
- **Назначение**: Хлебные крошки страницы; при `withSchema` добавляет JSON-LD `BreadcrumbList`.
- **Props**: `title?`, `breadcrumbItems?`, `withSchema?: boolean`.
- **Пример**:
```astro
---
import Breadcrumbs from "../components/shared/Breadcrumbs.astro";
---
<Breadcrumbs title="Услуги" withSchema />
```

- **Компактный вариант**: `compact` убирает большую фоновую шапку и анимацию заголовка; используется на странице кейса с разбором.

### shared/CityBlock.astro
- **Путь**: `src/components/shared/CityBlock.astro`
- **Статус**: активен (`src/components/shared/Footer.astro`, то есть на всех страницах с подвалом)
- **Назначение**: блок городов перед подвалом: плитки всех городов из CMS со ссылками на городские главные, текущий город выделен. Если список городов недоступен, блок не выводится.
- **Props**: `id?` (по умолчанию `"cities"`, на него ведёт «Все города» из шапки), `subTitle?`, `title?`, `description?`, `currentLabel?`.
- **Пример**:

```astro
<CityBlock />
```

### shared/CitySelector.astro
- **Путь**: `src/components/shared/CitySelector.astro`
- **Статус**: активен (`src/components/shared/Header.astro`)
- **Назначение**: выбор города в шапке: значок, название и панель со всеми городами в колонки. Выводится только там, где определён регион (главная и городские главные).
- **Props**: `heading?`, `allLabel?`, `allHref?` (по умолчанию `"#cities"`).
- **Пример**:

```astro
<CitySelector />
```

### shared/CookieNotice.astro
- **Путь**: `src/components/shared/CookieNotice.astro`
- **Статус**: активен (`src/layouts/Layout.astro`)
- **Назначение**: Плашка уведомления об использовании cookie с кнопкой «Понятно» и ссылками на юридические документы. Согласие хранится в `localStorage` под ключом `w1do-cookie-notice-accepted` (`'true'`). При уже данном согласии плашка не показывается. Повторно инициализируется на `astro:after-swap`.
- **Props**: нет.
- **Пример**:
```astro
---
import CookieNotice from "../components/shared/CookieNotice.astro";
---
<CookieNotice />
```

### shared/Footer.astro
- **Путь**: `src/components/shared/Footer.astro`
- **Статус**: активен
- **Назначение**: Подвал сайта: навигация, список услуг, юридические ссылки и реквизиты. Раздел `/vibe-coding` в подвале подписан «Вайб-кодинг».
- **Props**: `description?: string`.
- **Пример**:
```astro
---
import Footer from "../components/shared/Footer.astro";
---
<Footer description="ИИ-агенты и автоматизация." />
```

### shared/Header.astro
- **Путь**: `src/components/shared/Header.astro`
- **Статус**: активен; новая навигация — по умолчанию, `menuVariant="legacy"` — аварийный откат на прежнюю шапку
- **Назначение**: Шапка сайта: навигация, CTA в Telegram-бота (`shared/TelegramBotCta.astro`, вариант `compact`), выбор города (`CitySelector`) и мобильное меню. По умолчанию рендерится новая навигация с панелью «Услуги».
  - **Новое меню (по умолчанию)**: `ul.nav-proto-menu` с шестью пунктами из `src/lib/navigation/menu.ts` — «Услуги» (панель `shared/MegaMenuCards.astro`, вариант A), «ИИ-агенты» (`/ai-agents`, небольшой dropdown), «Курсы», «Кейсы», «Блог», «Агентство» (`/about`, dropdown на 6 ссылок). Пункта «Главная» нет — логотип ведёт на `/`; «Консультации» и «Вайб-кодинг» живут внутри панели «Услуги». Вместо кнопки «Связаться» выводится `TelegramBotCta` с подписью «ИИ-ассистент», `ariaLabel` «Открыть ИИ-ассистента в Telegram» и целью `cta_click_header_telegram`; `CitySelector` и логотип не меняются.
  - **Вид и состояния**: шапка без подложки, `position: fixed`; после прокрутки получает класс `is-scrolled` и непрозрачную полосу с нижней линией. Стили — `src/styles/header.css` под `.header-quiet`; при включённой гирлянде отступ сверху 50px. Текущий раздел помечается классом `is-current` (`src/lib/navigation/active.ts`), текущая ссылка — `aria-current="page"`.
  - **CTA на всех брейкпоинтах**: `.header-btn` вынесен из `.main-menu`, поэтому кнопка видна и при скрытом мобильном меню; на 576px и шире выводится подпись, на 575px и уже — только иконка 44×44 с доступным именем из `ariaLabel`. На 480px и уже логотип уменьшен до 156px и уменьшены отступы, чтобы ряд с `CitySelector`, CTA и бургером помещался на 360px.
  - **Выпадающие списки** «ИИ-агенты» и «Агентство»: разметка `li[data-nav-dropdown]` → триггер `a[data-nav-dropdown-trigger]` с `aria-haspopup`, `aria-expanded`, `aria-controls` и `ul.nav-proto-dropdown[data-nav-dropdown-panel]`. Поведение (скрипт компонента): hover с задержкой 150мс на открытие и закрытие, клик/Enter — переключение, `ArrowDown` — открыть и перейти к первой ссылке, Escape — закрыть и вернуть фокус на триггер, клик вне — закрыть. Состояние открытия — класс `is-open`; правила `custom.css` для hover перекрыты scoped-стилями, поэтому список не открывается «сам по себе».
  - **Мобильное меню (<992px)**: бургер `button[data-nav-burger]` (44×44, `aria-expanded`, `aria-controls="mobile-nav"`) открывает шторку `div.nav-proto-drawer` со `shared/NavAccordion.astro` (аккордеон: 6 пунктов → 6 направлений «Услуг» → все услуги направления → «Все услуги»; «Агентство» раскрывается в 6 ссылок). При открытом меню на `body` висит класс `nav-proto-locked` (блокировка скролла), Escape и кнопка «×» закрывают меню с возвратом фокуса на бургер, клик по ссылке — тоже закрывает. Шторка вынесена за `.header-sticky`, потому что `backdrop-filter` создаёт containing block для `position: fixed`.
  - **Slicknav удалён**: инициализация `#menu` из `public/js/function.js` убрана, `jquery.slicknav.js` и `slicknav.min.css` больше не подключаются в `src/layouts/Layout.astro`; нигде больше плагин не использовался.
  - **Откат `menuVariant="legacy"`**: рендерит прежние 10 пунктов (`ul#menu`: «Главная», «Услуги», «Консультации», «Вайб-кодинг», «Курсы», «ИИ-агенты», «Агентство», «Кейсы», «Блог», «Контакты») и три mega menu на `shared/MegaMenu.astro`. Старый код сохранён без изменений; данные для него (`getServiceHubs()`, `getCollection('landingCluster' | 'landingSpoke')`) собираются только в этом режиме. Мобильного меню в legacy нет: slicknav удалён вместе с отключением плагина.
  - **Адаптив**: пункты «Кейсы»/«Блог» скрываются только в legacy (`#menu > .nav-cases`, `#menu > .nav-blog`); новое меню из шести пунктов влезает на 992–1200px и не скрывается. Sticky-поведение (`header.main-header`, `.header-sticky`) не менялось.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| menuVariant | `"default" \| "legacy" \| "a" \| "b"` | нет | `"default"` |

  `"default"` — новая навигация с панелью A; `"legacy"` — прежняя шапка; `"a"`/`"b"` — вариант панели «Услуги» для страниц `src/pages/prototype/`.
- **Пример**:
```astro
---
import Header from "../components/shared/Header.astro";
---
<Header />                    <!-- новая навигация, панель A -->
<Header menuVariant="legacy" /><!-- аварийный откат -->
```

### shared/MegaMenu.astro
- **Путь**: `src/components/shared/MegaMenu.astro`
- **Статус**: активен (`src/components/shared/Header.astro` — «Услуги», «Консультации», «Вайб-кодинг»)
- **Назначение**: Мегаменю шапки: сетка ссылок с заголовком и коротким описанием и превью активного пункта. Разметка и классы совпадают с текущими `.mega-menu*` из `src/styles/custom.css`, поэтому стили работают без переписывания; `--mega-menu-columns` задаётся inline на `ul`. Описание в ссылке сокращается до 50 символов по границе слова, полное описание выводится в превью. Активацию превью при hover/focus выполняет скрипт из `shared/Header.astro` (по `is-preview-active` и `has-preview-control`).
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| items | `{ title: string; description?: string; link: string; icon?: string; image?: string }[]` | да | — |
| columns | number | нет | 3 |
| menuClass | string | нет | — |
| preview | boolean | нет | true |
| previewDefault | number | нет | 0 |

- **Пример**:
```astro
---
import MegaMenu from "../components/shared/MegaMenu.astro";
---
<ul class="navbar-nav">
  <li class="nav-item submenu has-mega-menu">
    <a class="nav-link" href="/consultation">Консультации</a>
    <MegaMenu
      items={[
        { title: "Консультации", link: "/consultation", description: "Разбираем задачу и данные." },
        { title: "Онлайн-консультация", link: "/consultation/online-ai-consultation" },
      ]}
      columns={3}
      menuClass="mega-menu--consultations"
    />
  </li>
</ul>
```

### shared/MegaMenuCards.astro
- **Путь**: `src/components/shared/MegaMenuCards.astro`
- **Статус**: активен — шапка по умолчанию (`shared/Header.astro`, вариант A) и страницы `src/pages/prototype/` (варианты A и B).
- **Назначение**: панель «Услуги» новой навигации: карточки направлений и блок «Популярное». Данные и ссылки берутся из `src/lib/navigation/menu.ts`. Карточка: линейная иконка направления — inline-SVG из `src/lib/navigation/menu.ts` (`stroke-width="1.6"`, цвет `--accent-color`, без плитки и растровых файлов), заголовок, описание 11px в две строки без обрезки (90–95 знаков, ширина на всю карточку) и «Узнать больше» со стрелкой-маской `arrow-right.svg`, как в карусели на главной. Вариант `a` — панель 1240px, три колонки карточек и колонка «Популярное» 220px справа; вариант `b` — панель 980px, две колонки, «Популярное» горизонтальной полосой под карточками, карточки без фона. Внизу панели одна ссылка «Все услуги →». Поведение: открытие по hover с задержкой 150мс и по клику/Enter на пункте, закрытие по Escape (фокус возвращается на пункт), клику вне панели и уходу курсора с задержкой 150мс; у пункта `aria-haspopup`, `aria-expanded`, `aria-controls`, закрытая панель получает `inert`.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| variant | `"a" \| "b"` | да | — |
| panel | `NavPanel` | нет | `SERVICES_PANEL` |
| open | boolean | нет | false |
| id | string | нет | `services-panel-${variant}` |

- **Пример**:
```astro
---
import MegaMenuCards from "../components/shared/MegaMenuCards.astro";
---
<MegaMenuCards variant="a" id="services-panel" />
```

### shared/NavAccordion.astro
- **Путь**: `src/components/shared/NavAccordion.astro`
- **Статус**: активен — мобильное меню шапки (`shared/Header.astro`, шторка под бургером) и страницы `src/pages/prototype/`.
- **Назначение**: мобильный аккордеон новой навигации. Верхний уровень — пункты `TOP_LEVEL_NAV`, у «Услуг» раскрываются направления, внутри направления — все его услуги и ссылка «Все услуги». Раскрытие на `<button>` с `aria-expanded` и `aria-controls`, тап-зона пунктов и услуг 44–48px, ссылки доступны с клавиатуры. Данные — из `src/lib/navigation/menu.ts`; иконки направлений — inline-SVG оттуда же. Закрытие шторки (клик по ссылке, Escape, блокировка скролла) — на стороне `shared/Header.astro`.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| idPrefix | string | нет | `nav-acc` |

- **Пример**:
```astro
---
import NavAccordion from "../components/shared/NavAccordion.astro";
---
<NavAccordion idPrefix="proto-mobile" />
```

### shared/JsonLd.astro
- **Путь**: `src/components/shared/JsonLd.astro`
- **Статус**: активен (`src/components/ExpertiseVideos.astro`, `src/components/shared/Breadcrumbs.astro`)
- **Назначение**: Вывод структурированных данных Schema.org в виде `<script type="application/ld+json">`.
- **Props**: `schema` (required, `Record<string, any> | Array<Record<string, any>>`) — объект JSON-LD или массив объектов. Каждый объект перед выводом проходит `brandStructuredData` из `src/lib/brand.ts`: текстовые поля очищаются от старых брендовых подстановок (W1DO → AiCRAFT, устаревший плейсхолдер → «разработчик ИИ»), ключи-адреса (`@context`, `@id`, `url`, `sameAs`, `email`, `image`, `logo`, `contentUrl`) и значения-ссылки не меняются. Выводится как `<script type="application/ld+json">`.
- **Пример**:
```astro
---
import JsonLd from "../components/shared/JsonLd.astro";
---
<JsonLd schema={{ "@context": "https://schema.org", "@type": "Organization", name: "AiCRAFT" }} />
```

### shared/SeoBlock.astro
- **Путь**: `src/components/shared/SeoBlock.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`, статические страницы `src/pages/*.astro`, `src/pages/blog/index.astro`)
- **Назначение**: Единый SEO-блок внизу страницы: чёрная секция на общей сетке, текст приходит слотом без изменений и выводится через `shared/ProseText.astro`. Ширину карточки и отступы задают `SeoBlock` и `src/styles/sections.css`; сетка ключевых фраз не выводится.
- **Размещение**: на статических страницах блок вставляется inline в разметку (например, `src/pages/pricing.astro`, `src/pages/about.astro`). На хабах текст приходит из markdown-тела `src/content/landings/<hub>/index.md`, блок выводит `LandingClusterLayout.astro`: `seoBlock: { titleId: "…-seo-title", keys: ["фраза", …] }` во frontmatter. Поле `keys` в блоке не выводится; фразы из него должны оставаться в тексте блока.
- **Ключи**: фразы берутся из research-panel (проект W1DO), метки пишутся строчными буквами; в тексте блока — по стилю сайта («ИИ-агенты», «чат-бот»).
- **Props**: `id?: string`, `labelledBy?: string` (id заголовка внутри слота для `aria-labelledby`), `class?: string`. Если слот пуст, блок не выводится.
- **Пример**:
```astro
---
import SeoBlock from "../components/shared/SeoBlock.astro";
---
<SeoBlock id="seo-block" labelledBy="seo-title">
  <h2 id="seo-title">Заголовок</h2>
  <p>Текст с <mark>ключевым термином</mark>.</p>
</SeoBlock>
```

### shared/ProseText.astro
- **Путь**: `src/components/shared/ProseText.astro`
- **Статус**: активен (внутри `shared/SeoBlock.astro`; единая точка типографики длинного текста)
- **Назначение**: Типографика длинного текста: стили `.prose` для `p`, `h2`, `h3`, `ul`/`ol`, `blockquote`, `strong`, `em`, `mark`, `a`, `hr`. Ширину и отступы задаёт родитель; компонент только управляет потоком текста. Разметка приходит слотом как есть.
- **Props**: `class?: string`, `id?: string`.
- **Пример**:
```astro
---
import ProseText from "../components/shared/ProseText.astro";
---
<ProseText>
  <h2>Заголовок</h2>
  <p>Текст с <mark>термином</mark> и <strong>технологией</strong>.</p>
  <ul><li>Пункт</li></ul>
</ProseText>
```

### shared/Section.astro
- **Путь**: `src/components/shared/Section.astro`
- **Статус**: активен
- **Назначение**: Обёртка секции на общей сетке страницы. Выводит `section-shell` с `.container` внутри; ширину и центрирование задаёт `src/styles/sections.css`, вертикальные отступы не добавляет.
- **Props**: `as?: "section" | "div" | "main" | "article"` (по умолчанию `"section"`), `mode?: "full" | "center"` (по умолчанию `"full"`; `center` не используется), `class?: string`, `id?: string`, `labelledBy?: string` (→ `aria-labelledby`), `ariaLabel?: string` (→ `aria-label`).
- **Пример**:
```astro
---
import Section from "../components/shared/Section.astro";
---
<Section as="section" labelledBy="services-title" class="py-5">
  <h2 id="services-title">Услуги</h2>
</Section>
```

### shared/Spacer.astro
- **Путь**: `src/components/shared/Spacer.astro`
- **Статус**: активен (`src/layouts/LandingClusterLayout.astro`, `src/pages/services.astro`, `src/pages/pricing.astro`, `src/components/Works.astro`)
- **Назначение**: Пустой блок фиксированной высоты для вертикального отступа между секциями.
- **Props**: `height?: string`, `className?: string`.
- **Пример**:
```astro
---
import Spacer from "../components/shared/Spacer.astro";
---
<Spacer height="40px" />
```

### promo/Promo.astro
- **Путь**: `src/components/promo/Promo.astro`
- **Статус**: активен (`src/layouts/Layout.astro`)
- **Назначение**: акция со скидкой: выводит полосу и окно, пока `isPromoActive` возвращает `true`. Настройки (скидка, срок `endsAt`, тексты, задержка, тихие страницы) лежат в `src/lib/promo.ts`.
- **Props**: `offer?: PromoOffer`.
- **Пример**: `<Promo />`

### promo/PromoBar.astro
- **Путь**: `src/components/promo/PromoBar.astro`
- **Статус**: активен (`src/components/promo/Promo.astro`)
- **Назначение**: фиксированная полоса над шапкой, высота в `--promo-height`; крестик закрывает её и запоминает это в `localStorage`.
- **Props**: `text`, `shortText`, `ctaLabel`, `closeLabel?`, `storageKey?`.
- **Пример**: `<PromoBar text="Скидка" shortText="Скидка" ctaLabel="Получить" />`

### promo/PromoModal.astro
- **Путь**: `src/components/promo/PromoModal.astro`
- **Статус**: активен (`src/components/promo/Promo.astro`)
- **Назначение**: окно с формой `hero/HeroLeadForm` (`source="promo"`): открывается через `delaySeconds` или при уходе курсора, один раз на посетителя, не открывается поверх ввода; на телефоне панель снизу. Открывается также кнопками `[data-promo-open]` и событием `promo:open` (его шлёт новогодний робот).
- **Props**: `discount`, `label`, `title`, `description`, `scope`, `submitLabel`, `declineLabel`, `leadNote`, `delaySeconds`, `autoOpen?`, `storageKey?`.
- **Пример**: `<PromoModal {...PROMO_OFFER} />`

### cases/CaseCards.astro
- **Путь**: `src/components/cases/CaseCards.astro`
- **Статус**: активен (`src/pages/index.astro`, сразу под hero)
- **Назначение**: карточки кейсов со ссылками на `/case/...` и фильтрами по темам. Данные в `src/lib/case-cards.ts`. Картинка карточки плавно переходит в обложку кейса (`src/styles/case-transition.css`, View Transitions; без поддержки браузера обычный переход).
- **Props**: `id?` (по умолчанию `"cases"`), `subTitle?`, `title?`, `description?`, `cases?: CaseCard[]`, `openLabel?`.
- **Пример**: `<CaseCards />`

### cases/BeforeAfter.astro
- **Путь**: `src/components/cases/BeforeAfter.astro`
- **Статус**: активен (`cases/CaseCards.astro`, `cases/CaseStory.astro`) для кейсов из `src/lib/case-comparisons.ts`, сейчас это автосервис
- **Назначение**: шторка «Было / Теперь»: при появлении проигрывает хаос и порядок, дальше черта тянется мышью, пальцем и клавиатурой; на телефоне переключатель. Тексты в HTML, анимации на CSS (`src/styles/before-after.css`), при `prefers-reduced-motion` всё видно сразу.
- **Props**: `comparison: CaseComparison`, `transitionName?`, `label?`.
- **Пример**: `<BeforeAfter comparison={CASE_COMPARISONS["autoservice-automation"]} />`

### cases/CaseStory.astro
- **Путь**: `src/components/cases/CaseStory.astro`
- **Статус**: активен (`src/layouts/ProjectLayout.astro`, когда страница кейса передаёт `story`)
- **Назначение**: пошаговый разбор кейса: обложка, шаги «Что было / Что сделали / Что получилось» со схемами, заявка и ссылка на следующий кейс. Весь текст в HTML. Собирается для любого кейса из CMS функцией `buildCaseStory` (`src/lib/case-story.ts`): задачи, шаги подхода и итог; фразы от первого лица отбрасываются. Тип схемы определяется по названию шага, уточнить подписи можно в `src/lib/case-scenes.ts`.
- **Props**: `story: CaseStoryData`, `schemeLabel?`, `ctaTitle?`, `ctaLabel?`, `backLabel?`, `backHref?`, `next?`.
- **Пример**: `<CaseStory story={story} next={nextCase} />`

### cases/StoryScene.astro
- **Путь**: `src/components/cases/StoryScene.astro`
- **Статус**: активен (`src/components/cases/CaseStory.astro`)
- **Назначение**: декоративная схема шага (`aria-hidden`): `problem`, `call`, `calendar`, `documents`, `routing`, `chart`, `review`, `flow`, `result`.
- **Props**: `scene`, `items: string[]`, `lines?: string[]`.
- **Пример**: `<StoryScene scene="calendar" items={["Пн", "Вт", "Ср", "Чт", "Пт"]} />`

### shared/TelegramBotCta.astro
- **Путь**: `src/components/shared/TelegramBotCta.astro`
- **Статус**: активен (`src/components/HeroAgentDemo.astro`, `src/components/shared/Header.astro`, `src/components/Hero.astro`)
- **Назначение**: CTA в Telegram-бота @w1do_digital_bot: акцентная кнопка с иконкой из `/images/media/icon-telegram-chat.svg`, подписью-пояснением и анимацией свечения и шиммера на `transform`/`opacity`. Ссылка открывается в новой вкладке с `rel="noopener noreferrer"`. Клик по `[data-tg-cta]` отправляет цель Метрики через `ym(counterId, 'reachGoal', goal)`, номер берётся из `PUBLIC_YM_COUNTER_ID`; без Метрики переход не прерывается. Классы `.tg-cta*` не совпадают с `a.btn-default` и `a[data-open-chat]`, поэтому `ChatPopup` ссылку не перехватывает. При `prefers-reduced-motion: reduce` анимации и переходы отключены. `variant="hero"` — блок с подписью для первого экрана, `variant="compact"` — кнопка для шапки и других компактных мест; на экранах до 575px подпись компактной кнопки скрыта визуально, остаётся иконка 44×44. `variant="link"` — тихая текстовая ссылка без иконки с той же целью аналитики.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| label | `string` | да | — |
| note | `string` | нет | — |
| href | `string` | нет | `TELEGRAM_BOT_URL` из `src/lib/telegram-bot.ts` |
| goal | `string` | нет | — |
| variant | `"hero" \| "compact"` | нет | `"hero"` |
| class | `string` | нет | — |
| ariaLabel | `string` | нет | — |

  `TELEGRAM_BOT_URL` — `PUBLIC_TELEGRAM_BOT_URL` из окружения или `https://t.me/w1do_digital_bot`.
- **Пример**:
```astro
---
import TelegramBotCta from "../components/shared/TelegramBotCta.astro";
---
<TelegramBotCta
    label="Начать консультацию в Telegram"
    note="Предварительная консультация и первичная заявка — в переписке с ИИ-ассистентом."
    goal="cta_click_hero_telegram"
/>
<TelegramBotCta variant="compact" label="ИИ-ассистент" goal="cta_click_header_telegram" />
```

### shared/VoiceInput.tsx
- **Путь**: `src/components/shared/VoiceInput.tsx`
- **Статус**: активен (`contact/ContactForm.tsx`)
- **Назначение**: голосовой ввод в поле формы.
- **Props**: `targetRef` (required), `onValueChange?`, `onBusyChange?`, `disabled?: boolean`.
- **Пример**:

Внутренний компонент `ContactForm.tsx`; отдельно не подключается. Вызов:

```tsx
<VoiceInput
    targetRef={messageRef}
    onValueChange={(value, formatted) => { /* ... */ }}
    onBusyChange={setBusy}
/>
```

### shared/WinterTheme.astro
- **Путь**: `src/components/shared/WinterTheme.astro`
- **Статус**: активен (`src/layouts/Layout.astro` — импорт и тег перед `</body>`; удаление строки возвращает прежний вид сайта)
- **Назначение**: зимнее оформление сайта: гирлянда сверху, снег на canvas, робот в шапке Деда Мороза в случайной безопасной зоне вьюпорта и модальное окно «Скидка 15% на услуги» по клику на робота. При `enabled=false` не выводится ничего; при `prefers-reduced-motion` снег и мерцание отключены, робот статичен; факт закрытия робота запоминается в `localStorage` по `storageKey` и при следующей загрузке робот и модальное окно не выводятся.
- **Поведение**: гирлянда — фиксированная полоса сверху (64 px, `pointer-events: none`) с лампочками ёлочных цветов (`#ff5d5d`, `#ffd166`, `#4ecdc4`, `#7c9cff`, `#ff8bd1`, `#7ee081`), полотно и лампочки строит скрипт по ширине окна, мерцание — CSS-анимация; снег — canvas (~60 частиц на десктопе, на ширине до 768 px — `round(snowDensity × 0.42)`, то есть ~25 при 60) с паузой по `visibilitychange` при скрытой вкладке и без вклада в CLS; робот — авторский inline-SVG (парение, моргание, махание, антенна) как `<button>` с `aria-label`, позиция выбирается случайно из безопасных зон с учётом шапки, гирлянды и плавающего чата; модальное окно — нативный `<dialog>` с `showModal()` (модальная семантика, фокус-трап по Tab, закрытие по Esc, крестику и клику по фону, возврат фокуса на робота), блокировка скролла классом `winter-theme-modal-open` на `body` только пока окно открыто, CTA-ссылка на форму заявки.
- **Бюджеты**: JS ≤ ~6 КБ min, CSS ≤ ~8 КБ, без новых зависимостей, CLS ≈ 0, Lighthouse accessibility ≥ 0.95, performance ≥ 0.9 не падает.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| enabled | boolean | нет | `true` |
| discount | number | нет | `15` |
| title | string | нет | `` `Скидка ${discount}% на услуги` `` |
| text | string | нет | «С Новым годом! Команда AiCRAFT дарит скидку на услуги — оставьте заявку, и мы применим её к вашему проекту.» |
| ctaLabel | string | нет | `"Получить скидку"` |
| ctaHref | string | нет | `"/contact"` (маршрут заявки) |
| snowDensity | number | нет | `60` |
| garland | boolean | нет | `true` |
| snow | boolean | нет | `true` |
| robot | boolean | нет | `true` |
| storageKey | string | нет | `"winter-theme-robot-seen"` |
| robotLabel | string | нет | `` `Получить скидку ${discount}% на услуги` `` (`aria-label` кнопки робота) |
| closeLabel | string | нет | `"Закрыть окно"` (`aria-label` крестика) |

- **Пример**:
```astro
---
import WinterTheme from "../components/shared/WinterTheme.astro";
---
<WinterTheme />
```

### shared/YandexMetrika.astro
- **Путь**: `src/components/shared/YandexMetrika.astro`
- **Статус**: активен (`src/layouts/Layout.astro`)
- **Назначение**: Счётчик Яндекс.Метрики. Номер берётся из пропса `counterId` или `PUBLIC_YM_COUNTER_ID`; при пустом значении компонент ничего не выводит. Счётчик инициализируется всегда после `window.load` (async, без блокировки рендера), независимо от согласия на cookie. `noscript`-пиксель не выводится. Для headless-браузеров (UA содержит `HeadlessChrome` или `PhantomJS`) счётчик не инициализируется. При инициализации отправляет параметр визита `ai_source` (по `utm_source` и `document.referrer`, хранится в `sessionStorage` `w1do:ai_source` с TTL 30 минут); цели `click_phone`, `click_email`, `click_telegram` отправляются делегированным кликом по ссылкам, `scroll_50` — при прокрутке 50 % страницы один раз за просмотр. Опции `init`: `ssr:true`, `webvisor:true`, `clickmap:true`, `ecommerce:"dataLayer"`, `referrer`, `url`, `accurateTrackBounce:true`, `trackLinks:true`. После `init` выставляется `window.__ymReady = true`; события до инициализации счётчика не отправляются (`trackGoal` проверяет флаг). Подробнее — `docs/analytics-metrika.md`.
- **Props**:

| Пропс | Тип | Обязательный | Значение по умолчанию |
|---|---|---|---|
| counterId | string | нет | `import.meta.env.PUBLIC_YM_COUNTER_ID` |

- **Пример**:
```astro
---
import YandexMetrika from "../components/shared/YandexMetrika.astro";
---
<YandexMetrika />
```

### shared/faq/FaqItem.astro
- **Путь**: `src/components/shared/faq/FaqItem.astro`
- **Статус**: активен (`src/components/Faqs.astro`, `src/pages/knowledge/index.astro`, страницы `src/pages/courses/`)
- **Назначение**: Один пункт аккордеона FAQ (вопрос и ответ) с Bootstrap-коллапсом.
- **Props**: `id` (required), `question` (required), `answer` (required), `parentId?`, `active?`, `delay?`.
- **Пример**:
```astro
---
import FaqItem from "../components/shared/faq/FaqItem.astro";
---
<FaqItem id="faq-1" question="Сколько длится пилот?" answer="2–4 недели." />
```

### shared/faq/FaqPageContent.astro
- **Путь**: `src/components/shared/faq/FaqPageContent.astro`
- **Статус**: активен (`src/pages/knowledge/index.astro`)
- **Назначение**: Двухколоночная разметка FAQ-страницы: сайдбар с категориями и слот для секций `FaqSection`.
- **Props**: `categories` (required), `email?: string`.
- **Пример**:
```astro
---
import FaqPageContent from "../components/shared/faq/FaqPageContent.astro";
---
<FaqPageContent categories={categories} />
```

### shared/faq/FaqSection.astro
- **Путь**: `src/components/shared/faq/FaqSection.astro`
- **Статус**: активен (`src/pages/knowledge/index.astro`; в `src/pages/courses/` — FAQ хаба, кластера и курса внутри `shared/Section.astro`)
- **Назначение**: Именованная секция FAQ с заголовком и аккордеоном; внутрь передаются пункты `FaqItem`.
- **Props**: `id` (required), `title` (required).
- **Пример**:
```astro
---
import FaqSection from "../components/shared/faq/FaqSection.astro";
---
<FaqSection id="general" title="Общие вопросы" />
```

### shared/faq/FaqSidebar.astro
- **Путь**: `src/components/shared/faq/FaqSidebar.astro`
- **Статус**: активен (`src/components/shared/faq/FaqPageContent.astro`)
- **Назначение**: Боковая колонка FAQ: список категорий и CTA «Связаться с нами» с email поддержки.
- **Props**: `categories` (required), `email?: string` (по умолчанию `info@aicraft.agency`).
- **Пример**:
```astro
---
import FaqSidebar from "../components/shared/faq/FaqSidebar.astro";
---
<FaqSidebar categories={categories} />
```

---

## Новая навигация — прототип

Служебные страницы для выбора варианта панели «Услуги». В индекс не попадают: отдают `robots="noindex,nofollow"` через `Layout`, в sitemap-маршруты (`sitemap.xml.ts`, `sitemap-0.xml.ts`, `src/lib/server/full-sitemap.ts`) не входят — пути там перечислены явно.

### Данные: `src/lib/navigation/menu.ts`
- **Путь**: `src/lib/navigation/menu.ts`
- **Назначение**: единственный источник правды для новой навигации и групп каталога `/services`: типы, направления, «Популярное», верхний уровень и ссылки услуг. Компоненты и страницы берут ссылки и тексты отсюда, не хардкодят в разметке.
- **Экспорты**:
  - `NavLink` — `title`, `href`.
  - `NavDirection extends NavLink` — `id` (для `id`/`aria-controls`), `description` (карточка панели, 90–110 знаков, две строки без обрезки), `summary` (одна строка для заголовка группы каталога), `icon` (inline-SVG направления: внутренняя разметка для `<svg viewBox="0 0 24 24">`, stroke 1.6, цвет `--accent-color`), `iconCluster` (кластер услуги-владельца, служебное для сопоставления с CMS), `services: NavLink[]`.
  - `NavPanel` — `label`, `popularTitle`, `popular`, `allLabel`, `allHref`, `directions`.
  - `NavItemKind` = `"panel" | "dropdown" | "link"`; `NavTopItem extends NavLink` — `id`, `kind`, `items?`.
  - `SERVICES_PANEL: NavPanel` — 6 направлений, `href` направления — его хаб; `services` — 28 ссылок (4/5/6/5/5/3), всего 34 ссылки; 5 ссылок «Популярное»; «Все услуги» → `/services`.
  - Группировка: «ИИ-агенты и автоматизация» (`/ai-agents`), «Внедрение ИИ в бизнес» (`/vnedrenie-ii`), «Консультации и аудит» (`/consultation`, включая `/services/ai-roadmap-consulting`, `/services/ai-workshops-education`, `/services/ai-training`), «Вайб-кодинг и MVP» (`/vibe-coding`), «Веб-разработка и сайты» (`/services/web-development`), «Инфраструктура и MLOps» (`/services/infrastructure-dokploy`).
  - `TOP_LEVEL_NAV: NavTopItem[]` — «Услуги» (панель), «ИИ-агенты» (dropdown), «Курсы», «Кейсы», «Блог», «Агентство» (dropdown).
  - `ALL_SERVICE_LINKS: NavLink[]` — плоский список ссылок услуг из панели.
  - `ServiceGroup<T>` — `direction`, `items`; `OTHER_SERVICE_GROUP` — заголовок «Другое» для услуг вне маппинга.
  - `groupHubsByDirection(entries)` — раскладка хабов CMS по направлениям: сначала совпадение адреса (`href` направления или услуги), затем кластер `iconCluster`; остальное возвращается в `other`, чтобы каталог не терял услуги. Используется `services/ServicesCatalog.astro`.
  - Иконки направлений лежат здесь же (`icon`): это единственный источник графики навигации, компоненты только рендерят `<svg set:html={direction.icon}>`.
  - `resolveDirectionIcons` удалён: карточки направлений используют `icon` из этого файла, растровые иконки CMS в навигации не участвуют.
- **Правило**: состав верхнего уровня, панели и групп каталога меняется здесь, а не в разметке; новые направления добавляются вместе с `services`, чтобы мобильный аккордеон и каталог не теряли ссылки.

### Страница `/prototype/navigation` — `src/pages/prototype/navigation.astro`
- **Статус**: прототип (`noindex,nofollow`).
- **Назначение**: обзор обоих вариантов: панели A и B открыты статически (`<MegaMenuCards ... open />`), подписи с замерами (ширина, сетка, иконки, радиусы) и мобильный аккордеон в рамке 375px.
- **Связи**: ссылки на `/prototype/nav-a` и `/prototype/nav-b`.

### Страницы `/prototype/nav-a` и `/prototype/nav-b` — `src/pages/prototype/nav-{a,b}.astro`
- **Статус**: прототип (`noindex,nofollow`).
- **Назначение**: полноценная шапка сайта с активным вариантом панели — `<Header menuVariant="a" />` и `<Header menuVariant="b" />`; панель открывается наведением и кликом вживую. Ниже — мобильный аккордеон в рамке 375px и ссылка на обзор.

### Страница `/prototype/legacy` — `src/pages/prototype/legacy.astro`
- **Статус**: прототип (`noindex,nofollow`).
- **Назначение**: проверка аварийного отката — рендерит `<Header menuVariant="legacy" />` с прежними 10 пунктами и тремя mega menu. Мобильного меню в этом режиме нет: slicknav удалён.

---

## courses/ — раздел курсов по ИИ

Компоненты раздела `/courses`. Данные приходят из серверного слоя `src/lib/server/w1do/courses.ts`, на страницах передаются готовыми пропсами. Все перечисленные компоненты активны и используются страницами `src/pages/courses/`.

### courses/ClusterHero.astro
- **Путь**: `src/components/courses/ClusterHero.astro`
- **Статус**: активен — `courses/[category]/index.astro`, `courses/[category]/[course].astro`.
- **Назначение**: заголовок кластера (категории) и вводный текст.
- **Props**:
  - `description: string` — required, описание кластера.
  - `intro?: string` — опционально, вступительный абзац.
  - `meta?: string[]` — опционально, строки мета-информации (количество курсов, уровни).
- **Пример**:
  ```astro
  <ClusterHero description={category.description} intro={category.intro} meta={[coursesCountLabel(courses.length)]} />
  ```

### courses/CourseCard.astro
- **Путь**: `src/components/courses/CourseCard.astro`
- **Статус**: активен — `courses/index.astro`, `courses/[category]/index.astro`, `courses/[category]/[course].astro`.
- **Назначение**: карточка курса в сетке (номер, название, описание, ссылка).
- **Props**:
  - `title: string` — required.
  - `description: string` — required.
  - `link: string` — required, URL курса.
  - `no?: string` — опционально, номер в карточке.
  - `meta?: string[]` — опционально, строки мета-информации.
  - `delay?: string` — опционально, задержка анимации появления.
- **Пример**:
  ```astro
  <CourseCard no="01" title={course.title} description={course.summary ?? course.description} link={`/courses/${category.slug}/${course.slug}`} meta={[lessonsCountLabel(course.lessonSlugs.length)]} />
  ```

### courses/CourseSteps.astro
- **Путь**: `src/components/courses/CourseSteps.astro`
- **Статус**: активен — `courses/index.astro`, `courses/[category]/index.astro`.
- **Назначение**: блок «Как проходит обучение»: заголовок секции и ряд карточек-шагов на классах `.process-item-list` / `.process-item`. Ширину и отступы задаёт вызывающая `shared/Section.astro`, своих контейнеров компонент не создаёт.
- **Props**:
  - `title: string` — required, заголовок секции.
  - `steps: { title: string; description: string }[]` — required, шаги по порядку.
  - `subTitle?: string` — опционально, `«Как проходит обучение»`.
  - `description?: string` — опционально, абзац под заголовком.
- **Иконки**: берутся из набора `/images/icon-process-item-1..4.svg` по индексу шага (циклически), поэтому шагов может быть больше четырёх.
- **Пример**:
  ```astro
  <Section class="mb-5">
      <CourseSteps title="Как проходит обучение" steps={COURSES_HUB.steps(priceLabel)} />
  </Section>
  ```

### courses/EmptyClusterNotice.astro
- **Путь**: `src/components/courses/EmptyClusterNotice.astro`
- **Статус**: активен — `courses/[category]/index.astro` (состояние «кластер без курсов»).
- **Назначение**: заглушка для кластера без опубликованных курсов со ссылкой назад в хаб.
- **Props** (все опциональные):
  - `title?: string` — заголовок.
  - `description?: string` — текст.
  - `note?: string` — пояснение, например про видео.
  - `hubLink?: string` — ссылка на хаб.
  - `hubLabel?: string` — текст ссылки на хаб.
- **Пример**:
  ```astro
  <EmptyClusterNotice title="Скоро добавится видео" hubLink="/courses" hubLabel="Все курсы" />
  ```

### courses/LessonList.astro
- **Путь**: `src/components/courses/LessonList.astro`
- **Статус**: активен — `courses/[category]/[course].astro`.
- **Назначение**: программа курса: список уроков. Первый бесплатный урок выводится полностью (текст и видео), платные — через `LessonLock`. Тело платного урока и ссылка на видео в список не передаются.
- **Props**:
  - `lessons: PublicLesson[]` — required, уроки в публичном виде из `publicLessonView`.
  - `categorySlug: string` — required.
  - `courseSlug: string` — required.
  - `planCode: string` — required, код плана для модалки подписки.
  - `priceLabel: string` — required, например «2 500 ₽/мес».
  - `grantsAccess?: boolean` — опционально, `false` (по умолчанию): доступ к платным урокам есть у подписчика.
  - `videoNote?: string` — опционально, текст при пустом видео.
  - `title?: string` — опционально, заголовок списка.
- **Пример**:
  ```astro
  <LessonList lessons={lessons} categorySlug={category.slug} courseSlug={course.slug} planCode={plan.code} priceLabel={subscriptionPriceLabel(plan)} grantsAccess={access.subscription?.grantsAccess} videoNote={VIDEO_SOON_NOTE} />
  ```

### courses/LessonLock.astro
- **Путь**: `src/components/courses/LessonLock.astro`
- **Статус**: активен — внутри `LessonList.astro` для платных уроков.
- **Назначение**: блок-замок на месте платного урока с CTA на оформление подписки. Клик открывает `SubscriptionModal` через `CourseAccess`.
- **Props**:
  - `planCode: string` — required.
  - `priceLabel: string` — required.
  - `title?: string` — опционально, заголовок блока.
  - `note?: string` — опционально, пояснение.
  - `ctaLabel?: string` — опционально, текст кнопки.
- **Пример**:
  ```astro
  <LessonLock planCode={plan.code} priceLabel="2 500 ₽/мес" />
  ```

### courses/RoleTracks.astro
- **Путь**: `src/components/courses/RoleTracks.astro`
- **Статус**: активен — `courses/index.astro`.
- **Назначение**: блок «Курсы по ИИ для вашей роли»: заголовок секции и карточки с ролью, задачей и ссылкой на подходящий кластер. Сетка на классах `.service-offer-item-list` / `.service-offer-item` (3 колонки, 2 на планшете, 1 на телефоне); ширину держит вызывающая `shared/Section.astro`.
- **Props**:
  - `title: string` — required, заголовок секции.
  - `items: { role: string; task: string; cluster: string; link: string }[]` — required: роль, что разбираем на уроках, название кластера и ссылка `/courses/{slug}`.
  - `subTitle?: string` — опционально, `«По вашей роли»`.
  - `description?: string` — опционально, абзац под заголовком.
- **Пример**:
  ```astro
  <Section class="mb-5">
      <RoleTracks
          title="Курсы по ИИ для вашей роли"
          items={roleTracks}
      />
  </Section>
  ```

### courses/SubscriptionOffer.astro
- **Путь**: `src/components/courses/SubscriptionOffer.astro`
- **Статус**: активен — `courses/index.astro`, `courses/[category]/index.astro`, `courses/[category]/[course].astro`.
- **Назначение**: блок оффера подписки с ценой плана и CTA.
- **Props**:
  - `plan: CoursesPlan` — required, план из `getCoursesPlan()`.
  - `title?: string` — опционально.
  - `description?: string` — опционально.
  - `note?: string` — опционально.
  - `ctaLabel?: string` — опционально.
  - `headingId?: string` — опционально, `id` заголовка для `aria-labelledby`.
- **Пример**:
  ```astro
  <SubscriptionOffer plan={plan} headingId="subscription-offer" />
  ```

### courses/CourseAccess.tsx
- **Путь**: `src/components/courses/CourseAccess.tsx`
- **Стили**: `src/components/courses/CourseAccess.css`
- **Статус**: активен — React-остров `client:load` на `courses/index.astro`, `courses/[category]/index.astro`, `courses/[category]/[course].astro`. На `courses/checkout/return.astro` не подключён.
- **Назначение**: клиентский остров доступа. Запрашивает `GET /api/courses/access`, на странице курса открывает платные уроки через `POST /api/courses/lesson`, открывает `SubscriptionModal` по клику на `LessonLock`.
- **Props**:
  - `returnPath?: string` — опционально, путь возврата после оформления подписки (по умолчанию текущая страница).
- **Пример**:
  ```astro
  <CourseAccess client:load returnPath={pagePath} />
  ```

### courses/SubscriptionModal.tsx
- **Путь**: `src/components/courses/SubscriptionModal.tsx`
- **Стили**: `src/components/courses/SubscriptionModal.css`
- **Статус**: активен — рендерится внутри `CourseAccess.tsx`, отдельно не подключается.
- **Назначение**: модалка входа или регистрации посетителя и оформления подписки. Оформление через `POST /api/courses/subscribe` с `planCode` и `return_url`. При открытии отправляет цель Метрики `popup_open_subscription` через `trackGoal` (`src/lib/analytics.ts`).
- **Props** (внутренние, передаёт `CourseAccess`):
  - `open: boolean` — required.
  - `planCode: string` — required.
  - `plan?: CoursesPlan` — опционально.
  - `access: CoursesAccess | null` — required.
  - `returnPath: string` — required.
  - `onClose: () => void` — required.
  - `refreshAccess: () => Promise<CoursesAccess | null>` — required.
  - `onAccessGranted: (access: CoursesAccess) => void` — required.

---

## Расхождения и открытые вопросы

1. `services/ServiceShowDetail.astro` — заготовка с английскими заглушками и `href="#"`, импортёров нет. Решение: удалить или переработать.
2. `Hero.astro` рендерит `hero/HeroLeadForm.tsx` с `client:load` (директива задана в `Hero.astro`) — остров гидратируется сразу при загрузке страницы.
3. `contact/RequestModal.astro` хардкодит список услуг. Для переиспользования его стоит вынести в пропсы.
4. Тестов на компоненты нет, кроме `tests/chat-markdown.test.ts` для `chat/chat-markdown.ts`.
5. Импортёры проверены по `src/`: `Blog.astro` — только `pages/index.astro`; `CitySelector.astro` — только `shared/Header.astro`; `FaqPageContent.astro` — только `pages/knowledge/index.astro`; `FaqSidebar.astro` — только `shared/faq/FaqPageContent.astro`; `ChatConsent.tsx` и `ChatLeadCard.tsx` — только `chat/AiChat.tsx`. Статусы приведены в соответствие с этими данными.

### ResponsiblePerson.astro
- **Путь**: `src/components/shared/ResponsiblePerson.astro`
- **Статус**: активен (`src/pages/index.astro`, первым в слоте `after-hero`)
- **Назначение**: карточка ответственного за проект — фото (или инициалы), роль, абзацы, ссылка, контакты; ниже карточки опыта и чипы навыков.
- **Props**: `title`, `name`, `role`, `description: string[]`, `initials` (required); `id?` (по умолчанию `responsible`), `photo?` (`{ src, alt, width, height }`, вырезанное фото по пояс), `link?: { href, label }`, `factsTitle?`, `facts?: { icon, title, text }[]` (опыт), `skillsTitle?`, `skills?: string[]`, `contacts?: { href, label, icon }[]` (icon — классы Font Awesome).
- **Пример**:

```astro
<ResponsiblePerson title="Кто отвечает за ваш проект" name="Имя Фамилия" role="Роль"
    description={["Что делает в проекте."]} initials="ИФ" skills={["ИИ-агенты"]} />
```
