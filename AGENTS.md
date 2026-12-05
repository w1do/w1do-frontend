# AGENTS.md

Сайт AiCRAFT (агентство ИИ-разработки) на Astro 6: SSR через `@astrojs/node`, React-острова для интерактива, контент в `src/content`, компоненты в `src/components`, стили в `src/styles`, утилиты в `src/lib`.

## Структура

- `src/pages` — маршруты (`.astro`, API, sitemap и `llms.txt`).
- `src/layouts` — общие обёртки страниц (`Layout.astro`, `ServiceLayout.astro`, `BlogLayout.astro` и др.).
- `src/components` — компоненты по подкаталогам (`chat/`, `contact/`, `shared/`, `services/` и др.).
- `src/content` — контентные коллекции (`landings`, `services`); схема в `src/content.config.ts`.
- `src/styles` — CSS: `custom.css`, `sections.css` (ширина и центрирование секций), `ai-chat.css`, сторонние бандлы.
- `src/lib` — серверные и общие утилиты: SEO, брендинг, цены, чат, контакты.
- `src/hooks` — React-хуки для островов (`useAiChat`, `useContactForm`).
- `src/assets` — SVG и изображения, которые подключаются через `src`.

## Команды

- `npm run dev` — dev-сервер (`astro dev`).
- `npm run build` — проверка контента (`scripts/check-content.mjs`), затем `astro build`.
- `npm run check:content` — только проверка контента, без сборки.
- `npm run preview` — локальный просмотр собранного сайта (`astro preview`).

## Компоненты

- Перед любой вёрсткой или правкой UI сверься с картой компонентов: [`docs/components.md`](docs/components.md).
- Если подходящий компонент есть, используй его через пропсы. Не создавай дубль.
- Новый компонент создавай только если в карте подходящего нет.
- Компоненты делай переиспользуемыми: SEO, тексты, настройки и ссылки передавай через пропсы, а не хардкодь.
- После создания компонента сразу добавь его в `docs/components.md` (путь, назначение, пропсы, пример, статус). Задача не завершена без записи в карте.
- Карта не дублируется сюда: источник правды — `docs/components.md`.
- Компоненты лежат в `src/components` по существующим подкаталогам, а не рядом со страницами.
- Секция на общей сетке — только через `shared/Section.astro`. Не задавай локальный `max-width`, не создавай свой `.container` и не пиши inline `style="padding…"`: ширину держит `src/styles/sections.css`.
- SEO-текст внизу страницы — только через `shared/SeoBlock.astro` (текст слотом; ключи не передаются пропсом, `keys` удалён). Типографику текста задаёт `shared/ProseText.astro`. `SeoText.astro` удалён, не используй его.
- SEO-данные передаются пропсами (`schema`, `title`, `description`, `breadcrumbItems` для хлебных крошек) и не хардкодятся в компонентах.
- Контент берётся из `src/content` или передаётся пропсами, а не вписывается в разметку.

## Контент и SEO

- Тексты страниц и коллекций живут в `src/content`.
- SEO-блок внизу страницы выводи через `shared/SeoBlock.astro`: на статических страницах — inline в разметке; на хабах — текст в markdown-теле и `seoBlock: { titleId, keys }` во frontmatter (ключи в frontmatter нужны для покрытия текстом, в DOM не выводятся).
- Ключевые фразы и объёмы бери из research-panel (проект W1DO, `project_id` 1, w1do.ru), не выдумывай. Метки ключей — строчными буквами; в тексте блока соблюдай стиль сайта.
- Факты в SEO-тексте (цены, сроки, гарантии) — только те, что уже опубликованы на сайте.
- Метаданные страниц — через `src/lib/seo.ts` (`pageSeo`, `DEFAULT_OG_IMAGE`).
- JSON-LD выводится через `src/components/shared/JsonLd.astro`, передаётся пропсом `schema`.
- Хлебные крошки выводятся через `src/components/shared/Breadcrumbs.astro` (пропс `breadcrumbItems`).

## Проверка

- Перед сдачей запускай `npm run build`: он проверяет контент и собирает сайт.
- Не оставляй неиспользуемых компонентов без записи в `docs/components.md`.
