# seo-rewrite-services-and-posts: SEO-рерайт услуг и блога AiCRAFT в CMS

## Problem statement

Сайт технически индексируется, но не отвечает на коммерческий спрос. По Яндексу (Москва, desktop, только органика) w1do.ru находится в топ-20 ровно по одному коммерческому запросу — «консультация по ии», позиция 3 (`docs/seo/research-coverage-2026-12-07.md`, мониторинговый прогон 161). Ещё одна позиция есть только в Keys.so: `/about` — 1 по «разработчик ии агентов» (прогон 185, `partial`). У остальных запросов `own_position: null`.

Адреса при этом уже устоялись. Живая проверка 07.12.2026: `/services/ai-roadmap-consulting/ai-process-audit` отдаёт 301 на `/consultation/ai-audit` (целевая страница — 200), `/services/ai-roadmap-consulting`, `/about` и `/consultation/vnedrenie-ai` — 200. Единственное переименование в проекте уже произошло и закрыто редиректом; этот 301 сохраняется как есть, новых переименований change не допускает (инвариант — цель 11, правила — `design.md`, раздел «Инвариант адресов»).

Причина не в запретах индексации: аудит 05.12.2026 обошёл 175 URL из sitemap, все отдают 200, `noindex` и расхождений canonical нет, JSON-LD на 175 страницах без ошибок (`docs/seo/audit-2026-12-05.md`). Проблема в содержании и разметке под спрос:

- **Тексты услуг написаны не под кластер.** Коллекция CMS `services` — 90 записей и 27 полей (28 хабов и 62 спока), на сайте рендерятся 82 URL услуг (`/services` + 26 хабов + 55 споков); расхождение 90 и 82 снимается в фазе 0 (`tasks.md`, 0.1). Текст страницы — `body_html` (rich_text, обязательное), подсказка поля: «Основной SEO-текст в HTML. Сохраняйте полезную структуру и внутренние ссылки». Отдельного SEO-блока в коллекции нет, и он не нужен: `body_html` — единственный текст страницы, выводится целиком (проверка — раздел «Проверка: рендер текстов услуг и постов»). Семантика у услуги хранится только в `tags_json` и выводится тегами на карточках каталога `/services` (`ServiceCard.astro:32,50`). Ключей кластера ни у одной услуги нет: проверки покрытия живут в брифе страницы.
- **У постов тело и мета есть, семантика не заявлена.** Тело поста — `body` (markdown с HTML-заголовками), выводится целиком; `blocks` дают якоря для оглавления. `seo.keywords` заполняется, но в разметку не попадает: `<meta name="keywords">` у поста собирается из `tags` (`src/layouts/BlogLayout.astro:61`). У 20 постов из 38 тело короче 800 слов.
- **SEO-контур CMS заполнен неполно.** Срез 07.12.2026 (`docs/seo/cms-seo-inventory-2026-12-07.md`, снят только чтением через `seo_list`, `entries_list`, `posts_list`): из 45 постов у 7 пусты og-поля, у 10 — `json_ld`, у 1 — `robots` вместе с og-полями; из 5 страниц `/docs/*` у одной пуст `keywords`; из 7 рубрик у одной пусты `keywords`, `og_*`, `json_ld`, `robots`; у всех 21 включённого города пусты `robots`, `og_image` и `twitter_card`. У услуг SEO урезано до двух полей записи: `seo_title` и `seo_description` заполнены у 90 из 90, а `keywords`, `og_*`, `twitter_card`, `robots`, `canonical`, `json_ld` в коллекции отсутствуют как поля. Часть полей на вывод не влияет (таблица — `design.md`, раздел «SEO-контур CMS»), поэтому заполняем их осознанно, а не «на всякий случай».
- **Метаданные нарушены точечно.** title длиннее 60 символов у 10 записей `services` (все — за счёт суффикса `| AiCRAFT`) и у статической `/services` (65 символов, title задан в `src/pages/services.astro:134`); description длиннее 160 — у `/services/claude-setup` (169) и `/pricing` (161, задан в `src/pages/pricing.astro:76`). У постов, рубрик, страниц `/docs/*` и городов превышений нет: максимум 60 у постов, description 111–155.
- **Рубрики блога — тонкие дубли.** 7 рубрик по 294–392 слова, взаимное совпадение двух из них 0,815 по 5-шинглам, все в sitemap с `index,follow`. Пагинация `/blog/page/2..4` — 431–438 слов, self-canonical, без meta robots.
- **Перелинковка почти отсутствует.** 30 URL с in-degree ≤ 2 по JSON аудита (в тексте аудита — 29), в том числе 13 лендингов и 5 постов; `/chat` — 0 входящих. Статьи достижимы только через листинг.
- **Сигнал свежести есть только у постов.** `lastmod` нет у 30 из 175 URL. Постам дата приходит из CMS: `seo.json_ld.dateModified` читается в `src/lib/server/w1do/blog.ts:46,58` и попадает в `src/lib/server/full-sitemap.ts:63-64`. Услуги, лендинги и статические хабы идут без даты: в ответе API услуг поля даты нет (`src/lib/server/w1do/services-api.ts:5-11`), в `landingBlocksSchema` даты нет.
- **Конкуренция страниц за один кластер.** По кластеру «ИИ-агенты для бизнеса» в индексе шесть страниц: `/`, `/ai-agents`, `/ai-agents/ai-agent-for-business`, `/blog/ai-agents/ai-agents-for-business`, `/blog/ai-agents/ai-agent-for-business`, `/blog/ai-implementation/ai-agent-development-turnkey` (`docs/seo/report-2026-12-05.md`, раздел 5).

Спрос собран: 49 research-прогонов, разрывы и свободный спрос — в `docs/seo/research-coverage-2026-12-07.md`. Ключевой коммерческий кластер «ии агенты» — 70 286 показов/мес (прогон 67), «ии ассистент» — 27 825 (прогон 182, gap 100), «rag» — 40 332 (прогон 105). Квота SerpAPI восстановлена (остаток 250 запросов), поэтому недостающую семантику добираем прогонами, а не оценкой на глаз; контент-брифы складываются в `docs/seo/briefs/` (имена — по слагу записи, перечень сверяется командой `ls docs/seo/briefs`).

## Goals and non-goals

**Goals**

Целевые значения проверяются по `seo_list`/`seo_show`, по собранному HTML и по повторному аудиту тех же URL, без обещаний позиций. Весь рерайт — правка сущностей в CMS; файлы репозитория меняются только у лендингов и в одном месте кода (`lastmod` услуг).

1. **Тексты услуг в CMS:** 4 P0-страницы услуг (`/services/ai-training`, `/services/ai-integration`, `/services/ai-assistants-chatbots`, `/services/ai-solution-architecture/rag-system-architecture`) — 4 из 4; всего ≥ 50 из 82 URL услуг с `body_html`, переписанным под кластер из брифа, и покрытием ключей кластера по чек-листу брифа.
2. **Посты:** ≥ 19 из 43 постов с переписанным `body` и заполненными `seo.title`/`seo.description`/`seo.keywords`; из них три поста с каннибализацией и пять с in-degree ≤ 2.
3. **Лендинги `src/content/landings`:** с 10 из 26 до ≥ 20 из 26 с `seoBlock`.
4. **Мета услуг:** title ≤ 60 и description 120–155 у 100% услуг (сейчас 70 из 82 и 81 из 82); `/pricing` — description ≤ 160.
5. **SEO-контур CMS:** `title` и `description` заполнены у 100% сущностей каждого типа (`post`, `page`, `category`, `city`) — это состояние уже есть (78 из 78), цель — сохранить его при правках; `keywords`, og-поля, `json_ld` и `robots` заполнены у 100% сущностей, у которых эти поля есть (сейчас пусто: og — 7 постов, 1 рубрика, 21 город; `json_ld` — 10 постов и 1 рубрика; `keywords` — 1 страница и 1 рубрика; `robots` — 1 пост, 1 рубрика, 21 город). 0 нарушений длины (сейчас 10 записей `services` с `seo_title` > 60 и одна с `seo_description` 169), 0 дублей `title`/`description` внутри типа, 0 противоречий `is_index` и `robots`. У услуг контур закрыт двумя полями записи — `seo_title` и `seo_description`; остальных полей в CMS нет, это факт, а не пробел.
6. **Покрытые кластеры:** ≥ 8 страниц получают кластер из прогонов с объёмом и записанным `run_id` (карта — `design.md`, раздел «Кластер → страница»).
7. **Перелинковка:** число URL с in-degree ≤ 2 — с 30 до ≤ 15; `/chat` получает входящие; каждая P0-страница получает ≥ 3 контекстные входящие ссылки.
8. **Свежесть:** `lastmod` есть у 100% URL услуг и постов (у постов — из CMS, у услуг — единственная правка кода в change); лендинги и статические страницы — по решению открытого вопроса 2.
9. **Рубрики:** ни одна рубрика не тоньше 800 слов; взаимное совпадение текста любых двух рубрик ниже 0,6 по 5-шинглам (сейчас 0,815).
10. **Одна страница — один кластер:** по кластеру «ии агенты для бизнеса» остаётся одна коммерческая страница, остальные переведены на информационные интенты (решение — `design.md`).
11. **Адреса не меняются (инвариант):** список URL до и после change совпадает — 0 новых, 0 удалённых, 0 переименованных; все 175 URL из снимка на месте и отвечают 200, кроме единственного уже существующего 301 `/services/ai-roadmap-consulting/ai-process-audit` → `/consultation/ai-audit`. Позиции, которые нельзя терять, сохраняются: «консультация по ии» — 3 в Яндексе (прогон 161), `/about` — 1 по Keys.so (прогон 185, `partial`).

**Non-goals**

- **Переименования адресов.** Change не меняет URL, слаги записей, `url_segment` коллекций и структуру маршрутов `src/pages`, не подменяет canonical, не меняет хост и протокол. Рерайт — это title, description, текст, FAQ, ключи, разметка и перелинковка; адрес страницы остаётся прежним.
- **Новые поля CMS и новые компоненты.** Отдельное поле SEO-блока (`seo_block_html`), поле ключей для услуг, правки `ServiceLayout`, `ServiceLandingLayout`, `BlogLayout` и новые компоненты не заводятся: `body_html` услуги, `body` поста и `seo.title`/`seo.description` уже рендерятся целиком (доказательство — раздел «Проверка: рендер текстов услуг и постов»). Если по какой-то странице без нового поля или обвязки обойтись нельзя, это отдельный change с записью в `docs/components.md`.
- Позиции в топ-10 и сроки выхода в топ: change двигает покрытие и разметку, а не обещает места в выдаче.
- Главная `/`: её закрыл `openspec/changes/home-seo-landing/`.
- Новые цифры, кейсы, цены и сроки: в текстах используются только опубликованные на сайте значения; всё неподтверждённое помечается `[НУЖНЫ ДАННЫЕ]` и не публикуется.
- Новые компоненты и новый CSS; правки `src/pages/index.astro`, стилей и конфигурации сборки.
- Раздел `/courses` и `/ai-training` как курсовые страницы: семантика под них в панели не собрана (раздел 4 `research-coverage`), рерайт курсов — отдельный change.
- Технические дефекты вне темы: сжатие, зеркало `www`, security-заголовки, городские клоны, `<main>`, `/sitemap-0.xml`. Они зафиксированы в аудите и остаются отдельными задачами.
- Публикация изменённых записей и постов без подтверждения человеком: правки идут черновиком, публикация — отдельным шагом.

## Scope

**A. Тексты и мета услуг — CMS `services`** (26 хабов и 55 споков): `body_html`, `description`, `excerpt`, `faqs_json`, `tags_json`, `seo_title`/`seo_description`; развязка каннибализации по кластеру «ии агенты». Правки — через MCP `cms-string` (`entries_list`, `entries_show`, `entries_update`), черновиком; публикация — `entries_publish` отдельным шагом после подтверждения человеком. Слаги и `public_path` не трогаем.

**B. Тексты постов — CMS `posts`**: `body` (полный текст в markdown), `blocks` (секции для якорей оглавления), `seo.title`, `seo.description`, `seo.keywords`; при переписывании обновляется `seo.json_ld.dateModified`. Инструменты — `posts_show`, `posts_update`, `seo_update` (`type: post`), публикация — `posts_publish`.

**C. Лендинги `src/content/landings`** — 26 файлов (7 хабов и 19 споков): добавить `seoBlock` там, где его нет, нарастить собственный текст споков. Это единственная часть change, где правятся файлы контента в репозитории.

**D. SEO-контур CMS — все сущности.** Полное заполнение SEO-полей у `post`, `page`, `category`, `city` через `seo_show`/`seo_update` (и `seo_list` для контроля): `title`, `description`, `keywords`, `og_title`, `og_description`, `og_image`, `twitter_card`, `robots`, `canonical`, `json_ld`. У услуг доступны только `seo_title` и `seo_description` записи коллекции (`entries_update`) — остальных полей в CMS нет, это фиксируется как факт, а не закрывается выдуманным полем.

**E. Код — минимум.** `lastmod` для услуг в `src/lib/server/full-sitemap.ts` (источник — дата обновления записи CMS; API услуг сейчас её не отдаёт, поэтому нужна правка серверного слоя и/или проверка ответа API). Других правок кода change не предполагает; что именно требует кода — `design.md`, раздел «Что всё-таки требует кода».

**Риск каннибализации — отдельный пункт scope.** Кластер «ии агенты» держат шесть страниц (список выше). Change фиксирует одну коммерческую страницу на кластер и переводит остальные на информационные формулировки; это проверяется в приёмке по списку URL, а не по выдаче.

## Current architecture analysis

Проверено чтением файлов репозитория и MCP `cms-string` (проект W1DO) 07.12.2026.

**Контент и маршруты**

- Услуги — CMS, не `src/content`: `src/pages/services/[cluster]/index.astro` (хаб) и `src/pages/services/[cluster]/[post].astro` (спок) берут записи через `getServiceByPath` / `getServiceSpokes` из `src/lib/server/w1do/services.ts` и рендерят `<div set:html={pillar.bodyHtml} />` внутрь слота layout'а.
- Посты — CMS: `src/pages/blog/[...slug].astro` собирает HTML из markdown-тела через `getBlogPostBySlug` (`src/lib/server/w1do/blog.ts`) и передаёт `<div set:html={bodyHtml} />` в `BlogLayout`.
- Лендинги — файлы: `src/pages/[...cluster].astro` и коллекции `landingCluster` (`**/index.md`) и `landingSpoke` в `src/content.config.ts`. Markdown-тело есть у 11 из 26 файлов (6 хабов: `/ai-agents`, `/ai-training`, `/consultation`, `/sozdanie-saita`, `/vibe-coding`, `/vnedrenie-ii` и 5 споков: `/consultation/ai-audit`, `/consultation/konsultaciya-po-ai-agentam`, `/consultation/stoimost-vnedreniya-ai`, `/consultation/vnedrenie-ai`, `/vnedrenie-ii/medicina`). У остальных 15 (хаб `internet-magazin` и 14 споков) тела нет — текст дают frontmatter-пропсы и общие компоненты.
- Рубрики блога — `src/pages/blog/categories/[...slug].astro`; пагинация — `src/pages/blog/page/[page].astro`.

**Проверка: рендер текстов услуг и постов**

Новых полей и правок layout'ов не требуется. Проверено по коду:

| Что | Где рендерится | Вывод |
|---|---|---|
| `body_html` услуги | `src/pages/services/[cluster]/index.astro:10` и `src/pages/services/[cluster]/[post].astro:9` → `<div set:html={…bodyHtml} />` в слот → `src/layouts/ServiceLayout.astro:155-157`, `src/layouts/ServiceLandingLayout.astro:151-153` | Текст выводится целиком. `src/lib/server/w1do/services.ts:126` отдаёт строку без обрезки; меняются только служебные подстановки (`services.ts:81-85`) и ссылки на канонические адреса (`canonicalCmsHtml`, `src/lib/server/regional-html.ts:5-29`) |
| Заголовки внутри `body_html` | `src/styles/custom.css:3843-3879` — `.service-entry h2`, `h3`, `p`, `ul` | H2, H3, абзацы, списки и цитаты размечены стилями: структура текста из CMS работает без вёрстки |
| `body` поста | `src/pages/blog/[...slug].astro:48` (markdown → HTML) → `:107` `<div set:html={bodyHtml} />` → `src/layouts/BlogLayout.astro:82-83` | Текст выводится целиком. `blocks` в текст не попадают: они дают `id` заголовкам для оглавления (`[...slug].astro:53-57,71-77`) |
| H1 услуг и постов | `src/components/shared/Breadcrumbs.astro:34`, `src/components/blog/BlogBreadcrumbs.astro:25` | H1 — поле `title` записи, не текст `body_html`; ключ в H1 меняем через `title` |
| Мета услуг | `src/layouts/ServiceLayout.astro:22-23`, `ServiceLandingLayout.astro:23-24` | `seo_title`/`seo_description` записи; `description` услуги — текст карточки каталога, на странице не выводится |
| Мета постов | `src/layouts/BlogLayout.astro:16-17,61` | `seo.title`/`seo.description`; `canonical` — self от фактического пути; `robots` — от `is_index`; `keywords` — из `tags` |
| JSON-LD услуг | `src/layouts/ServiceLayout.astro:40-84` | `Service` и `FAQPage` собираются кодом из `title`, `description`, `pricing`, `faqs` — в CMS их не дублируем |

**Схемы**

- `src/content.config.ts`: у коллекций `landingCluster` / `landingSpoke` в `landingBlocksSchema` есть `seoBlock: { titleId?, keys? }` (`src/content.config.ts:212-215`); у `servicesCollection` и `serviceLandingCollection` блока `seoBlock` нет — и не нужно, текст живёт в `body_html` CMS.
- `landingBlocksSchema` не содержит поля даты, поэтому лендинги не могут отдать `lastmod` без правки схемы.

**Layout'ы и компоненты**

- `src/components/shared/SeoBlock.astro` — секция с `ProseText`, текст приходит слотом; используется только `src/layouts/LandingClusterLayout.astro` (лендинги).
- `src/layouts/ServiceLayout.astro`, `src/layouts/ServiceLandingLayout.astro`, `src/layouts/BlogLayout.astro` — `<slot />` внутри `.service-entry-text` / `.post-entry`; текст из CMS приходит слотом. Правок не требуют.

**Sitemap**

- `src/lib/server/full-sitemap.ts:48-50` — услуги и лендинги идут без даты; `:62-64` — посты с `lastmod: post.data.modifiedDate || post.data.pubDate`.
- `modifiedDate` поста приходит из CMS: `src/lib/server/w1do/blog.ts:45-46,58` читает `seo.json_ld.dateModified`. Обновление даты в CMS обновляет `lastmod` без правки кода.
- `ServiceEntry` (`src/lib/server/w1do/services.ts:44-75`) поля даты не содержит, `ServiceApiEntry` (`src/lib/server/w1do/services-api.ts:5-11`) — тоже: дата обновления услуги из CMS сейчас не читается.

**CMS**

- Коллекция `services` (id 11): 90 записей, 27 полей, `url_segment: services`; текст — `body_html` (rich_text, обязательно), семантика — `tags_json` (textarea, «JSON-массив поисковых фраз и тематических тегов»), FAQ, состав, преимущества, показатели, этапы и цены — JSON-полями. Мета — `seo_title` и `seo_description` записи.
- Посты: тело — `body` (HTML/markdown с заголовками `section-*`), секции — `blocks`, SEO — сущность `seo` (`title`, `description`, `keywords`, `canonical`, `robots`, `og_*`, `json_ld`).
- Сущности SEO-контура: `post` (посты блога), `page` (раздел `docs` — юридические страницы), `category` (рубрики блога), `city` (города; `multiregional: true`, город по умолчанию — `moscow`). Инструменты — `seo_list`, `seo_show`, `seo_update`; `seo_update` записывает запись целиком, поэтому перед правкой читаем `seo_show` и передаём полный набор полей.
- Публикация — отдельные инструменты (`posts_publish`, `entries_publish`), не часть правки.

**Проверка контента**

- `npm run check:content` — `scripts/check-content.mjs`: ищет служебные подстановки и заголовки от лица одного специалиста в `src/pages`, `src/components`, `src/content`, `src/layouts`. Тексты в CMS этой проверкой не покрываются — голос команды в них проверяется вручную по чек-листу страницы.
- `npm run build` = `check-content.mjs` + `astro build`.
- Скрипты аудита живут вне репозитория (`/tmp/seo-audit/*.mjs`, раздел «Как воспроизвести» в `docs/seo/audit-2026-12-05.md`), поэтому повторный аудит сейчас невоспроизводим из репозитория — это отдельная задача фазы 0.

## Метрики успеха и способ проверки

| Метрика | Baseline 05.12.2026 | Цель change | Как проверяем |
|---|---|---|---|
| Услуг с текстом под кластер и покрытием ключей по брифу | 0 из 82 | ≥ 50 из 82, 4 P0 — 4 из 4 | `entries_show` + чек-лист брифа + разбор HTML собранных страниц |
| Постов с переписанным телом и ключами | 0 из 45 (43 индексируемых) | ≥ 19 | `posts_show` + `seo_show` |
| Лендингов с `seoBlock` | 10 из 26 | ≥ 20 из 26 | `grep -l seoBlock src/content/landings` |
| Услуги с title ≤ 60 | 70 из 82 (10 записей `services` с `seo_title` > 60 и статическая `/services` = 65) | 82 из 82 | повторный аудит, поле `titleLength`; для записей — `entries_list` |
| Услуги с description 120–155 | 81 из 82 (`/services/claude-setup` — 169) | 82 из 82 (+`/pricing`) | повторный аудит |
| Сущностей контура с пустыми `title`/`description` | 0 из 78 (post 45, page 5, category 7, city 21) | 0 | `seo_list` |
| Сущностей с пустыми `keywords`, og-полями, `json_ld` | post: og 7, `json_ld` 10, `robots` 1; page: `keywords` 1; category: `keywords` 1, og 1, `json_ld` 1, `robots` 1; city: `robots` 21, `og_image` 21, `twitter_card` 21 | 0; у услуг этих полей нет — исключение с причиной | `seo_list` |
| Нарушений длины в контуре | 10 `seo_title` > 60 у услуг, 1 `seo_description` 169; у постов, страниц, рубрик и городов — 0 | 0 | `seo_list` + `entries_list` |
| Противоречивых пар `robots`/`canonical` и `is_index`/`robots` | canonical равен полю `url` записи у всех 78; расхождение адреса у рубрик и городов (вопрос 4); post 46 — `is_index: false` при `robots: index,follow` | 0 | `seo_list` + сбор HTML |
| Страниц с кластером из прогонов | 0 размеченных | ≥ 8 | карта `design.md` + `entries_show`/файлы |
| URL с in-degree ≤ 2 | 30 (в тексте аудита 29) | ≤ 15 | повторный аудит, граф ссылок |
| URL услуг и постов с `lastmod` | 0 услуг из 82; 43 индексируемых поста из 43 | 82 из 82 и 43 из 43 | `curl` sitemap + `grep lastmod` |
| Рубрики тоньше 800 слов | 7 из 7 | 0 | повторный аудит, `contentWords` |
| Совпадение текста двух рубрик | 0,815 | < 0,6 | повторный аудит, Jaccard по 5-шинглам |
| Коммерческих страниц на кластер «ии агенты для бизнеса» | 6 | 1 | список URL из `design.md` |

Проверки в репозитории: `npm run check:content` (голос и служебные подстановки в файлах), `npm run build` (схемы коллекций и сборка). Проверки вне репозитория: повторный аудит тех же 175 URL по методике `docs/seo/audit-2026-12-05.md` — до возврата скриптов в репозиторий задача 0.3 не закрыта и приёмка идёт по ручному обходу списка P0-страниц.

## Фазы

- **P0** — SEO-контур CMS (батчи по типам сущностей), проверка на P0-страницах и 8 страниц с подтверждённым спросом: `/services/ai-training`, `/services/ai-integration`, `/services/ai-assistants-chatbots`, `/services/ai-solution-architecture/rag-system-architecture` (CMS), `/ai-agents/ai-agent-for-business`, `/ai-agents/ai-agent-implementation`, `/vnedrenie-ii/medicina`, `/vibe-coding/ai-agents-rag-development` (лендинги, репозиторий). Контур идёт первым: он даёт мету и ключи всем страницам сразу и проверяется `seo_list` без сборки.
- **P1** — 10 хабов услуг из бэклога, топ-20 споков по слабости, 5 рубрик блога, посты с каннибализацией, полное заполнение SEO-контура у постов и рубрик, перелинковка P0-страниц.
- **P2** — остальные 14 хабов и 36 споков услуг, остальные посты, 16 лендингов без `seoBlock`, страницы `docs`, города, пагинация, гигиена sitemap, повторный аудит и приёмка.

Обоснование порядка — `design.md`, раздел «Порядок фаз».

## Открытые вопросы

1. **Дата обновления лендингов.** Для `src/content/landings` поле `updated` требует правки схемы (`src/content.config.ts`) — это код вне минимума change. Альтернатива — лендинги остаются без `lastmod`, дата ставится только услугам и постам. Нужно решение человека.
2. **Две рубрики старой тематики** (`/blog/categories/development-maintenance`, `/blog/categories/ecommerce`) и их посты (`php2shell-php-security-update-october-2026`, `sgoreli-sklady-wb-pomoshch-selleram`): снимать с индексации, переносить в ИИ-рубрики или переписывать под новую тематику. Решение продуктовое, не техническое.
3. **SEO-поля услуги в CMS.** У записи коллекции `services` есть только `seo_title` и `seo_description`; `keywords`, `og_*`, `robots`, `canonical`, `json_ld` у записи отсутствуют, а `seo_update` работает с типами `post`, `page`, `category`, `city`. Ключи услуги живут в брифе и в тексте, JSON-LD собирается кодом. Нужно подтверждение платформы: отдельный инструмент для SEO услуг или это остаётся так.
4. **`robots` и `canonical` у городов.** В CMS canonical города указывает на `/cities/<slug>`, а страница отдаётся по `/<slug>` (`src/lib/regions.ts:54-56`), canonical и `robots` строит код (`src/layouts/Layout.astro:60-65`). Решение: привести поле к фактическому адресу или оставить справочным.
5. **URL, ранжирующийся по «консультация по ии»** (позиция 3, прогон 161): в данных прогона страница не названа. До подтверждения закреплять интент за `/consultation` нельзя.
6. **Рост блога после аудита:** в CMS 45 постов, в blog-sitemap 43 индексируемых (плюс пагинация `/blog/page/2..5`), аудит 05.12 знает 38. Перечень и метрики постов, которых нет в аудите, снимаются в фазе 0; числа этого change привязаны к снимку 05.12.
7. **Спрос «аудит автоматизации»** после редиректа `/services/ai-roadmap-consulting/ai-process-audit` → `/consultation/ai-audit`: цель редиректа подтверждена 07.12.2026 и остаётся как есть, но данных прогона по этой фразе в change нет, поэтому сохранился спрос или потерялся — подтвердить нечем.

## Список документов change

- `openspec/changes/seo-rewrite-services-and-posts/.openspec.yaml`
- `openspec/changes/seo-rewrite-services-and-posts/proposal.md`
- `openspec/changes/seo-rewrite-services-and-posts/design.md`
- `openspec/changes/seo-rewrite-services-and-posts/tasks.md`
- `docs/seo/seo-backlog-2026-12-07.md`

Код в рамках этого change меняется только в части `lastmod` услуг (scope E); контент репозитория — только лендинги (scope C). Всё остальное — правки сущностей CMS по `tasks.md`.
