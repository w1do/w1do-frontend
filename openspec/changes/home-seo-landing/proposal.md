# home-seo-landing: SEO-лендинг главной страницы AiCRAFT

## Problem statement

Главная `/` должна отвечать на поисковый интент «ИИ-агенты для бизнеса»: что такое агент, какие задачи он закрывает, как внедряется, сколько стоит и как выбрать подрядчика. До изменения главная описывала агентство общими блоками. Этот change переводит главную на SEO-структуру и тексты из `copy.md`.

## Goals and non-goals

**Goals**

- Переписать тексты главной под поисковый запрос «ИИ-агенты для бизнеса» и связанные интенты (по `copy.md`).
- Обновить `pageSeo["/"]` в `src/lib/seo.ts`: title ≤ 60 символов, description ≤ 160 символов.
- Зафиксировать порядок секций главной и props, которые получает каждый компонент в `src/pages/index.astro`.
- Сделать FAQ главной согласованным с реально рендерящимся набором: `HOME_ORIGINAL_FAQS`, 19 вопросов.
- Очистить брендовые подстановки «W1DO» / «W1DO DIGITAL» в структурированных данных (JSON-LD); URL и `sameAs` не меняются.
- Сохранить `Segments` на главной с содержанием «Сценарии» через props (`subTitle`, `title`, `description`, `items`), не меняя сам компонент.

**Non-goals**

- Правки стилей и конфигурации сверх нужного для текстов и новых секций.
- Новые компоненты и новый CSS: все блоки собраны из существующих компонентов, их props и ветки `homeOriginal`.
- Кейсы с новыми цифрами: в текстах используются только четыре числа из отзывов клиентов; факты без источника помечены `[НУЖНЫ ДАННЫЕ]` и не публикуются.
- Изменения шапки и подвала (кроме текста описания в подвале, уже обновлённого).

## Current architecture analysis

Факты взяты из репозитория (проверено чтением файлов):

- `src/pages/index.astro` — порядок секций: Hero; AudienceDirections (`src/components/segments/AudienceDirections.astro`) и ExpertiseVideos (`src/components/ExpertiseVideos.astro`) с `slot="after-hero"`; Feature (`homeOriginal`, H2 через prop `title`); Segments (`src/components/Segments.astro`, props `subTitle`, `title`, `description`, `items`); About (`homeOriginal`); MediaResources (`src/components/media/MediaResources.astro`); Services (`homeOriginal`); Pricing (`homeOriginal`); Choose (`homeOriginal`); Awards; IntroVideo; Projects (`src/components/projects/Projects.astro`); Process; Testimonials; Faqs (`homeOriginal`); Blog (`src/components/blog/Blog.astro`); Cta (`homeOriginal`); Footer (`src/components/shared/Footer.astro`). Header — `src/components/shared/Header.astro`.
- `homeOriginal`-ветка есть у компонентов: Feature, About, Services, Pricing, Choose, Awards, IntroVideo, Projects, Process, Testimonials, Faqs, Cta.
- `src/components/Segments.astro` — опциональные props `subTitle`, `title`, `description`, `items` (тип `Segment`). Без props работает дефолт для `/pricing`. На главной передаются четыре карточки: «Продажи» (featured), «Поддержка», «Back-office и документы», «Аналитика и внутренние процессы».
- `src/components/Choose.astro` — на главной передаются props: `subTitle` «ИИ-агенты для продаж», `title` «Как агент работает в воронке продаж», `benefit1Title` «Что агент делает сам», `benefit2Title` «Когда передаёт человеку», `priceValue` «5 000» (рендерится «от 5 000 ₽»).
- `src/components/Feature.astro` — в `homeOriginal` содержит список (не таблицу) сравнения: «Нейросеть, чат-бот, ИИ-ассистент и ИИ-агент»; блоки «Из чего состоит агент» и «Какие системы связать?».
- `src/lib/seo.ts` — `pageSeo["/"]`: title «ИИ-агенты для бизнеса: внедрение под ключ | AiCRAFT» (51 символ), description 125 символов.
- `src/lib/home-faqs.ts` — `HOME_ORIGINAL_FAQS` содержит 19 вопросов; главная передаёт его в `Faqs` как `customFaqs`.
- `src/lib/brand.ts` — `brandName()` и `brandStructuredData()`. `src/components/shared/JsonLd.astro` подставляет «AiCRAFT» вместо «W1DO» и «W1DO DIGITAL»; «W1DO» остаётся только в URL, e-mail, `sameAs` и `@id`.
- Удалены и в документах не упоминаются как существующие: `AgentDefinition.astro`, `AgentScenarios.astro`, `ContractorChoice.astro`.
- `src/lib/pricing.ts` — `STARTING_PROJECT_PRICE = 5000`, `STARTING_CONSULTATION_PRICE = 2500`, три пакета.
- Маршруты `/ai-agents*` существуют: `src/pages/[...cluster].astro`, `src/content/landings/ai-agents/*.md`.

## Решения

1. **H1 главной**: «ИИ-агенты для бизнеса: разработка, внедрение и сопровождение под ключ». Передаётся в `Hero` через `title`.
2. **Новых компонентов и CSS нет.** Блоки из `copy.md` собраны из существующих компонентов, их props и ветки `homeOriginal`. Тексты, которые не умещаются в props, остаются в `copy.md` и помечаются как не опубликованные.
3. **Раздел 3 (сравнение)** выведен списком в `Feature` (`homeOriginal`), таблицы на главной нет.
4. **Раздел 4 (задачи по направлениям)** выведен в `Segments` через props `items`: четыре карточки с метриками пилота.
5. **Раздел 5 («ИИ-агенты для продаж»)** выведен в `Choose` через props `subTitle`, `title`, `benefit1Title`, `benefit2Title`, `priceValue`.
6. **Разделы 6 и 11 (готовые агенты или под процесс; чек-лист подрядчика)** выведены в FAQ (`Faqs`, `HOME_ORIGINAL_FAQS`).
7. **FAQ**: 19 вопросов в `HOME_ORIGINAL_FAQS`. Вопросы о готовом агенте и выборе подрядчика и об обучении сотрудников входят в набор.
8. **H2 секции `Feature`** на главной: «Нейросеть, чат-бот, ИИ-ассистент и ИИ-агент» (блоки «Из чего состоит агент», «Какие системы связать?»).
9. **Кейсы**: четыре числа из отзывов (80%, в три раза, 2 дня → 5 минут, +40%) подтверждены по `Testimonials`. Прочие цифры не используются.
10. **«100+ ИИ-систем»** подтверждено: значение присутствует в Hero, About и Awards сайта.
11. **Срок ответа «один рабочий день»** удалён как неподтверждённый.
12. **Модели ИИ**: YandexGPT, GigaChat и локальные модели — кандидаты на подбор, а не заявленный стек. Реально используемые в проектах модели — Gemini, Claude, DeepSeek.
13. **Бренд**: JSON-LD очищается через `brandStructuredData`; URL и `sameAs` не меняются.
14. **Голос текстов**: публичные тексты от имени команды («мы», «команда AiCRAFT»); «я» и «мой» не используются.

## Итоговая структура главной (порядок секций)

1. Header; Hero (H1, description, три факта первого экрана).
2. AudienceDirections, ExpertiseVideos (после Hero, существующие).
3. Feature — H2 «Нейросеть, чат-бот, ИИ-ассистент и ИИ-агент», сравнение списком.
4. Segments — «Какие задачи закрывают ИИ-агенты для автоматизации бизнеса», четыре направления.
5. About — «Почему AiCRAFT».
6. MediaResources.
7. Services — «Готовые ИИ-агенты или разработка под процесс».
8. Pricing — цены и формат покупки.
9. Choose — «ИИ-агенты для продаж».
10. Awards — цифра «100+ ИИ-систем».
11. IntroVideo, Projects, Process (этапы внедрения), Testimonials (кейсы с цитатами).
12. Faqs — `HOME_ORIGINAL_FAQS`, 19 вопросов.
13. Blog, Cta — финальный блок с формой.
14. Footer.

## Список изменённых файлов

Документы этого change:

- `openspec/changes/home-seo-landing/copy.md`
- `openspec/changes/home-seo-landing/proposal.md`
- `openspec/changes/home-seo-landing/tasks.md`

Код (реализация уже в репозитории, документы фиксируют её):

- `src/pages/index.astro`
- `src/lib/seo.ts`
- `src/lib/home-faqs.ts`
- `src/lib/brand.ts`
- `src/components/shared/JsonLd.astro`
- `src/components/Feature.astro`, `Segments.astro`, `Choose.astro`, `Faqs.astro`, `About.astro`, `Services.astro`, `Pricing.astro`, `Awards.astro`, `IntroVideo.astro`, `Projects.astro`, `Process.astro`, `Testimonials.astro`, `Cta.astro` (ветка `homeOriginal`, только props и тексты)
- `src/components/media/MediaResources.astro`, `src/components/blog/Blog.astro`, `src/components/segments/AudienceDirections.astro`, `src/components/projects/Projects.astro`, `src/components/shared/Footer.astro`, `src/components/shared/Header.astro`, `src/components/ExpertiseVideos.astro`, `src/components/Segments.astro` — пути из импортов `src/pages/index.astro`.

Точный список сверяется с `git status --short` перед отчётом.
