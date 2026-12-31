# Аналитика: Яндекс.Метрика

Технический memo: счётчик, подключение на сайте, цели-события, источники трафика, переходы из нейросетей и проверка. Описывает текущее состояние кода и настройки счётчика.

## Счётчик

| Параметр | Значение |
|---|---|
| ID счётчика | `115219456` |
| Сайт | `aicraft.agency` |
| Статус | активен, создан 20.12.2026 |
| Тариф | бесплатный (`pro=0`) |
| Часовой пояс | Asia/Yekaterinburg |
| Фильтрация роботов | включена |
| Автоцели | включены |
| Вебвизор, карта кликов | включены |
| `ecommerce` в `init` | `"dataLayer"` (сам `dataLayer` на сайте не используется) |
| «Ограниченный режим» | выключен (`counter_flags.incognito=disabled`) |

Автоцели Метрики: отправка формы, отправил контактные данные, переход в мессенджер, заполнил контактные данные, переход в соцсеть.

## Подключение на сайте

- Компонент — `src/components/shared/YandexMetrika.astro`, подключён в `src/layouts/Layout.astro` (на всех страницах через общие лейауты).
- ID берётся из пропса `counterId` или из `PUBLIC_YM_COUNTER_ID`. Переменная публичная, вшивается на этапе сборки:
  - Docker: build-arg `PUBLIC_YM_COUNTER_ID` (`Dockerfile`), проброс в `docker-compose.yml`.
  - Dokploy, стек `aicraft-landing`: в env стека добавлено `PUBLIC_YM_COUNTER_ID=115219456`. Без неё при пересборке счётчик не отрендерится.
  - Локально — `.env` (в git не коммитится).
- Загрузка только после согласия на cookie:
  - согласие хранится в `localStorage` под ключом `w1do-cookie-notice-accepted` = `'true'` (ставит `src/components/shared/CookieNotice.astro`);
  - если согласие уже дано — счётчик грузится после `window.load`, `async`, без блокировки рендера;
  - при нажатии «Понятно» `CookieNotice` диспатчит на `window` событие `w1do-cookie-accepted`, по которому счётчик инициализируется сразу.
- `<noscript>`-пиксель убран (по условию согласия).
- Headless-браузеры: если UA содержит `HeadlessChrome` или `PhantomJS`, счётчик не инициализируется (исключение мусорных визитов аудитов и мониторинга).
- Опции `init`: `ssr:true`, `webvisor:true`, `clickmap:true`, `ecommerce:"dataLayer"`, `referrer:document.referrer`, `url:location.href`, `accurateTrackBounce:true`, `trackLinks:true`.
- События до инициализации счётчика (до согласия или загрузки) не отправляются.

## Цели-события

Созданы в Метрике через Management API: `type=action`, точное совпадение имени события. Вызываются как `ym(id, 'reachGoal', '<идентификатор>')` (напрямую или через `trackGoal` из `src/lib/analytics.ts`). Хелперы — `trackGoal` и `getYmCounterId` в `src/lib/analytics.ts`.

| Цель / событие | ID цели | Где вызывается | Что засчитывается |
|---|---|---|---|
| `form_submit` | 775242232 | `src/hooks/useContactForm.ts`, `src/hooks/useAiChat.ts` | успешная отправка заявки контактной формы; подтверждение заявки в чате (статус `sent` / `duplicate`) |
| `chat_message` | 775242815 | `src/hooks/useAiChat.ts` | успешная отправка сообщения в чат |
| `click_phone` | 775242847 | делегированный слушатель в `src/components/shared/YandexMetrika.astro` | клик по `tel:` (сейчас tel-ссылок на сайте нет, цель готова на будущее) |
| `click_email` | 775242855 | то же | клик по `mailto:` |
| `click_telegram` | 775242944 | то же | клик по ссылкам `t.me`, `telegram.me`, `telegram.dog` |
| `cta_click_hero_telegram` | 775242959 | `src/components/Hero.astro` через `shared/TelegramBotCta.astro` | CTA в Hero (без изменений) |
| `cta_click_header_telegram` | 775242961 | `src/components/shared/Header.astro` через `shared/TelegramBotCta.astro` | CTA в Header |
| `calculator_result` | 775242994 | `src/pages/calculator.astro` | клик «Обсудить задачу» в калькуляторе (без изменений) |
| `quiz_complete` | 775242995 | `src/pages/calculator.astro` | клик «Обсудить задачу» в калькуляторе (без изменений) |
| `scroll_50` | 775243008 | `YandexMetrika.astro` | прокрутка 50 % страницы, один раз за просмотр; короткие страницы без прокрутки не засчитываются |
| `popup_open_request` | 775243028 | `src/components/contact/RequestModal.astro` | открытие модалки заявки |
| `popup_open_chat` | 775243061 | `src/components/chat/ChatPopup.tsx` | открытие чата |
| `popup_open_subscription` | 775243097 | `src/components/courses/SubscriptionModal.tsx` | открытие модалки подписки на курсы |

## Источники трафика и UTM

Метрика определяет источник первого просмотра визита: сначала UTM, иначе Referer, иначе «Прямые заходы». «Прямые заходы» — отсутствие Referer и UTM (закладки, приложения, мессенджеры, потерянный реферер), а не только ручной ввод адреса.

Метки UTM: `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`. Минимум — `utm_source` и `utm_medium`. Значения регистрозависимы, пишем в нижнем регистре. Метка учитывается из первого просмотра визита.

Примеры:

| Канал | Пример ссылки / метки |
|---|---|
| Telegram-канал, соцсети | `?utm_source=telegram&utm_medium=social&utm_campaign=channel` |
| Email-рассылка | `utm_source=email&utm_medium=email` |
| AI-сценарии | `utm_source=chatgpt.com&utm_medium=referral&utm_campaign=ai_referral` (аналогично для perplexity, claude.ai, gemini.google.com, copilot.microsoft.com) |

Внешние ссылки, которые контролируем (Telegram-канал, бот, рассылки, соцсети, партнёрские материалы), нужно размечать UTM. Сейчас исходящие ссылки сайта без UTM.

## Переходы из нейросетей и параметр `ai_source`

В Метрике нет отдельного источника или отчёта «нейросети»: переходы видны в «Источники → Сайты» (по рефереру) и «Метки UTM» (по `utm_source`). ChatGPT обычно добавляет `utm_source=chatgpt.com`, Perplexity — `utm_source=perplexity`; у части AI-сервисов реферер может теряться.

На сайте добавлен параметр визита `ai_source`:

- определяется по `utm_source` и `document.referrer` (домены);
- хранится в `sessionStorage` под ключом `w1do:ai_source` с TTL 30 минут;
- отправляется после `init` через `ym(id, 'params', {params: {ai_source}})`.
- Смотреть в отчёте «Поведение → Параметры визитов» и/или сегментом по параметру `ai_source` в интерфейсе Метрики.

Канонические значения:

| `ai_source` | Домены реферера | Значения `utm_source` |
|---|---|---|
| chatgpt | chatgpt.com, chat.openai.com, openai.com | chatgpt, chatgpt.com, openai, openai.com |
| perplexity | perplexity.ai | perplexity, perplexity.ai |
| claude | claude.ai, anthropic.com | claude, claude.ai, anthropic |
| gemini | gemini.google.com, bard.google.com | gemini, gemini.google.com |
| copilot | copilot.microsoft.com | copilot, copilot.microsoft.com |
| deepseek | deepseek.com | deepseek, deepseek.com |
| grok | grok.com, x.ai | grok, grok.com, x.ai |
| meta | meta.ai | — |
| you | you.com | — |
| poe | poe.com | — |
| mistral | mistral.ai, chat.mistral.ai | mistral, mistral.ai |
| gigachat | giga.chat, gigachat.ru | gigachat, giga.chat |
| alice | alice.yandex.ru | alice, alice.yandex.ru |
| whisk | — | whisk |

Примеры сегмента/фильтра в интерфейсе: по параметру `ai_source` или по источнику/рефереру/UTM. Для API-фильтров: `refererDomain`, `lastUTMSource`, `EXISTS(paramsLevel1=='ai_source')`.

Ограничение: если AI-сервис не передал ни реферер, ни UTM (например, приложение), определить его невозможно. Промпты и показы в ответе Метрике недоступны.

## Поисковые запросы

- Отчёт: «Отчёты → Источники → Поисковые запросы».
- Метрика показывает фразы только по тем, где за период пришло больше 10 пользователей; также результат зависит от Referer/cookie, а для Яндекса — от `ysclid`.
- `ysclid`, `utm_*` не удалять редиректами и фильтрами (middleware и `Clean-param` сайта запросы сохраняют).
- Для Яндекса в отчёте видны фразы из Яндекса. Google в Метрику поисковые фразы не передаёт — смотреть Google Search Console.
- Счётчик создан 20.12.2026: за малый период и малый трафик фраз мало, смотреть длинный период.
- Яндекс.Вебмастер подтверждён для `aicraft.agency`.

## Аудит на 31.12.2026

Период 1–31.12.2026, данные с 20.12.2026: 247 визитов / 211 пользователей.

| Источник | Визиты |
|---|---|
| Прямые заходы | 204 |
| Поисковые системы | 25 (Яндекс 24, Google 1) |
| Переходы по ссылкам | 9 |
| Внутренний трафик | 8 |

- 8 визитов с `utm_source=chatgpt.com`.
- В прямых — 53 визита `HeadlessChrome` (мусор от аудитов и мониторинга).
- Поисковых фраз — 9 (14 визитов).

## Проверка

1. Включить режим отладки Метрики (по справке Яндекса).
2. Пройти сценарии: форма, чат, клики по `tel:`/`mailto:`/Telegram, скролл 50 %, попапы заявки/чата/подписки — убедиться, что цели достигаются.
3. Проверить в отчёте «Параметры визитов» появление `ai_source` после перехода с `utm_source=chatgpt.com`.

## Расхождения

- `openspec/changes/make-site-selling/proposal.md` указывает старый номер счётчика `109810952`; фактический — `115219456`. OpenSpec не правился.
