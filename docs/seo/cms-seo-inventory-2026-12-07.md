# SEO-инвентаризация CMS W1DO — 2026-12-07

Срез снят только чтением через MCP `cms-string` (ключ проекта W1DO, `01m15zc30ghk21dmk2a4ph5wkg`).
Использованы: `seo_list` (post/page/category/city, per_page=100, курсор из `meta`), `posts_list`,
`pages_list`, `categories_list`, `cities_list`, `collections_list`, `collections_show`,
`entries_list`, `entries_show`, `url_settings_show`, `mcp_capabilities`.
Ни один `seo_update` / `entries_update` / `posts_update` не вызывался.

Адресные сегменты (`url_settings_show`): post → `blog`, page → `docs`, category → `categories`, city → `cities`.

Источники чисел: `seo_list` для постов отдал 45 строк при `next_cursor: null`; `posts_list` — 45 постов
(25 + 25 по курсору), у всех 45 есть блок `seo`. `pages_list` — 5 страниц, `seo_list` (page) — 5 строк.
`categories_list` — 7 категорий, `seo_list` (category) — 7 строк. `cities_list` (enabled=true) — 21 город,
`seo_list` (city) — 21 строка. Коллекция `services` — 90 записей (`entries_list` total=90: 28 hub + 62 spoke).

## 1. Сводная таблица

Пустое = `null`, пустая строка или пустой объект. «Пусто og_*» — пусто хотя бы одно из
og_title / og_description / og_image / twitter_card.

| тип | всего | пусто title | пусто description | пусто keywords | пусто og_* | пусто json_ld | полностью заполнено |
|---|---|---|---|---|---|---|---|
| post | 45 | 0 | 0 | 0 | 7 | 10 | 34 |
| page | 5 | 0 | 0 | 1 | 0 | 0 | 4 |
| category | 7 | 0 | 0 | 1 | 1 | 1 | 6 |
| city | 21 | 0 | 0 | 0 | 21 | 0 | 0 |
| service (только title + description) | 90 | 0 | 0 | нет поля | нет поля | нет поля | 0 |

То же подробнее по отдельным полям SEO (пусто, штук):

| тип | title | description | keywords | canonical | robots | og_title | og_description | og_image | twitter_card | json_ld | пусто хотя бы одно |
|---|---|---|---|---|---|---|---|---|---|---|---|
| post | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 4 | 4 | 10 | 11 |
| page | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| category | 0 | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| city | 0 | 0 | 0 | 0 | 21 | 0 | 0 | 21 | 21 | 0 | 21 |

Вывод по заполненности: посты почти в порядке (34 из 45 без единой дырки), страницы и категории — по одной
проблемной записи, города заполнены частично и однотипно (нет robots, og_image, twitter_card ни у одного
из 21), услуги SEO-полей не имеют вовсе.

## 1.1 post — 45 записей

Колонки: id | заголовок | адрес | статус | пустые поля SEO | длина title/description.

| id | заголовок | адрес | статус | пустые поля SEO | title/desc, символов |
|---|---|---|---|---|---|
| 89 | Бесплатные нейросети: с чего начать обучение | /blog/ai-career/besplatnye-neyroseti | published | — | 54/147 |
| 88 | Что такое ИИ-ассистент и чем он отличается от ИИ-агента | /blog/ai-agents/ii-assistent-vs-ii-agent | published | — | 59/149 |
| 87 | Курсы по ИИ бесплатно: что реально освоить и где граница | /blog/ai-career/kursy-po-ii-besplatno | published | — | 52/141 |
| 86 | Искусственный интеллект: что это, виды, модели и применение в бизнесе | /blog/ai-implementation/iskusstvennyj-intellekt | published | — | 60/140 |
| 85 | Внедрение искусственного интеллекта в бизнес: полное руководство | /blog/ai-implementation/vnedrenie-iskusstvennogo-intellekta-v-biznes | published | — | 54/119 |
| 84 | Какой ИИ лучше для работы в России: доступность и русскоязычные сценарии | /blog/ai-implementation/kakoy-ii-luchshe-dlya-raboty-v-rossii-dostupnost-i-russkoyazychnye-stsenarii | published | og_image | 34/137 |
| 58 | PHP2Shell: уязвимости PHP, обновление и обслуживание сайта | /blog/development-maintenance/php2shell-php-security-update-october-2026 | published | robots, og_title, og_description, twitter_card, json_ld | 46/141 |
| 57 | ИИ-агенты и сайты | /blog/ai-agents/ai-agents-and-websites | published | og_image, json_ld | 45/141 |
| 56 | Голосовой бот | /blog/business-automation/golosovoy-bot-dlya-biznesa | published | twitter_card, json_ld | 53/125 |
| 55 | Закон об ИИ | /blog/business-automation/zakon-ob-ii-v-rossii | published | og_image, json_ld | 55/131 |
| 54 | Локальные нейросети | /blog/business-automation/lokalnye-neyroseti | draft | twitter_card, json_ld | 46/138 |
| 53 | Резервное копирование Docker | /blog/ai-development/rezervnoe-kopirovanie-docker | published | json_ld | 56/131 |
| 52 | Бесплатная нейросеть | /blog/business-automation/besplatnaya-neyroset-dlya-biznesa | published | json_ld | 49/143 |
| 51 | RAG-система для компании | /blog/business-automation/rag-sistema-dlya-kompanii | published | json_ld | 54/128 |
| 50 | Что такое MCP | /blog/ai-agents/chto-takoe-mcp | published | og_image, twitter_card, json_ld | 57/129 |
| 49 | MCP-сервер для 1С | /blog/business-automation/mcp-server-dlya-1s | published | json_ld | 49/126 |
| 47 | Бесплатные ИИ-агенты | /blog/ai-agents/besplatnye-ii-agenty | published | — | 57/139 |
| 46 | ИИ для бухгалтера | /blog/business-automation/ii-dlya-buhgaltera | published | — | 49/137 |
| 44 | ИИ-агенты для бизнеса | /blog/ai-agents/ai-agents-for-business | published | — | 42/138 |
| 43 | Локальные ИИ-агенты | /blog/ai-agents/lokalnye-ii-agenty | published | — | 56/133 |
| 42 | Какие процессы в бизнесе закрывают ИИ-агенты в 2026 году | /blog/business-automation/ai-agents-business-processes-2026 | published | — | 54/140 |
| 41 | ИИ-агенты для бизнеса: что изменилось в октябре 2026 и какие процессы можно автоматизировать | /blog/business-automation/ai-agents-business-news-october-2026 | published | — | 51/135 |
| 34 | Как я научил локальные модели писать структурированный код и перестал платить $200 за Claude Code | /blog/ai-development/local-models-structured-code-preference-memory | published | — | 57/127 |
| 33 | Как внедрить ИИ в бизнес-процессы: план для компании | /blog/ai-implementation/how-to-implement-ai-in-business-processes | published | — | 54/136 |
| 32 | Claude Code заблокировал мой аккаунт: опыт и альтернативы | /blog/ai-development/claude-code-account-blocked-five-projects | published | — | 58/137 |
| 31 | Vibe coding и AI-инженерия: от прототипа к рабочему MVP | /blog/ai-development/vibe-coding-prototyping-ai-engineering | published | — | 39/129 |
| 30 | Пожар на складе WB: как селлеру восстановить продажи | /blog/ecommerce/sgoreli-sklady-wb-pomoshch-selleram | published | — | 60/126 |
| 29 | Как заказать ИИ-агента: подготовка задачи, ТЗ и приёмка | /blog/ai-implementation/how-to-order-ai-agent | published | — | 52/137 |
| 28 | Как обучить нейросеть на своих данных: RAG, дообучение и своя модель | /blog/ai-implementation/how-to-create-and-train-your-own-ai | published | — | 55/149 |
| 27 | Разработчик ИИ-агентов: как выбрать подрядчика и что спросить до договора | /blog/ai-implementation/how-to-choose-ai-agent-developer | published | — | 56/138 |
| 26 | Codex или ChatGPT для бизнеса: как выбрать инструмент | /blog/ai-development/codex-vs-chatgpt-for-business | published | — | 54/137 |
| 25 | MVP на Astro и Directus: разработка с AI-помощником | /blog/ai-development/astro-directus-claude | published | — | 50/128 |
| 24 | Специалист по ИИ: профессии, навыки и путь в разработку | /blog/ai-career/ai-specialist-profession | published | — | 49/129 |
| 23 | ИИ в разработке и автоматизации: план внедрения | /blog/business-automation/ai-in-development-automation | published | — | 44/117 |
| 22 | Разработчик ИИ с Claude: навыки, задачи и практика | /blog/ai-career/ai-developer-claude | published | — | 49/111 |
| 21 | AI-агент и ChatGPT: в чём разница для бизнеса | /blog/ai-agents/ai-agents-vs-chatgpt | published | — | 56/131 |
| 20 | AI-агенты для малого бизнеса: с чего начать внедрение | /blog/business-automation/ai-agents-for-small-business | published | — | 44/113 |
| 19 | Разработчик ИИ-агентов: задачи, этапы и результат работы | /blog/ai-career/ai-agents-developer | published | — | 57/116 |
| 18 | AI-агенты без кода: возможности и ограничения no-code | /blog/ai-development/ai-agent-no-code-platforms | published | — | 54/142 |
| 17 | AI-агент для продаж: CRM, лиды и контроль результата | /blog/ai-agents/ai-agent-for-sales | published | — | 52/135 |
| 16 | AI-агент для бизнеса: задачи, стоимость и окупаемость | /blog/ai-agents/ai-agent-for-business | published | — | 50/130 |
| 15 | Инженерия ИИ-агентов: архитектура, инструменты и контроль | /blog/ai-agents/engineering | published | — | 57/141 |
| 14 | Разработка AI-агентов под ключ: этапы и стоимость | /blog/ai-implementation/ai-agent-development-turnkey | published | — | 44/135 |
| 13 | Ошибки при разработке AI-агентов: проверка до запуска | /blog/ai-implementation/ai-agent-development-mistakes | published | — | 55/140 |
| 12 | AI-агент для поддержки клиентов: сценарии и внедрение | /blog/ai-agents/ai-agent-customer-support | published | — | 56/122 |

## 1.2 page — 5 записей (все служебные документы в /docs)

| id | заголовок | адрес | пустые поля SEO | robots | title/desc, символов |
|---|---|---|---|---|---|
| 20 | Cookie-файлы и аналитика W1DO | /docs/cookies | — | noindex,follow | 37/138 |
| 16 | Политика обработки персональных данных W1DO | /docs/privacy-policy | — | noindex,follow | 45/135 |
| 17 | Согласие на обработку персональных данных | /docs/personal-data-consent | — | noindex,follow | 48/118 |
| 18 | Публичная оферта на оказание услуг | /docs/public-offer | — | noindex,follow | 46/133 |
| 19 | Условия использования сайта W1DO | /docs/user-agreement | keywords | noindex,follow | 34/134 |

Все 5 страниц: canonical совпадает с собственным адресом, json_ld заполнен (`@type: WebPage`), og_image общий
`https://w1do.ru/images/og/agentic-ai.jpg` у всех пяти. `noindex,follow` здесь осознанный: это юридические
документы, у всех `is_index: false`.

## 1.3 category — 7 записей

| id | название | адрес | пустые поля SEO | robots | title, символов |
|---|---|---|---|---|---|
| 4 | ИИ-агенты | /categories/ai-agents | — | index,follow | 37 |
| 5 | Внедрение ИИ | /categories/ai-implementation | — | index,follow | 50 |
| 6 | Разработка с ИИ | /categories/ai-development | — | index,follow | 54 |
| 7 | Профессии и навыки в ИИ | /categories/ai-career | — | index,follow | 38 |
| 8 | Автоматизация бизнеса | /categories/business-automation | — | index,follow | 41 |
| 9 | Электронная коммерция | /categories/ecommerce | — | index,follow | 52 |
| 18 | Разработка и обслуживание | /categories/development-maintenance | keywords, robots, og_title, og_description, og_image, twitter_card, json_ld | — | 47 |

## 1.4 city — 21 запись (все включённые города)

У всех 21 одинаковая картина: пусты `robots`, `og_image`, `twitter_card`; заполнены title, description,
keywords, canonical (self), og_title, og_description, json_ld (`@type: Service`, `areaServed.City`).
title 44–57 символов, description 142–155 символов — в лимиты укладываются.

| id | город | адрес | пустые поля SEO |
|---|---|---|---|
| 590 | Москва | /cities/moscow | robots, og_image, twitter_card |
| 571 | Санкт-Петербург | /cities/saint_petersburg | robots, og_image, twitter_card |
| 719 | Новосибирск | /cities/novosibirsk | robots, og_image, twitter_card |
| 886 | Екатеринбург | /cities/yekaterinburg | robots, og_image, twitter_card |
| 126 | Казань | /cities/kazan | robots, og_image, twitter_card |
| 701 | Нижний Новгород | /cities/nizhny_novgorod | robots, og_image, twitter_card |
| 1042 | Челябинск | /cities/chelyabinsk | robots, og_image, twitter_card |
| 215 | Красноярск | /cities/krasnoyarsk | robots, og_image, twitter_card |
| 833 | Самара | /cities/samara | robots, og_image, twitter_card |
| 11 | Уфа | /cities/ufa | robots, og_image, twitter_card |
| 808 | Ростов-на-Дону | /cities/rostov_on_don | robots, og_image, twitter_card |
| 733 | Омск | /cities/omsk | robots, og_image, twitter_card |
| 175 | Краснодар | /cities/krasnodar | robots, og_image, twitter_card |
| 375 | Воронеж | /cities/voronezh | robots, og_image, twitter_card |
| 769 | Пермь | /cities/perm | robots, og_image, twitter_card |
| 341 | Волгоград | /cities/volgograd | robots, og_image, twitter_card |
| 854 | Саратов | /cities/saratov | robots, og_image, twitter_card |
| 1007 | Тюмень | /cities/tyumen | robots, og_image, twitter_card |
| 407 | Иркутск | /cities/irkutsk | robots, og_image, twitter_card |
| 244 | Владивосток | /cities/vladivostok | robots, og_image, twitter_card |
| 739 | Оренбург | /cities/orenburg | robots, og_image, twitter_card |

## 2. Услуги — 90 записей, SEO есть, но урезанное

Коллекция `services` (id 11, url_segment `services`, 27 полей) **не содержит ни одного SEO-поля**:
в `collections_show` нет `seo_title`, `meta_description`, `keywords`, `canonical`, `robots`, `og_*`,
`twitter_card`, `json_ld`. Ближайшее к SEO в самой записи — `description` («Краткое описание услуги для
карточек и поисковых систем»), `excerpt` и `tags_json` («JSON-массив поисковых фраз»).

При этом `entries_show` / `entries_list` отдают у записи **два отдельных корневых ключа вне `values`**:
`seo_title` и `seo_description`. То есть SEO услуги в CMS есть, но оно урезано до двух полей и живёт не в
контейнере `seo`, как у постов и страниц, а на уровне записи.

Проверено на `entries_show`/`entries_list`:
- hub `260` «Настройка Claude Code» (/services/claude-setup): `seo_title` 61 символ,
  `seo_description` 169 символов;
- hub `248` «Резервное копирование и перенос проектов»: 63 / 126;
- spoke `159` «Услуги автоматизации с ИИ»: 46 / 141;
- spoke `158` «Внедрение ИИ-агента в бизнес»: 40 / 146.

Чем правится: только `entries_update` (`values` не затрагиваются, `seo_title`/`seo_description` — поля записи).
Инструменты `seo_list` / `seo_show` / `seo_update` **не поддерживают тип `service`** — в схеме `type` строго
`post|page|category|city`. Значит, канонический SEO-контур CMS услуги не покрывает, и проверить/заполнить их
через `seo_*` нельзя.

Итог по услугам: 90 из 90 записей имеют непустые `seo_title` и `seo_description`; `keywords`, `canonical`,
`robots`, `og_*`, `twitter_card`, `json_ld` у услуг отсутствуют как поля — 90 из 90 «пустые» в смысле
«не существует».

| id | услуга | тип | адрес | seo_title, символов | seo_description, символов |
|---|---|---|---|---|---|
| 260 | Настройка Claude Code | hub | /services/claude-setup | 61 | 169 |
| 248 | Резервное копирование и перенос проектов | hub | /services/backup-migration | 63 | 126 |
| 243 | Поддержка сайтов | hub | /services/web-support | 50 | 127 |
| 240 | Разработка сайтов | hub | /services/web-development | 48 | 119 |
| 237 | Вайб-кодинг и MLOps | hub | /services/vibe-coding | 55 | 138 |
| 235 | Анализ звонков | hub | /services/speech-recognition-analysis | 55 | 137 |
| 229 | Платежные системы | hub | /services/payment-integration | 51 | 128 |
| 226 | Настройка n8n | hub | /services/n8n-automation | 61 | 137 |
| 223 | Прототипы и MVP | hub | /services/mvp-prototyping | 49 | 134 |
| 219 | Мобильные приложения | hub | /services/mobile-apps | 59 | 132 |
| 216 | Low-code сайты с AI | hub | /services/low-code-claude | 54 | 144 |
| 214 | Деплой и инфраструктура | hub | /services/infrastructure-dokploy | 59 | 123 |
| 210 | Верстка HTML/CSS | hub | /services/html-layout | 57 | 142 |
| 208 | Настройка Directus | hub | /services/directus-setup | 52 | 123 |
| 204 | Консультация по ИИ | hub | /services/consultation | 37 | 122 |
| 199 | Рефакторинг и оптимизация | hub | /services/code-refactoring | 52 | 142 |
| 196 | Обучение работе с ИИ | hub | /services/ai-workshops-education | 44 | 140 |
| 192 | AI Видеоаналитика | hub | /services/ai-video-surveillance | 49 | 142 |
| 190 | Обучение ИИ | hub | /services/ai-training | 61 | 133 |
| 186 | Проектирование и разработка AI-систем | hub | /services/ai-solution-architecture | 48 | 151 |
| 184 | AI Консалтинг и Roadmap | hub | /services/ai-roadmap-consulting | 50 | 144 |
| 180 | AI Маркетинг | hub | /services/ai-marketing-content | 50 | 148 |
| 178 | Внедрение ИИ в бизнес | hub | /services/ai-integration | 56 | 153 |
| 175 | Интеграция с 1С и CRM | hub | /services/ai-integration-1c-crm | 48 | 138 |
| 171 | Парсинг и сбор данных | hub | /services/ai-data-scraping | 45 | 145 |
| 169 | ИИ агенты для Авито | hub | /services/ai-bot-avito | 53 | 127 |
| 163 | Разработка ИИ-ассистентов для бизнеса | hub | /services/ai-assistants-chatbots | 47 | 151 |
| 162 | ИИ агенты для бизнеса | hub | /services/ai-agent-development | 49 | 134 |
| 245 | Техническая поддержка сайта | spoke | /services/web-support/website-technical-support | 58 | 125 |
| 242 | Разработка сайта под ключ | spoke | /services/web-development/website-development-turnkey | 57 | 131 |
| 239 | Вайб-кодинг прототипов | spoke | /services/vibe-coding/vibe-coding-prototyping | 46 | 141 |
| 234 | Расшифровка звонков с помощью ИИ | spoke | /services/speech-recognition-analysis/call-transcription | 52 | 116 |
| 230 | Подключение онлайн-эквайринга | spoke | /services/payment-integration/online-acquiring | 62 | 138 |
| 227 | Настройка n8n на своём сервере | spoke | /services/n8n-automation/n8n-self-hosted-setup | 56 | 134 |
| 222 | AI-прототип для проверки идеи | spoke | /services/mvp-prototyping/ai-prototype | 51 | 128 |
| 220 | Разработка приложения для iOS и Android | spoke | /services/mobile-apps/ios-android-app-development | 58 | 137 |
| 217 | Low-code лендинг с AI | spoke | /services/low-code-claude/low-code-landing | 55 | 121 |
| 213 | Установка Dokploy на VPS | spoke | /services/infrastructure-dokploy/dokploy-vps-setup | 52 | 125 |
| 209 | Верстка сайта из Figma | spoke | /services/html-layout/figma-to-html | 59 | 118 |
| 207 | Развёртывание Directus на сервере | spoke | /services/directus-setup/directus-deployment | 52 | 136 |
| 202 | Консультация по внедрению нейросетей | spoke | /services/consultation/ai-implementation-consulting | 55 | 144 |
| 198 | Аудит кода и технического долга | spoke | /services/code-refactoring/code-audit | 49 | 143 |
| 195 | Корпоративный AI-воркшоп | spoke | /services/ai-workshops-education/corporate-ai-workshop | 56 | 138 |
| 193 | Распознавание объектов на видео | spoke | /services/ai-video-surveillance/object-detection | 49 | 137 |
| 188 | Обучение нейросети под задачу | spoke | /services/ai-training/custom-model-training | 50 | 143 |
| 187 | Проектирование RAG-систем | spoke | /services/ai-solution-architecture/rag-system-architecture | 60 | 143 |
| 183 | Аудит процессов для внедрения ИИ | spoke | /services/ai-roadmap-consulting/ai-process-audit | 52 | 142 |
| 179 | Генерация маркетингового контента с ИИ | spoke | /services/ai-marketing-content/ai-content-generation | 48 | 150 |
| 176 | Аудит процессов для внедрения ИИ | spoke | /services/ai-integration/ai-process-audit | 36 | 140 |
| 173 | Обработка документов для 1С с ИИ | spoke | /services/ai-integration-1c-crm/ai-document-processing-1c | 52 | 136 |
| 170 | Мониторинг цен конкурентов | spoke | /services/ai-data-scraping/competitor-price-monitoring | 50 | 144 |
| 167 | Бот-автоответчик для Авито | spoke | /services/ai-bot-avito/avito-auto-reply-bot | 36 | 133 |
| 165 | Чат-бот для Telegram под ключ | spoke | /services/ai-assistants-chatbots/telegram-chatbot | 48 | 140 |
| 160 | Разработка ИИ под ключ | spoke | /services/ai-agent-development/ai-development | 39 | 126 |
| 244 | Оптимизация скорости сайта | spoke | /services/web-support/website-speed-optimization | 45 | 125 |
| 241 | Разработка веб-приложений | spoke | /services/web-development/web-app-development | 57 | 130 |
| 238 | MLOps: развёртывание и мониторинг моделей | spoke | /services/vibe-coding/mlops-model-deployment | 67 | 124 |
| 233 | Контроль качества звонков с ИИ | spoke | /services/speech-recognition-analysis/call-quality-analysis | 53 | 136 |
| 231 | Интеграция рекуррентных платежей | spoke | /services/payment-integration/recurring-payments | 53 | 124 |
| 228 | Интеграция сервисов через n8n | spoke | /services/n8n-automation/n8n-service-integration | 45 | 126 |
| 225 | MVP для стартапа | spoke | /services/mvp-prototyping/startup-mvp | 44 | 129 |
| 221 | Разработка MVP мобильного приложения | spoke | /services/mobile-apps/mobile-app-mvp-development | 64 | 134 |
| 218 | Сайт на Webflow с AI | spoke | /services/low-code-claude/webflow-website | 54 | 139 |
| 212 | Настройка CI/CD в Dokploy | spoke | /services/infrastructure-dokploy/dokploy-cicd | 55 | 134 |
| 211 | Адаптивная HTML-верстка | spoke | /services/html-layout/responsive-html-layout | 61 | 128 |
| 206 | Настройка API и прав доступа Directus | spoke | /services/directus-setup/directus-api-rbac | 63 | 139 |
| 203 | Подбор ИИ-инструментов и моделей | spoke | /services/consultation/ai-tools-selection | 54 | 143 |
| 201 | Оптимизация производительности приложения | spoke | /services/code-refactoring/performance-optimization | 51 | 140 |
| 197 | Обучение промпт-инжинирингу | spoke | /services/ai-workshops-education/prompt-engineering-training | 49 | 135 |
| 194 | Контроль безопасности на производстве | spoke | /services/ai-video-surveillance/workplace-safety-monitoring | 53 | 145 |
| 191 | Дообучение локальных моделей | spoke | /services/ai-training/llm-fine-tuning | 57 | 137 |
| 185 | Разработка AI-агентов | spoke | /services/ai-solution-architecture/ai-agent-development | 48 | 150 |
| 182 | AI Roadmap внедрения | spoke | /services/ai-roadmap-consulting/ai-implementation-roadmap | 50 | 144 |
| 181 | Автопостинг в соцсетях с ИИ | spoke | /services/ai-marketing-content/social-media-autoposting | 61 | 138 |
| 177 | Кастомные ИИ-агенты для бизнеса | spoke | /services/ai-integration/custom-ai-agents | 46 | 152 |
| 174 | ИИ-ассистент для CRM | spoke | /services/ai-integration-1c-crm/crm-ai-assistant | 48 | 141 |
| 172 | Парсинг данных маркетплейсов | spoke | /services/ai-data-scraping/marketplace-data-scraping | 46 | 135 |
| 168 | Интеграция Авито с CRM | spoke | /services/ai-bot-avito/avito-crm-integration | 52 | 137 |
| 166 | Чат-бот для сайта на базе ИИ | spoke | /services/ai-assistants-chatbots/website-chatbot | 41 | 140 |
| 161 | Разработка AI-решений на базе LLM | spoke | /services/ai-agent-development/ai-solutions-development | 41 | 131 |
| 236 | Разработка с ИИ-ассистентом | spoke | /services/vibe-coding/ai-pair-programming | 56 | 137 |
| 232 | Интеграция Stripe | spoke | /services/payment-integration/stripe-integration | 56 | 130 |
| 224 | Запуск MVP-продукта | spoke | /services/mvp-prototyping/mvp-product-launch | 54 | 136 |
| 215 | Веб-приложение на Bubble | spoke | /services/low-code-claude/bubble-web-app | 59 | 142 |
| 205 | Онлайн-консультация по ИИ | spoke | /services/consultation/online-ai-consultation | 32 | 127 |
| 200 | Рефакторинг legacy-кода | spoke | /services/code-refactoring/legacy-refactoring | 44 | 148 |
| 189 | Подготовка датасета для обучения ИИ | spoke | /services/ai-training/dataset-preparation | 56 | 136 |
| 164 | Бот технической поддержки на базе ИИ | spoke | /services/ai-assistants-chatbots/support-chatbot | 42 | 140 |
| 159 | Услуги автоматизации с ИИ | spoke | /services/ai-agent-development/ai-automation-services | 42 | 129 |
| 158 | Внедрение ИИ-агента в бизнес | spoke | /services/ai-agent-development/ai-agent-for-business | 35 | 138 |

## 3. Аномалии

### 3.1 robots содержит noindex вместе с self-canonical

| id | тип | адрес | что не так |
|---|---|---|---|
| 16 | page | /docs/privacy-policy | `noindex,follow` + canonical на себя |
| 17 | page | /docs/personal-data-consent | `noindex,follow` + canonical на себя |
| 18 | page | /docs/public-offer | `noindex,follow` + canonical на себя |
| 19 | page | /docs/user-agreement | `noindex,follow` + canonical на себя |
| 20 | page | /docs/cookies | `noindex,follow` + canonical на себя |

Связка рабочая и для юридических документов ожидаемая (noindex снимает страницу из индекса, self-canonical
не мешает), но формально это 5 из 5 страниц; в постах, категориях и городах таких нет.

### 3.2 canonical не пустой и указывает не на собственный адрес

0 записей. У всех 45 постов, 5 страниц, 7 категорий и 21 города `canonical` совпадает с полем `url`
(проверено сравнением строк). У услуг поля `canonical` нет.

### 3.3 title длиннее 60 символов

| id | тип | адрес | длина | title |
|---|---|---|---|---|
| 260 | service (hub) | /services/claude-setup | 61 | Настройка Claude Code в одном регионе — от 12 500 ₽ \| AiCRAFT |
| 248 | service (hub) | /services/backup-migration | 63 | Резервное копирование и перенос сайта на новый сервер \| AiCRAFT |
| 226 | service (hub) | /services/n8n-automation | 61 | Настройка n8n и автоматизация процессов для бизнеса \| AiCRAFT |
| 190 | service (hub) | /services/ai-training | 61 | Обучение и дообучение моделей ИИ на данных компании \| AiCRAFT |
| 230 | service (spoke) | /services/payment-integration/online-acquiring | 62 | Подключение онлайн-эквайринга для сайта и приложения \| AiCRAFT |
| 238 | service (spoke) | /services/vibe-coding/mlops-model-deployment | 67 | MLOps для развёртывания, мониторинга и обновления моделей \| AiCRAFT |
| 221 | service (spoke) | /services/mobile-apps/mobile-app-mvp-development | 64 | MVP мобильного приложения для пользовательского пилота \| AiCRAFT |
| 211 | service (spoke) | /services/html-layout/responsive-html-layout | 61 | Адаптивная HTML-вёрстка для телефонов и компьютеров \| AiCRAFT |
| 206 | service (spoke) | /services/directus-setup/directus-api-rbac | 63 | Настройка REST, GraphQL и ролевого доступа в Directus \| AiCRAFT |
| 181 | service (spoke) | /services/ai-marketing-content/social-media-autoposting | 61 | Автопостинг в соцсетях с редакторским согласованием \| AiCRAFT |

В постах, страницах, категориях и городах превышения нет: максимум 60 (post 86 и post 30 — ровно 60).
Услуги 10 из 90 выходят за 60 за счёт суффикса «| AiCRAFT».

### 3.4 description длиннее 160 или короче 70 символов

| id | тип | адрес | длина | что не так |
|---|---|---|---|---|
| 260 | service (hub) | /services/claude-setup | 169 | длиннее 160 |

Больше нарушений нет: посты 111–149, страницы 118–138, города 142–155, услуги 116–169.
Ниже 70 символов нет ни одного description.

### 3.5 og_image пустой

| id | тип | адрес |
|---|---|---|
| 84 | post | /blog/ai-implementation/kakoy-ii-luchshe-dlya-raboty-v-rossii-dostupnost-i-russkoyazychnye-stsenarii |
| 57 | post | /blog/ai-agents/ai-agents-and-websites |
| 55 | post | /blog/business-automation/zakon-ob-ii-v-rossii |
| 50 | post | /blog/ai-agents/chto-takoe-mcp |
| 18 | category | /categories/development-maintenance |
| 590 | city | /cities/moscow |

Плюс все 21 город — og_image пуст у каждого (см. 1.4, полный список там).

### 3.6 json_ld пустой

10 постов:

| id | post | адрес |
|---|---|---|
| 58 | PHP2Shell: уязвимости PHP, обновление и обслуживание сайта | /blog/development-maintenance/php2shell-php-security-update-october-2026 |
| 57 | ИИ-агенты и сайты | /blog/ai-agents/ai-agents-and-websites |
| 56 | Голосовой бот | /blog/business-automation/golosovoy-bot-dlya-biznesa |
| 55 | Закон об ИИ | /blog/business-automation/zakon-ob-ii-v-rossii |
| 54 | Локальные нейросети | /blog/business-automation/lokalnye-neyroseti |
| 53 | Резервное копирование Docker | /blog/ai-development/rezervnoe-kopirovanie-docker |
| 52 | Бесплатная нейросеть | /blog/business-automation/besplatnaya-neyroset-dlya-biznesa |
| 51 | RAG-система для компании | /blog/business-automation/rag-sistema-dlya-kompanii |
| 50 | Что такое MCP | /blog/ai-agents/chto-takoe-mcp |
| 49 | MCP-сервер для 1С | /blog/business-automation/mcp-server-dlya-1s |

Плюс category 18 (/categories/development-maintenance). У страниц и городов json_ld заполнен везде.

### 3.7 Дополнительно найдено сверх брифа

| id | тип | что не так |
|---|---|---|
| 84 | post | json_ld `@type: Article` вместо `BlogPosting`; `mainEntityOfPage.@id` = `cms://post/52` — служебный артефакт CMS, во внешней разметке такого быть не должно; нет `url`, `inLanguage`, `author`, `publisher` |
| 58 | post | одновременно пусты robots, og_title, og_description, twitter_card, json_ld — самая «дырявая» запись контура |
| 46 | post | `is_index: false`, но `seo.robots: index,follow` — противоречие флага и мета-тега |
| 54 | post | статус `draft`, но `is_index: true` и `robots: index,follow` |
| 4,5,6,7,8,9 | category | в title бренд «Блог AiCRAFT», в og_title «Блог W1DO» — расхождение бренда внутри одной записи |
| 43 из 44 | post | `og_title` посимвольно совпадает с `title` в 43 постах из 44 заполненных (исключение — post 54), `og_description` дублирует `description` в 39 из 44 — OG-тексты не используются как отдельный канал |
| все 21 | city | title и description собраны по одному шаблону («ИИ для бизнеса в {город}: внедрение и разработка») — риск шаблонных дублей в выдаче |
| 49, 51, 52, 53, 54, 56, 58 | post | og_image указывает на `backend.w1do.ru/media/...svg` — OG-картинка в SVG; часть соцсетей и мессенджеров SVG не отображает |

## 4. Образцы хорошего заполнения

Ниже 5 постов, где заполнены все 10 полей SEO, canonical совпадает с адресом, robots `index,follow`,
title ≤ 60, description в диапазоне 111–149. Это эталон стиля для остальных.

### post 89 — Бесплатные нейросети: с чего начать обучение
- адрес: https://w1do.ru/blog/ai-career/besplatnye-neyroseti
- title (54): Бесплатные нейросети: с чего начать обучение | AiCRAFT
- description (147): Как работает нейросеть, какие виды бывают, что реально закрывается бесплатно, чем ограничен free-тариф и как построить обучение с нуля за 4 недели.
- keywords: бесплатные нейросети, бесплатная нейросеть, бесплатные ии, ии бесплатно, обучение нейросетям, курсы по нейросетям, как работает нейросеть, виды нейросетей
- canonical: https://w1do.ru/blog/ai-career/besplatnye-neyroseti · robots: index,follow
- og_image: https://w1do.ru/images/og/machine-learning.jpg · twitter_card: summary_large_image · json_ld: BlogPosting

### post 19 — Разработчик ИИ-агентов: задачи, этапы и результат работы
- адрес: https://w1do.ru/blog/ai-career/ai-agents-developer
- title (57): Разработчик ИИ-агентов: сроки, цена и результат | AiCRAFT
- description (116): Что делает разработчик ИИ-агентов, как идёт проект, что заказчик получает на выходе и сколько стоит пилот ИИ-агента.
- keywords: разработчик ии агентов, разработка ии агентов, разработка ai агентов, разработчик ии, ии агенты, ai агент, создать ии агента, создание ии агента, как создать ии агента, что такое ии агент, ии агенты для бизнеса, заказать разработку ии агента, ии агент под ключ, стоимость разработки ии агента, сколько стоит ии агент, внедрение ии агентов
- canonical: https://w1do.ru/blog/ai-career/ai-agents-developer · robots: index,follow
- og_image: https://w1do.ru/images/og/agentic-ai.jpg · twitter_card: summary_large_image · json_ld: BlogPosting

### post 86 — Искусственный интеллект: что это, виды, модели и применение в бизнесе
- адрес: https://w1do.ru/blog/ai-implementation/iskusstvennyj-intellekt
- title (60): Искусственный интеллект: виды, модели и применение | AiCRAFT
- description (140): Что такое искусственный интеллект и как он устроен: виды, технологии, модели и системы. Где применяют ИИ, чем помощник отличается от агента.
- keywords: искусственный интеллект, что такое искусственный интеллект, машинное обучение, нейросети, модели искусственного интеллекта, технологии искусственного интеллекта, генеративный искусственный интеллект, применение искусственного интеллекта, llm, ии в бизнесе
- canonical: https://w1do.ru/blog/ai-implementation/iskusstvennyj-intellekt · robots: index,follow
- og_image: https://w1do.ru/images/og/agentic-ai.jpg · twitter_card: summary_large_image · json_ld: BlogPosting

### post 28 — Как обучить нейросеть на своих данных: RAG, дообучение и своя модель
- адрес: https://w1do.ru/blog/ai-implementation/how-to-create-and-train-your-own-ai
- title (55): Как обучить нейросеть на своих данных: RAG и дообучение
- description (149): Разбираем три пути: поиск по документам с помощью ИИ (RAG), дообучение и обучение с нуля. Какие данные нужны, как проверить качество и с чего начать.
- keywords: обучение нейросети на своих данных, нейросеть на своих данных, RAG, дообучение нейросети, fine-tuning, база знаний для ИИ, векторный поиск, данные для обучения модели
- canonical: https://w1do.ru/blog/ai-implementation/how-to-create-and-train-your-own-ai · robots: index,follow
- og_image: https://w1do.ru/images/og/machine-learning.jpg · twitter_card: summary_large_image · json_ld: BlogPosting

### post 22 — Разработчик ИИ с Claude: навыки, задачи и практика
- адрес: https://w1do.ru/blog/ai-career/ai-developer-claude
- title (49): Навыки разработчика при работе с Claude | AiCRAFT
- description (111): Как использовать Claude для инженерных задач, проверять изменения и выбирать практические работы для портфолио.
- keywords: разработчик ии, ии, claude ai, вакансии, навыки, карьерный рост
- canonical: https://w1do.ru/blog/ai-career/ai-developer-claude · robots: index,follow
- og_image: https://w1do.ru/images/og/web-and-app-development.jpg · twitter_card: summary_large_image · json_ld: BlogPosting

Что в них эталонного: title — до 60 знаков, одна мысль плюс бренд через «| AiCRAFT»; description — 110–150 знаков,
строится как «что разбираем + что получает читатель», без переспама; keywords — 6–16 фраз, от головной к хвостам,
строчными; canonical — на собственный адрес; json_ld — `BlogPosting` с headline, description, url, inLanguage,
datePublished, author и publisher.

## 5. Каталоги

| каталог | всего сущностей | попадает в SEO-контур | SEO пустое / неполное |
|---|---|---|---|
| categories (рубрики блога) | 7 | 7 | 1 |
| cities (города) | справочник > 100 (первая страница 100 + next_cursor) | 21 включённый город | 21 |

Рубрики: 7 корневых категорий, вложенных нет (`children: []` у всех), у всех `is_index: true`.
В SEO-контуре все 7, полностью заполнено 6, у категории 18 «Разработка и обслуживание» пусто 7 полей из 10.

Города: в справочнике 21 включённый город (`enabled: true`), у всех `has_seo: true`. Остальные записи
справочника выключены (`enabled: false`, `has_seo: false`) и в SEO-контур не входят. Полный справочник
целиком не выгружался — см. раздел 6.

## 6. Что не удалось проверить (честно)

1. **Полный справочник городов.** `cities_list` отдал 100 записей на страницу и `next_cursor` — справочник
   длиннее 100 записей. Я выгрузил только `enabled=true` (21 город, `next_cursor: null`) и первую страницу
   общего списка. Сколько всего городов в справочнике — не считал, чтобы не выдумывать число.
2. **SEO услуг через `seo_*`.** Инструмент `seo_show` принимает только `type` из `post|page|category|city`.
   Проверить `seo_show(type="service")` нельзя — тип не объявлен. Вывод «у услуг есть только `seo_title`
   и `seo_description`» сделан по `collections_show` (список полей) и по фактическим ключам ответа
   `entries_show`/`entries_list`.
3. **Фактический HTML на сайте.** Ни один адрес не открывался: всё снято из CMS. Совпадает ли
   `<title>`/`<meta>` на отданной странице с полями CMS — не проверялось.
4. **`json_ld` у услуг** — поля нет, но какие-то структурированные данные могут собираться на фронте.
   Это фронтенд-вопрос, из CMS не видно.
5. **`kw`-дубли и каннибализация между постами** — не считались: нужен семантический разбор, а не поля CMS.
6. **Усечённые ответы.** `entries_list` по всей коллекции `services` (90 записей) вернул большой ответ,
   который интерфейс отдал не полностью в чат, но сохранил в файл; все числа по услугам посчитаны по этому
   полному файлу (`jq`), а не по видимой части. Аналогично для `posts_list` (две страницы по 25).
7. **Пустое поле `keywords` у услуг** оценивается как «нет поля», а не «пустая строка» — это разные вещи,
   и в таблице 1 строка service помечена именно так.
8. **Дата среза** — 2026-12-07, момент вызовов MCP. `updated_at` у записей разный (последние правки
   у постов 19 — 2026-12-07T12:07:48Z), поэтому «свежесть» отдельной записи надо смотреть в `seo_list`.
