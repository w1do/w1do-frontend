# Раздел курсов по ИИ (`/courses`)

Технический memo: структура URL, модель данных, источник данных, подписка, API и ограничения. Описывает текущее состояние кода.

## Структура URL

| URL | Страница | Файл |
|---|---|---|
| `/courses` | хаб: все кластеры и оффер подписки | `src/pages/courses/index.astro` |
| `/courses/[category]` | кластер (категория) и его курсы | `src/pages/courses/[category]/index.astro` |
| `/courses/[category]/[course]` | курс: программа уроков | `src/pages/courses/[category]/[course].astro` |
| `/courses/checkout/return` | возврат после оформления подписки, `noindex,follow` | `src/pages/courses/checkout/return.astro` |

Неизвестный кластер или курс даёт 404 (`Astro.rewrite("/404")`). Хаб и курсы попадают в `/sitemap.xml` (`src/lib/server/full-sitemap.ts`): хаб, кластеры и курсы; уроки отдельными URL не индексируются. `/courses/checkout/return` закрыт в `robots.txt` (`src/pages/robots.txt.ts`).

## Хаб и SEO

- Контент хаба — `COURSES_HUB` в `src/lib/courses/hub.ts`: `h1`, `seoTitle`, `seoDescription`, `intro`, `seoText` (HTML: h2/h3/p/ul/li/a), `faq`, `keywords`, `roleTracks`, `steps`.
- `seoText` хаба — 7 `<h2>` (первый с `id="courses-seo-title"`, на него ссылается `SeoBlock labelledBy`), абзацы, один `<ul>`; около 4900 знаков без разметки. Кластер «обучение ии» покрыт в естественных формулировках: `обучение ии`, `обучение нейросетям`, `обучение ии и нейросетям`, `искусственный интеллект обучение`, `курсы по ии`, `курсы по нейросетям`, `курсы онлайн обучения`, `обучение ai`, `курсы ии с нуля`, `курсы ии бесплатно`. Сертификаты, трудоустройство, сроки и гео в тексте не обещаются; из цен только «подписка 2 500 ₽/мес» и «первый урок каждого курса бесплатно».
- `keywords` хаба — 20 фраз кластера «обучение ии» и направлений; в DOM не выводятся.
- `faq` хаба — 6 пар: подписка и первый урок, один курс или все, видео, старт без опыта, направление против курса, практика на своей задаче. Ответы — обычный текст без HTML: `FaqItem` выводит их через `set:html`.
- `roleTracks` — роли слушателей и подходящий кластер (`categorySlug`). Хаб подставляет название кластера из каталога и выводит карточки через `courses/RoleTracks.astro`; ссылка строится как `/courses/{slug}`. Кластеры, которых нет в каталоге, отбрасываются.
- `steps` — шаги «Как проходит обучение» (`courseSteps(priceLabel)`): выбор направления, бесплатный первый урок, подписка, практика на своей задаче. Текст подписки собирается из `subscriptionPriceLabel(plan)`, цена в тексте не хардкодится. Шаги общие для хаба и кластеров (`courses/CourseSteps.astro`), каждый шаг — 1–2 предложения голосом команды. Факт бесплатного первого урока подтверждён полем `is_free = true` у первых уроков всех курсов в CMS.
- Ключи в хабе попадают в покрытие текстом и в DOM не выводятся.
- FAQ-разметка: `faqSchema(faq)` в `src/lib/courses/schema.ts` возвращает `FAQPage` JSON-LD; без валидных вопросов возвращает `null`, и пустая схема не выводится. Передаётся пропсом `schema` в `JsonLd.astro`.
- FAQ выводится отдельной секцией через `shared/Section.astro` перед SEO-блоком: `shared/faq/FaqSection.astro` + `shared/faq/FaqItem.astro` (Bootstrap-аккордеон, первый ответ раскрыт). Вопросы и ответы приходят в SSR-HTML: клиентский JS только раскрывает и прячет пункты. Хаб, кластер и курс используют один `id` секции — `courses-faq`.
- Нижний SEO-блок выводится через `shared/SeoBlock.astro`, хлебные крошки — через `shared/Breadcrumbs.astro`.
- В SEO-блоке кластера и курса после текста идут ссылки: курс направления и соседние направления обучения (`neighbourCategories` — до трёх кластеров, кроме текущего).
- Перелинковка с блогом и услугами — `COURSES_RELATED_LINKS` в `hub.ts`: `Record<string, { title, href }[]>`, ключ `hub` для `/courses` и по ключу на каждый слаг кластера. В `SeoBlock` хаба и кластера список выводится абзацем «Материалы по теме» (та же разметка ссылок, что у «Других направлений»); на странице курса — только статьи блога из списка своего кластера (до двух). Маршруты: `/blog/ai-career/kursy-po-ii-besplatno`, `/blog/ai-agents/ii-assistent-vs-ii-agent`, `/blog/ai-career/besplatnye-neyroseti`, `/services/ai-assistants-chatbots`, `/services/ai-integration`.
- Кластеры: семь категорий из `seed.ts` (chatgpt, start, video, sites, automation, agents, prompts). Кластер `prompts` в seed есть, курсов в нём нет: страница кластера открыта и индексируется, выводится `EmptyClusterNotice` с пометкой «Скоро появится видео».

## Страница курса

- Первый экран: `ClusterHero` с `description`, `intro` (вводный абзац курса; если он пуст — `summary`) и метками (уровень, число уроков, длительность).
- FAQ курса (`course.faq`) выводится секцией-аккордеоном перед SEO-блоком; при пустом `faq` секция и `FAQPage` JSON-LD не выводятся.
- SEO-блок курса (`course.seoText`) выводится через `shared/SeoBlock.astro`; при пустом тексте блок показывает только ссылки на кластер и соседние направления.
- В SEO-блоке курса после текста идут ссылки на кластер, соседние направления и «Материалы по теме» (статьи блога из `COURSES_RELATED_LINKS[category.slug]`).
- Программа уроков не меняется: гость видит только заголовки и замок, тело платного урока и `videoUrl` отсекает `publicLessonView`.

## Модель данных

Типы в `src/lib/courses/types.ts`:

| Сущность | Ключевые поля |
|---|---|
| `CourseCategory` (кластер) | `slug`, `title`, `h1`, `description`, `seoTitle`, `seoDescription`, `order`, `seoText?`, `faq?`, `keywords` (обязательно, может быть пустым), `intro?` |
| `Course` | `slug`, `categorySlug`, `title`, `description`, `seoTitle`, `seoDescription`, `level` (`beginner` / `middle` / `advanced`), `order`, `summary?`, `seoText?`, `faq?`, `keywords?`, `intro?`, `lessonSlugs` |
| `Lesson` | `slug`, `courseSlug`, `title`, `summary`, `order`, `isFree`, `durationMinutes?`, `videoUrl?`, `body?` |
| `CoursesPlan` | `code`, `name`, `priceMinor`, `currency` |

Поля `body` и `videoUrl` есть только в серверной модели `Lesson`. В публичный вид (`PublicLesson`) через `publicLessonView` попадает только то, что доступно посетителю.

## Источник данных и fallback

- Данные читаются из коллекций CMS W1DO API (`https://backend.w1do.ru` по умолчанию). Запись: `ContentEntry` с полями `title`, `slug`, `status`, `position`, `seo_title`, `seo_description`, `values`.
- Источник каталога — CMS W1DO. Коллекции наполнены и опубликованы:

| Коллекция | id | `url_segment` | Записей | Полей | Назначение |
|---|---|---|---|---|---|
| `course-categories` | 17 | `courses` | 7 | 7 | кластеры (категории) |
| `courses` | 19 | `course` | 6 | 10 | курсы |
| `course-lessons` | 18 | `lessons` | 24 | 7 | уроки, `has_entry_pages` = false |

- `url_segment=course` у коллекции курсов — вынужденное отклонение: сегмент `courses` занят категориями, платформа требует уникальности. На URL сайта не влияет: адреса строятся из слагов.
- Имена коллекций берутся из дефолтов кода (`src/lib/server/w1do/courses.ts`): `course-categories`, `courses`, `course-lessons`. Переменные `COURSES_*_COLLECTION` в окружении не заданы и не обязательны.
- Поля категории: `order`, `h1`, `description`, `intro`, `seo_text`, `keywords`, `faq`. Поля курса: `order`, `category_slug`, `level` (select: beginner / middle / advanced), `summary`, `description`, `lesson_slugs`, `intro`, `seo_text`, `keywords`, `faq`. Поля урока: `course_slug`, `order`, `summary`, `is_free`, `duration_minutes`, `video_url`, `body`.
- `seo_title` и `seo_description` — встроенные поля записи платформы, передаются параметрами записи, а не полями коллекции.
- Размер страницы выборки: `PAGE_SIZE = 48`. Бэкенд отвечает 422 при большем значении.
- Источник выбирается целиком: либо CMS, либо seed из `src/lib/courses/seed.ts`. Смешивания нет.
- Seed — только аварийный откат: если CMS недоступна или пуста (нет категорий или курсов), страницы строятся из seed (семь кластеров, шесть курсов, по четыре урока на курс; первый урок каждого курса бесплатный). В штатном режиме каталог читается из CMS.
- Маппинг полей CMS (`src/lib/server/w1do/courses.ts`): у категории и курса `intro`, `seo_text`, `seo_title`, `seo_description`, `faq`, `keywords` берутся из `values` (кроме `seo_title`/`seo_description` — из полей записи, с фолбэком на `values`); `faq` — массив объектов или JSON-строка, пустые пары отбрасываются; `keywords` — строчные и без повторов.
- Кеш каталога: ключ `w1do:courses-catalog:v3` (TTL 300 с, stale 86400 с). Версия менялась при добавлении полей: `v2` — поля категории (`seoText`, `faq`, `keywords`), `v3` — поля курса (`intro`, `seoText`, `faq`, `keywords`). Старый кеш другой формы. `w1do:courses-plan` — план подписки.

### План подписки

- План в CMS создан: id 10, `code` = `courses`, название «Подписка на курсы», 250000 минорных единиц (2500 ₽), RUB, интервал `month`, не архивный.
- `getCoursesPlan()` ищет план по коду из `COURSES_PLAN_CODE` (по умолчанию `courses`) среди неархивных. Дефолт совпадает с созданным планом, переменную задавать не нужно.
- Если плана нет, используется `FALLBACK_PLAN` из `src/lib/server/w1do/courses.ts` (`Подписка на курсы`, 250 000 минорных единиц, RUB), и пишется предупреждение в консоль.
- Отображаемая цена считается через `subscriptionPriceLabel(plan)` в `src/lib/courses/labels.ts` (например, «2 500 ₽/мес»).

## Доступ и подписка

1. Посетитель входит или регистрируется в `SubscriptionModal.tsx`: `POST /api/courses/auth/login` или `/auth/register`.
2. Сервер проксирует запрос на платформу. Токен хранится только в httpOnly-cookie `aicraft_courses_token` (срок 30 дней) и не попадает в JSON-ответы.
3. Оформление: `POST /api/courses/subscribe` с `planCode` и путём возврата, заголовок `Idempotency-Key` берётся от клиента или генерируется сервером. Платформа создаёт подписку и отдаёт ссылку на оплату.
4. После оплаты посетитель возвращается на `/courses/checkout/return`. Страница опрашивает доступ, пока подписка не станет активной, либо показывает состояние pending, cancel или ошибку.
5. Доступ к платному уроку определяется флагом `grants_access` подписки. Без него тело урока и `videoUrl` не попадают в HTML.

Коды ошибок API: `unauthenticated`, `validation_failed`, `not_found`, `forbidden`, `plan_feature_required`, `too_many_attempts`, `service_unavailable`, `provider_error`. Статусы 400, 401, 402, 403, 404, 409, 422, 429 и 503 передаются клиенту как есть. Таймаут апстрима — 10 с.

## API-маршруты

Все маршруты с `export const prerender = false`, каталог `src/pages/api/courses/`:

| Метод | Путь | Назначение |
|---|---|---|
| GET | `/api/courses/access` | доступ текущего посетителя; без cookie — `{ authenticated: false, plan }` |
| GET | `/api/courses/plan` | план подписки для оффера и модалки |
| POST | `/api/courses/lesson` | тело и видео урока; платный без доступа — 402 |
| POST | `/api/courses/subscribe` | оформление подписки; без cookie — 401 |
| POST | `/api/courses/auth/login` | вход |
| POST | `/api/courses/auth/register` | регистрация |
| POST | `/api/courses/auth/logout` | выход и сброс cookie |

## Кеш и приватность HTML

- - Приватные страницы курсов отдаются с `Cache-Control: no-store, max-age=0` и `Vary: Cookie` (`markPrivateHtml()` в `src/lib/server/w1do/courses-auth.ts`).
- `src/middleware.ts` не кеширует HTML, если в запросе есть cookie `aicraft_courses_token` или ответ содержит `no-store` (функция `isNoStore`).
- Тело платного урока и `videoUrl` отдаёт только `publicLessonView` (`courses.ts`): без `isFree` и без `grantsAccess` поле не добавляется.

## Переменные окружения

| Переменная | Обязательна | Назначение |
|---|---|---|
| `LEADS_API_BASE_URL` | нет | базовый URL W1DO API (по умолчанию `https://backend.w1do.ru`) |
| `LEADS_API_KEY` | нет | ключ W1DO API (секрет, в коде не хранится) |
| `COURSES_PLAN_CODE` | нет | код плана подписки (по умолчанию `courses`, совпадает с созданным планом) |
| `COURSES_CATEGORIES_COLLECTION` | нет | коллекция кластеров (по умолчанию `course-categories`) |
| `COURSES_COLLECTION` | нет | коллекция курсов (по умолчанию `courses`) |
| `COURSES_LESSONS_COLLECTION` | нет | коллекция уроков (по умолчанию `course-lessons`) |

При дефолтных слагах все четыре переменные можно не задавать.

Объявлены в `astro.config.mjs` (строки 25–26, 38–41), примеры — в `.env.example` (строки 12–13, 38, 41–43). Все переменные секретные (`access: 'secret'`), значения в репозиторий не попадают.

## Навигация

- Пункт «Курсы» (`/courses`) в шапке: `src/components/shared/Header.astro`, стоит между «Услуги» и «ИИ-агенты».
- Пункт «Курсы» в подвале: `src/components/shared/Footer.astro`.
- Место в шапке на 992–1440 px: пункты меню на ≥992 px получают `margin-inline: 2px` (правило в `Header.astro`), на 992–1199 px скрывается `nav-home`, освобождая место. Ширина пункта «Курсы» при этом учтена в общей раскладке.

## Задачи оператора вне репозитория

Оператор выполняет вне кода:

1. Заполнить `video_url` у уроков, когда появятся видео (сейчас поле пустое, пометка «Скоро появится видео»).
2. Завести курс для кластера `prompts`: сейчас в нём нет курсов.
3. Проверить оплату живым аккаунтом (сценарий 6.1 в `tasks.md`).
4. Прогнать Lighthouse после выкатки (6.3 в `tasks.md`).

## Ограничения

- Кластер «Промпт-инжиниринг» (`prompts`) есть в CMS и seed, но курсов в нём нет; на странице выводится пометка «Скоро появится видео».
- Fallback-цена 250 000 минорных единиц (2 500 ₽) совпадает с планом в CMS; если план не найден, цена в fallback всё равно 2 500 ₽.
- Проверка оплаты с живой подпиской и сценарии с реальным покупателем не выполнялись (6.1).
- Замер Lighthouse не выполнялся (6.3).
- SEO-тексты и FAQ кластеров зависят от research-panel и могут быть неполными.
