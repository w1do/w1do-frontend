# Аудит текстов коллекции `services` — W1DO (w1do.ru)

Дата аудита: 2026-12-07.

Источник данных: MCP `cms-string`, инструмент `entries_list(collection="services", per_page=100)`;
схема полей — `collections_show("services")`. Всего записей в ответе: 90 (`meta.total = 90`, `last_page = 1`),
все в статусе `published`.

Ограничение: все цифры посчитаны по строке `body_html` (и другим текстовым полям) из ответа CMS,
не по отрендеренной странице. Теги удалены регуляркой `<[^>]+>`, слова — разбиением по пробелам;
HTML-сущности и склейки слов через теги не нормализовались. CMS в ходе аудита не изменялась.

## Сводка

Распределение по числу слов в `body_html` (всего 90 записей):

| Диапазон слов | Записей |
|---|---|
| <100 | 44 |
| 100–299 | 37 |
| 300–599 | 1 |
| 600–999 | 0 |
| >1000 | 8 |
| **Итого** | **90** |

- Сумма слов по всем записям: 22533; медиана: 101; минимум: 53 (id 229); максимум: 2048 (id 190).
- Записей с 0 `<h2>`: 80 из 90; с одним и более `<h2>`: 10 (максимум `<h2>` в записи: 8).

Артефакты в текстовых полях (`body_html`, `description`, `excerpt`, `tags_json`, `offers_json`,
`features_json`, `stats_json`, `faqs_json`, `pricing_json`, `process_json`):

| Артефакт | Записей |
|---|---|
| `разработчик_ии` | 8 |
| `AI Agency` | 1 |
| `2022-2024` | 0 |
| `Claude 4.8` | 1 |
| `Gemini 1.5` | 0 |
| `W1DO` | 0 |

- Записей хотя бы с одним артефактом: 9.
- Записей с фразами от первого лица: 66 из 90; всего вхождений: 637.

Непроверяемые утверждения:

| Признак | Вхождений | Записей |
|---|---|---|
| процент | 15 | 9 |
| кратность-x | 0 | 0 |
| в N раз | 0 | 0 |
| окупаемость | 7 | 4 |
| SLA | 12 | 11 |
| гарантир | 10 | 9 |

Пустые поля (null или пустая строка):

| Поле | Пустых записей |
|---|---|
| `offers_json` | 0 |
| `features_json` | 0 |
| `stats_json` | 63 |
| `faqs_json` | 0 |
| `process_json` | 0 |
| `pricing_json` | 61 |
| `excerpt` | 27 |
| `image` | 0 |
| `description` | 0 |

## Таблица по 90 записям

Сортировка по числу слов возрастанию. `seo_t` / `seo_d` — длина `seo_title` / `seo_description` в знаках.
`артефакты` — сокращения: `разраб_ии`, `AI Agency`, `2022-2024`, `Claude 4.8`, `Gemini 1.5`, `W1DO`;
`цифры` — число вхождений по видам: `%`, `x`, `раз`, `окуп`, `SLA`, `гарант`.

| № | id | public_path | тип | слов | H2 | seo_t | seo_d | артефакты | цифры |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 229 | `/services/payment-integration` | hub | 53 | 0 | 51 | 128 | — | гарант×1, SLA×1 |
| 2 | 240 | `/services/web-development` | hub | 59 | 0 | 48 | 127 | — | — |
| 3 | 243 | `/services/web-support` | hub | 60 | 0 | 50 | 127 | — | гарант×2, SLA×1 |
| 4 | 210 | `/services/html-layout` | hub | 62 | 0 | 57 | 142 | — | гарант×1 |
| 5 | 185 | `/services/ai-solution-architecture/ai-agent-development` | spoke | 63 | 0 | 48 | 150 | — | — |
| 6 | 196 | `/services/ai-workshops-education` | hub | 63 | 0 | 44 | 140 | — | %×3, гарант×1 |
| 7 | 182 | `/services/ai-roadmap-consulting/ai-implementation-roadmap` | spoke | 64 | 0 | 50 | 144 | — | — |
| 8 | 183 | `/services/ai-roadmap-consulting/ai-process-audit` | spoke | 64 | 0 | 52 | 142 | — | — |
| 9 | 213 | `/services/infrastructure-dokploy/dokploy-vps-setup` | spoke | 66 | 0 | 52 | 125 | — | — |
| 10 | 199 | `/services/code-refactoring` | hub | 67 | 0 | 52 | 142 | — | гарант×1 |
| 11 | 214 | `/services/infrastructure-dokploy` | hub | 68 | 0 | 59 | 123 | — | SLA×1 |
| 12 | 195 | `/services/ai-workshops-education/corporate-ai-workshop` | spoke | 70 | 0 | 56 | 138 | — | — |
| 13 | 219 | `/services/mobile-apps` | hub | 71 | 0 | 59 | 132 | разраб_ии | — |
| 14 | 192 | `/services/ai-video-surveillance` | hub | 72 | 0 | 49 | 142 | — | %×1 |
| 15 | 204 | `/services/consultation` | hub | 72 | 0 | 40 | 122 | — | окуп×2 |
| 16 | 212 | `/services/infrastructure-dokploy/dokploy-cicd` | spoke | 72 | 0 | 55 | 134 | — | — |
| 17 | 226 | `/services/n8n-automation` | hub | 72 | 0 | 40 | 137 | разраб_ии | гарант×1 |
| 18 | 184 | `/services/ai-roadmap-consulting` | hub | 73 | 0 | 50 | 144 | — | окуп×1 |
| 19 | 197 | `/services/ai-workshops-education/prompt-engineering-training` | spoke | 73 | 0 | 49 | 135 | — | — |
| 20 | 206 | `/services/directus-setup/directus-api-rbac` | spoke | 74 | 0 | 50 | 139 | — | — |
| 21 | 207 | `/services/directus-setup/directus-deployment` | spoke | 75 | 0 | 52 | 136 | — | — |
| 22 | 216 | `/services/low-code-claude` | hub | 75 | 0 | 54 | 144 | — | — |
| 23 | 235 | `/services/speech-recognition-analysis` | hub | 75 | 0 | 55 | 137 | разраб_ии | %×2, SLA×1 |
| 24 | 208 | `/services/directus-setup` | hub | 76 | 0 | 52 | 123 | — | — |
| 25 | 223 | `/services/mvp-prototyping` | hub | 76 | 0 | 49 | 134 | разраб_ии, Claude 4.8 | — |
| 26 | 171 | `/services/ai-data-scraping` | hub | 78 | 0 | 45 | 145 | разраб_ии | SLA×1 |
| 27 | 202 | `/services/consultation/ai-implementation-consulting` | spoke | 79 | 0 | 55 | 144 | — | — |
| 28 | 236 | `/services/vibe-coding/ai-pair-programming` | spoke | 80 | 0 | 56 | 137 | — | — |
| 29 | 189 | `/services/ai-training/dataset-preparation` | spoke | 82 | 0 | 56 | 136 | — | — |
| 30 | 203 | `/services/consultation/ai-tools-selection` | spoke | 82 | 0 | 54 | 143 | — | — |
| 31 | 238 | `/services/vibe-coding/mlops-model-deployment` | spoke | 83 | 0 | 51 | 124 | — | — |
| 32 | 205 | `/services/consultation/online-ai-consultation` | spoke | 84 | 0 | 35 | 127 | — | — |
| 33 | 200 | `/services/code-refactoring/legacy-refactoring` | spoke | 89 | 0 | 44 | 148 | — | — |
| 34 | 231 | `/services/payment-integration/recurring-payments` | spoke | 89 | 0 | 53 | 124 | — | — |
| 35 | 230 | `/services/payment-integration/online-acquiring` | spoke | 90 | 0 | 49 | 138 | — | — |
| 36 | 232 | `/services/payment-integration/stripe-integration` | spoke | 90 | 0 | 56 | 130 | — | — |
| 37 | 188 | `/services/ai-training/custom-model-training` | spoke | 91 | 0 | 50 | 143 | — | — |
| 38 | 201 | `/services/code-refactoring/performance-optimization` | spoke | 91 | 0 | 51 | 140 | — | — |
| 39 | 239 | `/services/vibe-coding/vibe-coding-prototyping` | spoke | 91 | 0 | 46 | 141 | — | — |
| 40 | 217 | `/services/low-code-claude/low-code-landing` | spoke | 93 | 0 | 55 | 121 | — | — |
| 41 | 222 | `/services/mvp-prototyping/ai-prototype` | spoke | 93 | 0 | 51 | 128 | — | — |
| 42 | 225 | `/services/mvp-prototyping/startup-mvp` | spoke | 96 | 0 | 44 | 129 | — | — |
| 43 | 198 | `/services/code-refactoring/code-audit` | spoke | 99 | 0 | 49 | 143 | — | — |
| 44 | 218 | `/services/low-code-claude/webflow-website` | spoke | 99 | 0 | 54 | 139 | — | — |
| 45 | 224 | `/services/mvp-prototyping/mvp-product-launch` | spoke | 100 | 0 | 54 | 136 | — | — |
| 46 | 215 | `/services/low-code-claude/bubble-web-app` | spoke | 101 | 0 | 59 | 142 | — | — |
| 47 | 194 | `/services/ai-video-surveillance/workplace-safety-monitoring` | spoke | 103 | 0 | 53 | 145 | — | — |
| 48 | 233 | `/services/speech-recognition-analysis/call-quality-analysis` | spoke | 106 | 0 | 53 | 136 | — | — |
| 49 | 245 | `/services/web-support/website-technical-support` | spoke | 107 | 0 | 58 | 125 | — | — |
| 50 | 168 | `/services/ai-bot-avito/avito-crm-integration` | spoke | 108 | 0 | 52 | 137 | — | — |
| 51 | 244 | `/services/web-support/website-speed-optimization` | spoke | 108 | 0 | 45 | 125 | — | — |
| 52 | 228 | `/services/n8n-automation/n8n-service-integration` | spoke | 109 | 0 | 45 | 126 | — | — |
| 53 | 227 | `/services/n8n-automation/n8n-self-hosted-setup` | spoke | 110 | 0 | 56 | 134 | — | — |
| 54 | 241 | `/services/web-development/web-app-development` | spoke | 110 | 0 | 57 | 130 | — | — |
| 55 | 209 | `/services/html-layout/figma-to-html` | spoke | 112 | 0 | 59 | 131 | — | — |
| 56 | 170 | `/services/ai-data-scraping/competitor-price-monitoring` | spoke | 113 | 0 | 50 | 144 | — | — |
| 57 | 179 | `/services/ai-marketing-content/ai-content-generation` | spoke | 114 | 0 | 48 | 150 | — | — |
| 58 | 220 | `/services/mobile-apps/ios-android-app-development` | spoke | 114 | 0 | 58 | 137 | — | — |
| 59 | 242 | `/services/web-development/website-development-turnkey` | spoke | 114 | 0 | 57 | 131 | — | — |
| 60 | 174 | `/services/ai-integration-1c-crm/crm-ai-assistant` | spoke | 115 | 0 | 48 | 141 | — | — |
| 61 | 167 | `/services/ai-bot-avito/avito-auto-reply-bot` | spoke | 116 | 0 | 36 | 133 | — | — |
| 62 | 234 | `/services/speech-recognition-analysis/call-transcription` | spoke | 116 | 0 | 52 | 129 | — | — |
| 63 | 172 | `/services/ai-data-scraping/marketplace-data-scraping` | spoke | 117 | 0 | 46 | 135 | — | — |
| 64 | 211 | `/services/html-layout/responsive-html-layout` | spoke | 117 | 0 | 52 | 128 | — | — |
| 65 | 181 | `/services/ai-marketing-content/social-media-autoposting` | spoke | 118 | 0 | 55 | 138 | — | — |
| 66 | 221 | `/services/mobile-apps/mobile-app-mvp-development` | spoke | 118 | 0 | 46 | 134 | — | — |
| 67 | 173 | `/services/ai-integration-1c-crm/ai-document-processing-1c` | spoke | 120 | 0 | 52 | 136 | — | — |
| 68 | 177 | `/services/ai-integration/custom-ai-agents` | spoke | 120 | 0 | 46 | 152 | — | — |
| 69 | 193 | `/services/ai-video-surveillance/object-detection` | spoke | 120 | 0 | 49 | 137 | — | — |
| 70 | 166 | `/services/ai-assistants-chatbots/website-chatbot` | spoke | 127 | 0 | 41 | 140 | разраб_ии | — |
| 71 | 164 | `/services/ai-assistants-chatbots/support-chatbot` | spoke | 131 | 0 | 42 | 140 | — | %×2 |
| 72 | 169 | `/services/ai-bot-avito` | hub | 133 | 0 | 53 | 127 | разраб_ии | %×1, гарант×1, SLA×1 |
| 73 | 165 | `/services/ai-assistants-chatbots/telegram-chatbot` | spoke | 135 | 0 | 48 | 140 | — | — |
| 74 | 159 | `/services/ai-agent-development/ai-automation-services` | spoke | 136 | 0 | 38 | 129 | — | — |
| 75 | 176 | `/services/ai-integration/ai-process-audit` | spoke | 136 | 0 | 39 | 140 | — | — |
| 76 | 158 | `/services/ai-agent-development/ai-agent-for-business` | spoke | 137 | 0 | 38 | 138 | — | — |
| 77 | 162 | `/services/ai-agent-development` | hub | 139 | 0 | 52 | 134 | — | SLA×1 |
| 78 | 161 | `/services/ai-agent-development/ai-solutions-development` | spoke | 141 | 0 | 44 | 131 | — | — |
| 79 | 160 | `/services/ai-agent-development/ai-development` | spoke | 145 | 0 | 42 | 126 | — | — |
| 80 | 248 | `/services/backup-migration` | hub | 178 | 0 | 48 | 126 | — | — |
| 81 | 260 | `/services/claude-setup` | hub | 182 | 1 | 56 | 154 | — | — |
| 82 | 191 | `/services/ai-training/llm-fine-tuning` | spoke | 478 | 5 | 57 | 137 | — | — |
| 83 | 187 | `/services/ai-solution-architecture/rag-system-architecture` | spoke | 1123 | 8 | 60 | 143 | — | — |
| 84 | 180 | `/services/ai-marketing-content` | hub | 1583 | 8 | 50 | 148 | AI Agency | гарант×1, %×2 |
| 85 | 237 | `/services/vibe-coding` | hub | 1667 | 8 | 55 | 138 | — | — |
| 86 | 186 | `/services/ai-solution-architecture` | hub | 1796 | 7 | 48 | 151 | — | %×2, SLA×2 |
| 87 | 175 | `/services/ai-integration-1c-crm` | hub | 1831 | 8 | 48 | 138 | разраб_ии | окуп×1, SLA×1 |
| 88 | 163 | `/services/ai-assistants-chatbots` | hub | 2043 | 7 | 47 | 151 | — | %×1, SLA×1 |
| 89 | 178 | `/services/ai-integration` | hub | 2044 | 8 | 56 | 153 | — | %×1, окуп×3, гарант×1, SLA×1 |
| 90 | 190 | `/services/ai-training` | hub | 2048 | 7 | 50 | 133 | — | — |

## Первое лицо — полный список

Признак: начало строки или предложения в текстовом поле со слов «Я », «Мой», «Моя», «Мне», «Мы с».
Найдено 66 записей, 637 вхождений. «поля» — где именно встретилось.

| id | поля | фрагмент ≤60 знаков | вхождений |
|---|---|---|---|
| 160 | faqs_json | Я беру задачу целиком: от постановки цели и подготовки данн… | 1 |
| 162 | faqs_json | Я подключаю агента к CRM (Bitrix24, amoCRM), 1С, Google-сер… | 1 |
| 163 | body_html, faqs_json | Мы собираем материалы, убираем противоречия и дубли, размеч… | 3 |
| 164 | faqs_json | Я обучаю его на ваших регламентах, инструкциях и FAQ через… | 1 |
| 166 | faqs_json | Я устанавливаю виджет на любой сайт: Tilda, WordPress, Bitr… | 1 |
| 167 | body_html, faqs_json | Я проверяю сценарии на реальных диалогах и настраиваю уведо… | 3 |
| 168 | faqs_json | Я проверяю возможности API вашей CRM и подбираю способ пере… | 2 |
| 170 | body_html, faqs_json, features_json, offers_json, process_json | Я настраиваю периодичность сбора под задачу и учитываю изме… | 13 |
| 172 | body_html, faqs_json, features_json, offers_json, process_json | Я настраиваю график и способ передачи так, чтобы выгрузка в… | 13 |
| 173 | faqs_json | Я настраиваю сценарий под типы документов, которые использу… | 2 |
| 174 | body_html, faqs_json | Я могу ограничить ассистента подготовкой черновика для пров… | 3 |
| 176 | body_html, faqs_json | Я учитываю текущие CRM, базы данных и внутренние инструменты | 3 |
| 177 | faqs_json | Я настраиваю ИИ-агента не только на ответы, но и на выполне… | 2 |
| 179 | faqs_json, features_json, offers_json, process_json | Я настраиваю сценарии для постов, статей, рассылок и описан… | 11 |
| 181 | faqs_json, features_json, offers_json, process_json | Я настраиваю отправку согласованных материалов в каналы чер… | 12 |
| 182 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я связываю сценарии, доступные данные, зависимости и этапы… | 15 |
| 183 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я разбираю повторяемые операции, данные, участников и ожида… | 15 |
| 185 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я определяю, какие данные и инструменты доступны агенту, ка… | 16 |
| 186 | body_html | Мы собираем их в один документ, который читают и бизнес, и… | 1 |
| 187 | excerpt, faqs_json, features_json, offers_json, process_json | Я проектирую RAG-архитектуру, чтобы языковая модель отвечал… | 14 |
| 188 | body_html, excerpt, features_json, offers_json, process_json | Я обучаю модель на ваших данных, чтобы она стала специалист… | 12 |
| 189 | excerpt, faqs_json, features_json, offers_json, process_json | Я собираю и размечаю данные, чтобы обучение модели опиралос… | 12 |
| 190 | body_html, faqs_json, features_json, offers_json, process_json | Мы смотрим, где команда тратит время на повторяющиеся опера… | 12 |
| 193 | faqs_json, features_json, offers_json, process_json | Я подключаю согласованные камеры и настраиваю анализ объект… | 13 |
| 194 | body_html, faqs_json, features_json, offers_json, process_json | Я настраиваю понятный порядок уведомлений и проверяю, что р… | 12 |
| 195 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я собираю контекст заранее и строю программу вокруг сценари… | 15 |
| 197 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я показываю, как задавать модели контекст, ограничения, жел… | 14 |
| 198 | body_html, faqs_json, features_json, offers_json, process_json | Я изучаю устройство системы, критичные модули, зависимости… | 13 |
| 200 | faqs_json, features_json, offers_json, process_json | Я фиксирую важные сценарии тестами до изменений в сложном к… | 12 |
| 201 | faqs_json, features_json, offers_json, process_json | Я разбираю алгоритмы и обработчики, которые замедляют крити… | 12 |
| 202 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я разбираю вашу работу и показываю, где искусственный интел… | 14 |
| 203 | excerpt, faqs_json, features_json, offers_json, process_json | Я сравниваю модели и сервисы и подсказываю, что выбрать под… | 15 |
| 204 | body_html, faqs_json, features_json, offers_json, process_json | Я помогаю отделить полезные сценарии от модных, но бесполез… | 15 |
| 205 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я подключаюсь в удобное время, показываю примеры на экране… | 12 |
| 206 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я описываю роли, ограничения на коллекции и поля, а затем о… | 16 |
| 207 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я подготавливаю Docker-окружение, подключаю базу, настраива… | 16 |
| 209 | description, faqs_json, offers_json, process_json | Я выполняю верстку сайта из Figma: создаю семантический HTM… | 9 |
| 210 | body_html | Мы следим за современными трендами и технологиями, чтобы ва… | 1 |
| 211 | description, faqs_json, offers_json, process_json | Я выполняю адаптивную HTML-верстку, чтобы интерфейс был удо… | 10 |
| 212 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я связываю нужную ветку, способ сборки, переменные окружени… | 15 |
| 213 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я готовлю операционную систему, безопасный доступ и окружен… | 15 |
| 214 | faqs_json | Мы специализируемся на Dokploy как на удобной альтернативе… | 1 |
| 215 | body_html, features_json, offers_json, process_json | Я начинаю с того, как пользователь получает результат, и не… | 11 |
| 217 | body_html, features_json, offers_json, process_json | Я начинаю с цели страницы: что должен понять посетитель и к… | 12 |
| 218 | body_html, features_json, offers_json, process_json | Я заранее определяю набор страниц и смысл каждого раздела… | 11 |
| 220 | description, faqs_json, offers_json, process_json | Я разрабатываю мобильные приложения для iOS и Android с еди… | 9 |
| 221 | body_html, description, faqs_json, offers_json, process_json | Я закладываю понятную основу, чтобы следующие изменения не… | 9 |
| 222 | body_html, faqs_json, features_json, offers_json, process_json | Я не добавляю функции, которые не помогают проверить гипоте… | 12 |
| 224 | faqs_json, features_json, offers_json, process_json | Я тестирую путь пользователя от первого действия до получен… | 12 |
| 225 | faqs_json, features_json, offers_json, process_json | Я определяю функции, без которых пользователь не сможет реш… | 12 |
| 227 | faqs_json | Я настраиваю self-hosted версию, когда важны контроль над д… | 2 |
| 228 | faqs_json | Я проверяю готовые интеграции и API нужных сервисов, чтобы… | 2 |
| 230 | body_html, faqs_json, features_json, offers_json, process_json | Я разбираю путь пользователя до оплаты, выбираю подходящий… | 13 |
| 231 | body_html, faqs_json, features_json, offers_json, process_json | Я продумываю не только первую оплату, но и все важные событ… | 13 |
| 232 | body_html, faqs_json, features_json, offers_json, process_json | Я определяю, как пользователь оплачивает заказ или подписку… | 13 |
| 233 | body_html, features_json, offers_json, process_json | Я оставляю оценку прозрачной: критерии и способ выдачи резу… | 11 |
| 234 | body_html, faqs_json, features_json, offers_json, process_json | Я подготавливаю результат так, чтобы его можно было использ… | 13 |
| 236 | excerpt, faqs_json, features_json, offers_json, process_json | Я использую ИИ-ассистента как ускоритель, оставляя за собой… | 12 |
| 237 | faqs_json, features_json, offers_json, process_json | Я собираю рабочие прототипы с помощью ИИ за часы, а не неде… | 10 |
| 238 | body_html, excerpt, faqs_json, features_json, offers_json, process_json | Я настраиваю развёртывание, мониторинг и обновление, чтобы… | 13 |
| 239 | body_html, excerpt, features_json, offers_json, process_json | Я управляю разработкой через промпты, а модель генерирует и… | 11 |
| 240 | body_html, faqs_json | Мы создаем современные, быстрые и конверсионные сайты, кото… | 2 |
| 241 | description, faqs_json, offers_json, process_json | Я разрабатываю веб-приложения с личными кабинетами, API, ба… | 8 |
| 242 | body_html, description, faqs_json, offers_json, process_json | Я учитываю скорость загрузки, семантику и базовые SEO-настр… | 10 |
| 244 | body_html, description, faqs_json, offers_json, process_json | Я повторно проверяю ключевые страницы после изменений, чтоб… | 10 |
| 245 | description, faqs_json, offers_json, process_json | Я обеспечиваю техническую поддержку сайта: исправляю ошибки… | 8 |

## Цифры без источника

Проценты `\d+\s*%`, кратности `\d+x` / `в \d+ раз`, слова «окупаемость», «SLA», «гарантир».
Всего строк: 35 (по одной на предложение с совпадением).

| id | поле | фраза |
|---|---|---|
| 162 | pricing_json | …в вашем контуре,Голосовой модуль,SLA поддержка |
| 163 | features_json | …Telegram, WhatsApp и сайт, До 85% типовых обращений без оператора |
| 163 | pricing_json | …к БД и API,Голосовой модуль,SLA поддержка,Развертывание в вашем контуре |
| 164 | body_html | …моему опыту такой подход закрывает до 85% типовых обращений без участия… |
| 164 | features_json | До 85% обращений без оператора,Ответы из базы знаний (RAG),Работа в Telegram… |
| 169 | faqs_json | …официальное API Авито, что гарантирует 100% защиту от блокировок, связанных с… |
| 169 | pricing_json | …контур разработчик_ии,SLA поддержка,Персональный менеджер |
| 171 | pricing_json | …в CRM/SQL,SLA |
| 175 | faqs_json | …такая интеграция?, Обычно окупаемость наступает через 4-5 месяцев за счет… |
| 175 | pricing_json | …номенклатуры,Обмен через API,SLA поддержка , Корпоративная Экосистема… |
| 178 | faqs_json | …позволяет сразу увидеть результат и окупаемость. , С какими моделями вы… |
| 178 | faqs_json | …среднем, наши клиенты выходят на окупаемость в течение 3-6 месяцев за счет… |
| 178 | features_json | …операционных расходов до 40%,Повышение точности обработки… |
| 178 | pricing_json | …тарифы, ориентированные на окупаемость и масштаб вашего проекта., Базовый… |
| 180 | body_html | Но гарантировать стопроцентную уникальность заранее нельзя: проверка перед… |
| 180 | faqs_json | …текстов начинают занимать на 70-80% меньше времени. , Безопасно ли это для… |
| 184 | features_json | Четкое понимание окупаемости (ROI),Подбор оптимального стека… |
| 186 | pricing_json | …развертывание,SLA 95% , Production Ready, Индивидуально, Полноценная… |
| 192 | features_json | …камерами,Высокая точность детекции (99%+),Работа в облаке или локально (Edge AI |
| 196 | body_html | Наши воркшопы — это 80% практики и 20% теории |
| 196 | faqs_json | Правильный промпт экономит время и гарантирует качественный результат с первой… |
| 196 | features_json | Рост личной продуктивности на 30-50%,Навык решения сложных задач через… |
| 199 | faqs_json | …критические части кода тестами, чтобы гарантировать сохранение… |
| 204 | features_json | …реальные примеры и кейсы,Я оцениваю окупаемость и риски,Я предлагаю первый… |
| 204 | pricing_json | …созвона,Анализ процесса,Оценка окупаемости,План первых шагов |
| 210 | faqs_json | …от требований проекта. , Гарантируете ли вы работу во всех браузерах?, Да, мы… |
| 214 | pricing_json | …БД + Redis,Авто-бэкапы в S3,SLA поддержка , Custom DevOps, Индивидуально… |
| 226 | faqs_json | …и время выполнения сценариев, а также гарантирует безопасность ваших данных… |
| 229 | faqs_json | …никогда не попадают на ваш сервер, что гарантирует безопасность. , Можно ли… |
| 229 | pricing_json | …подписками,Мультивалютность,SLA поддержка , Crypto Payments, Индивидуально… |
| 235 | faqs_json | …которые обеспечивают точность до 95-98% даже при наличии фонового шума… |
| 235 | features_json | 100% охват всех звонков анализом,Выявление лучших техник… |
| 235 | pricing_json | …разработчик_ии логика,SLA поддержка |
| 243 | body_html | …масштабное обновление функционала — мы гарантируем качественный результат в… |
| 243 | pricing_json | …тикетов,Custom интеграции,SLA 4 часа |

## Что не проверялось

- Происхождение цифр (проценты, кратности, сроки, суммы) по API не установить: в ответе `entries_list`
  нет ни источника утверждения, ни замера, ни исследования. Зафиксирован только факт наличия.
- Вёрстка и рендер не сверялись: счёт идёт по строке `body_html` из CMS, без сборки страницы,
  без проверки того, как блоки попадают в компоненты и что видит посетитель.
- Расхождение адресов: поле `path` в ответе MCP у spoke-записей содержит `--` вместо `/`
  (например, `/services/ai-agent-development--ai-development`), а `public_path` — нормальный
  (`/services/ai-agent-development/ai-development`). В таблице используется `public_path`;
  причина расхождения `path` по API не установить. Записей с `--` в `path`: 62.
- Не проверялись: уникальность текстов между записями, плотность ключей, валидность JSON в `*_json`,
  изображения и `image_media`, дубли `title`, соответствие `seo_title` / `seo_description`
  кластеру и интенту, наличие ключей кластера в тексте.
- Правило «Мы с» применено буквально как префикс слова: под него попадают формы «Мы создаем»,
  «Мы смотрим», «Мы собираем», а не только оборот «Мы с командой».

