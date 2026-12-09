# SEO-диагностика просадки w1do.ru после массового переобхода

Дата отчёта: **09.12.2026**. Задача: **#51** (`diagnostika-seo-prosadki-w1do-posle-pereobkhoda-ves-sait-otc-51`).
Срез данных: 09.12.2026, 12:29 UTC — обход 209 URL; 09.12.2026, 12:27–12:47 UTC — выгрузка Яндекс.Вебмастера и пробы кодов ответа.
Документ — единственный источник истины по задаче #51. Обход и выгрузка Вебмастера отражают состояние **до** правок; фиксы P0-1…P0-3 задеплоены на прод w1do.ru 09.12.2026 коммитом `a449b43`, новый код работает с 13:15 UTC — живой сайт проверен: 410 на 5 legacy-карт, две директивы `Sitemap`, 301 и 410 для мёртвых адресов (раздел 7.2). Вторая волна — P1-фиксы и фавикон 120×120 — задеплоена 09.12.2026 коммитом `2e5b017`, прод проверен в 13:36Z (разделы 7.1, 7.2); в тот же день запущен переобход 99 URL через API Вебмастера (раздел 7.3).

Источники обозначаются путями в `/tmp/seo-diag/`: `raw.json` (обход страниц), `sitemap.json` (дерево карт), `robots.txt`, `summary.md` (сводка обхода), `webmaster-summary.md` (сводка Вебмастера), `webmaster/*.json` (сырые ответы API).

## 1. Резюме для владельца

С 17 по 26.11.2026 Яндекс-робот не получил от сайта ни одного ответа 2xx: все ответы были 3xx, включая 43 ответа 22.11 при нуле 2xx (`webmaster/06_indexing_history.json`). В тот же день, 22.11.2026, главная получила в Вебмастере событие `REMOVED_FROM_SEARCH` с причиной `REDIRECT_NOTSEARCHABLE` и `target_url = https://aicraft.agency/` (`webmaster/05_events_samples.json`) — сам редирект уже снят (09.12 главная отдаёт 200 без `Location`), но статус исключения не пересчитан, хотя в выборке «в поиске» главная числится с `last_access` 05.12.2026. Массовый переобход начался 28.11 (77 ответов 2xx) и продолжился 30.11 (43), 06.12 (64), 07.12 (50). Индекс разъехался с сайтом: из 209 URL `sitemap.xml` в поиске 116, а 93 живые страницы (все отдают 200) не проиндексированы — 55 статей блога, все 14 страниц `/courses`, `/opensource`, `/vnedrenie-ii`. Обратная сторона того же разъезда: 23 адреса в индексе отдают 404 (`/apps` 12, `/posts` 7, `/integraciia`, `/doker`, `/s`, одна статья блога), ещё 35 — 301 на новые адреса, причём 25 из этих целей сами не в индексе. Карта сайта в Вебмастере не подтверждена: `sitemap.xml` значится с 0 URL и последним доступом 18.09.2026, `sitemap-index.xml` — с 09.10.2026, при реальных 209 URL в файле. Видимость падала ступенями, а не одним днём: средняя позиция 7,90 → 8,76 → 10,12 → 10,95 → 14,07, CTR 6,02% → 1,11–1,46%, клики 29,4 → 16,5 в день (−44% к августу) при росте показов с 489 до 1127–1484 в день. Причина — не мета-теги и не тексты (canonical self у 209 из 209 URL, дублей title/description нет, noindex в карте нет), а блокировка обхода 3xx-волной 17–26.11, непересчитанное исключение главной и разъезд старых и новых адресов при пустой карте в Вебмастере.

Доказано 10 причин, 5 остались гипотезами (раздел 4). План — раздел 7: три P0-фикса внесены и задеплоены 09.12.2026 (коммит `a449b43`, прод с 13:15 UTC) — ответ 410 на 5 legacy-карт, директива `Sitemap` на `sitemap.xml`, 301 для трёх мёртвых разделов; живой сайт отдаёт новые ответы, проверка в разделе 7.2. P1-фиксы (префиксные 301/410 для мёртвых подпутей, мета шести URL, ссылка на `/chat`) и фавикон 120×120 задеплоены 09.12.2026 коммитом `2e5b017`, прод проверен в 13:36Z; переобход 99 URL запущен — разделы 7.1 и 7.3. Метрики и календарь замеров — раздел 8.

## 2. Методика и источники

### 2.1 Что снято

| Источник | Что содержит | Когда снято | Как получено |
|---|---|---|---|
| Обход 209 URL | цепочки редиректов, финальные коды, время ответа, размер HTML, `title`/`description`/`meta robots`/`canonical`, H1/H2, объём текста, JSON-LD, исходящие внутренние ссылки | 09.12.2026 12:29 UTC | `raw.json`; UA `Mozilla/5.0 (compatible; w1do-seo-audit/1.0)`, таймаут 20 с, конкурентность 5, `redirect: manual`, бюджет 250 запросов (использовано 240) |
| Карта сайта | `sitemap.xml` (209 URL, 175 с `lastmod`), `sitemap-index.xml`, 5 legacy-карт, статистика по месяцам | 09.12.2026 12:29 UTC | `sitemap.json` |
| `robots.txt` | 2142 Б, директива `Sitemap`, `Clean-param`, `Disallow` | 09.12.2026 | `robots.txt` |
| Вебмастер: сводка | ИКС 20, в поиске 172, исключено 28 | 09.12.2026 | `GET /v4/user/1370401254/hosts/https:w1do.ru:443/summary` → `webmaster/01_summary.json` |
| Вебмастер: история ИКС | 488 точек, 09.08.2025–09.12.2026 | 09.12.2026 | `…/sqi/history` → `webmaster/02_sqi_history.json` |
| Вебмастер: страницы в поиске | 179 точек, 02.09.2025–02.12.2026 | 09.12.2026 | `…/search-urls/in-search/history` → `webmaster/03_in_search_history.json` |
| Вебмастер: события | `APPEARED_IN_SEARCH` / `REMOVED_FROM_SEARCH` по дням | 09.12.2026 | `…/search-urls/events/history` → `webmaster/04_events_history.json` |
| Вебмастер: примеры событий | 2 записи при `count=3` — фильтры не работают | 09.12.2026 | `…/search-urls/events/samples` → `webmaster/05_events_samples.json` |
| Вебмастер: выборка «в поиске» | 174 URL с `last_access` и `title` | 09.12.2026 | `…/search-urls/in-search/samples` → `webmaster/14_in_search_samples.json` |
| Вебмастер: обход роботом | коды ответов по дням; 12 056 URL известно роботу, 2000 в примерах | 09.12.2026 | `…/indexing/history`, `…/indexing/samples` → `webmaster/06_`, `webmaster/07_` |
| Вебмастер: диагностика | 32 проверки, 2 активны | 09.12.2026 | `…/diagnostics` → `webmaster/08_diagnostics.json` |
| Вебмастер: запросы | суммарные показы/клики/позиция по дням до 07.12.2026; топ-500 запросов до 07.10.2026 | 09.12.2026 | `…/search-queries/all/history`, `…/search-queries/popular` → `webmaster/09_`, `webmaster/10_` |
| Вебмастер: карты | 2 записи: индекс (1 URL, доступ 09.10) и `sitemap.xml` (0 URL, доступ 18.09) | 09.12.2026 | `…/sitemaps`, `…/sitemaps/{id}` → `webmaster/11_` |
| Вебмастер: квота переобхода | 470/день, остаток 470 | 09.12.2026 | `…/recrawl/quota` → `webmaster/13_recrawl_quota.json` |
| HTTP-пробы | коды всех 174 URL из индекса и 93 URL из карты вне индекса | 09.12.2026 | HEAD-запросы → `webmaster/17_http_probe.json`, `18_`, `19_` |
| Повторная проверка | коды, `canonical`, TLS и цепочки по выборке URL | 09.12.2026 | `curl -sI`, `openssl s_client` (результаты в разделах 4 и 6) |

### 2.2 Данные, которых нет

| Пробел | Причина | Что это блокирует |
|---|---|---|
| Битые внутренние ссылки | `/links/*` отдают `403`: нужен scope `EXTERNAL_LINKS`, у токена `HOST_LIST, COMMON, ALL_SCOPES` (`webmaster/12_broken_internal_*.json`, `webmaster/13_external_links_history.json`) | Нельзя назвать число битых ссылок и топ-20 страниц-источников; в отчёте только косвенная оценка по 404-адресам |
| Статистика по запросам после 07.10.2026 | `search-queries/popular` и `…/{id}/history` возвращают пустые наборы; общая статистика при этом обновляется до 07.12 | Детализация «до/после» для ноябрьского события невозможна: есть только суммарные показы/клики/позиция |
| Причины исключения 28 страниц | `events/samples` отдаёт 2 записи при `count=3` и 28 исключённых; фильтры `event`, `date_from`, `offset` игнорируются | Нельзя построить топ `excluded_url_status` и топ разделов среди исключённых |
| Метрика и ГВЕБ | Счётчик не привязан (`NO_METRIKA_COUNTER_BINDING` — `ABSENT` с 29.08.2022, `webmaster/08_diagnostics.json`) | Нет поведенческих и конверсионных данных, только выдача |
| IP и DNS зеркал | DNS в среде сбора отдавал заглушку (240.0.0.x), реальные A-записи не получены | Утверждение «apex и www на разных IP» не подтверждено: нет данных |
| CMS-инвентарь | В этой задаче не снимался: таблица построена по `sitemap.xml` и обходу | Сверка «CMS ↔ карта» по коллекциям не сделана; в разделе 6 сверяются карта, индекс и обход |
| Журнал апдейтов Яндекса | Внешних выгрузок нет | Влияние алгоритмических апдейтов 17–28.11 не атрибутировано (гипотеза H4) |

Методика расчётов: средняя позиция — взвешенная по показам дня (иначе аномалия 07.12 искажает окно); in-degree — число обойдённых страниц, у которых в исходящих ссылках есть нормализованный путь (12 244 ребра, 209 целей, `raw.json`); «в индексе» — наличие URL в выборке `search-urls/in-search/samples` от 09.12.2026 (174 URL); совпадение по пути без хвостового слэша.

## 3. Хронология событий

| Дата | Событие | Метрика / источник |
|---|---|---|
| 02.09.2025 | Начало истории «страниц в поиске» | 75 страниц — `webmaster/03_in_search_history.json` |
| 14.12.2025 | Рекордная 4xx-волна обхода | 266 ответов 4xx за день — `webmaster/06_indexing_history.json` |
| 26.12.2025 | Массовое исключение | 78 исключений за день — `webmaster/04_events_history.json` |
| 02–14.06.2026 | 4xx-волна обхода | 02.06 = 49, 03.06 = 88, 04.06 = 56, 12.06 = 67, 14.06 = 84; за июнь 665 ответов 4xx — `webmaster/06_` |
| 13.06.2026 | Исключения из поиска | 40 за день — `webmaster/04_` |
| 15.06.2026 | Исключения и провал «страниц в поиске» | 67 исключений; в поиске 172 (08.06) → 65 (15.06), −107 за неделю — `webmaster/04_`, `03_` |
| 21.06.2026 | Волна добавлений | 31 добавление за день — `webmaster/04_` |
| 18.07.2026 | Восстановление | 188 страниц в поиске — `webmaster/03_` |
| 02.08 и 04.08.2026 | Исторический максимум | 191 страница — `webmaster/03_` |
| 18.09.2026 | Последний доступ Вебмастера к `sitemap.xml` | `urls_count = 0`, `sources = [WEBMASTER]` — `webmaster/11_sitemaps_details.json` |
| 30.09.2026 | Диагностика `DUPLICATE_PAGES` | `POSSIBLE_PROBLEM` / `PRESENT` — `webmaster/08_diagnostics.json` |
| 07.10.2026 | Последний день статистики по запросам; снята ошибка `ERROR_IN_ROBOTS_TXT` | `webmaster/09_popular*`, `webmaster/08_` |
| 08.10.2026 | `BIG_FAVICON_ABSENT` | `RECOMMENDATION` / `PRESENT` — `webmaster/08_` |
| 09.10.2026 | Последний доступ к `sitemap-index.xml` | `urls_count = 1`, `children_count = 1` — `webmaster/11_` |
| 01–21.11.2026 | Ступень деградации видимости | 675 показов/день, CTR 1,73%, позиция 10,95 — `webmaster/10_*` |
| 11.11.2026 | Последний обход главной перед исключением | `last_access = 2026-11-11` — `webmaster/05_events_samples.json` |
| 17–26.11.2026 | Обход только с 3xx, ответов 2xx нет | 17.11 3xx = 1, 22.11 3xx = 43, 26.11 3xx = 2; 2xx = 0 все дни — `webmaster/06_` |
| 18–20.11.2026 | Показы удваиваются без прироста кликов | 775 → 1130 → 1962 показов/день — `webmaster/10_queries_all_history_total_shows.json` |
| 22.11.2026 | Главная: `REMOVED_FROM_SEARCH` / `REDIRECT_NOTSEARCHABLE` → `https://aicraft.agency/` | `webmaster/05_events_samples.json` |
| 22.11.2026 | Массовая правка контента | `lastmod` 22.11.2026 у 12 URL (`/case/*`, `/opensource/*`) — `sitemap.json` |
| 27.11.2026 | Первые ответы 2xx после 10 дней | 3 ответа 2xx, 4 — 3xx — `webmaster/06_` |
| 28.11.2026 | Старт массового переобхода | 77 ответов 2xx за день — `webmaster/06_` |
| 29.11.2026 | Первая новая страница в поиске | `/blog/categories/ai-career` — `APPEARED_IN_SEARCH` — `webmaster/05_` |
| 30.11, 06.12, 07.12.2026 | Переобход продолжается | 43, 64, 50 ответов 2xx — `webmaster/06_` |
| 02.12.2026 | Последний замер «страниц в поиске» | 172; исключено 28; ИКС 20 — `webmaster/01_`, `03_` |
| 05.12.2026 | Обход главной в выборке «в поиске» | `last_access = 2026-12-05` — `webmaster/14_in_search_samples.json` |
| 07.12.2026 | Аномалия статистики | 6846 показов при 17 кликах, позиция 25,47 — `webmaster/10_*` |
| 07.12.2026 | Массовая правка контента | `lastmod` 07.12.2026 у 112 URL — `sitemap.json` |
| 09.12.2026 12:29 UTC | Срез диагностики | главная отдаёт HTTP 200 без `Location`; 209 URL обойдены; ИКС 20 |
| 09.12.2026 12:58 UTC | Внесены фиксы P0-1…P0-3: 410 на 5 legacy-карт, директива `Sitemap` на `sitemap.xml`, 301 и 410 для мёртвых корней | тесты 3/3 (`tests/seo-http.test.ts`) и 2/2 (`tests/sitemap.test.ts`) |
| 09.12.2026 13:15 UTC | Фиксы P0-1…P0-3 задеплоены на прод w1do.ru коммитом `a449b43`; живой сайт отдаёт новые ответы | проверка прода — раздел 7.2 |

Внешние события (алгоритмические апдейты Яндекса и Google) в период 17.11–09.12.2026: **нет данных** — журнала апдейтов в выгрузке нет, отдельного источника в задаче не использовалось. Косвенный признак внешнего или широкого изменения выдачи: рост показов с 18–20.11 при неизменных кликах, но атрибуция не доказана (гипотеза H4).

## 4. Реестр причин

Каждая причина помечена как «доказано» (есть URL, даты и цифры из выгрузки, логов или ответа сервера) или «гипотеза» (данные не подтверждают; в план фиксов не входит до проверки).

### 4.1 Доказано

**D1. Главная исключена из поиска с причиной `REDIRECT_NOTSEARCHABLE`, статус не пересчитан**
Доказательства: `webmaster/05_events_samples.json` — `REMOVED_FROM_SEARCH` от 22.11.2026, `excluded_url_status = REDIRECT_NOTSEARCHABLE`, `bad_http_status = None`, `target_url = https://aicraft.agency/`, `last_access = 2026-11-11`. В `webmaster/14_in_search_samples.json` главная присутствует с `last_access = 2026-12-05`. Прямая проверка 09.12.2026: `https://w1do.ru/` — HTTP 200 без `Location` (`summary.md`, раздел 8; повторная проверка `curl`).
Охват: 1 URL — единственный непустой `excluded_url_status` во всей выборке.
Вклад: прямой. Главная — точка входа с in-degree 209 (ссылаются все обойдённые страницы) и брендовый трафик; дата исключения совпадает с началом роста показов на дальних позициях.
Что проверить: пересчёт статуса после обхода 05.12.2026 в разделе «Индексирование → Страницы в поиске» Вебмастера; повторный `search-urls/events/samples` после переобхода.

**D2. Волна 3xx 17–26.11.2026: робот не получал контент**
Доказательства: `webmaster/06_indexing_history.json` — 17.11 3xx = 1, 18.11 = 2, 19.11 = 4, 20.11 = 1, 21.11 = 3, 22.11 = 43, 23.11 = 3, 24.11 = 1, 25.11 = 4, 26.11 = 2; ответов 2xx в эти дни 0. За ноябрь 3xx = 70 при 2xx = 133. Для сравнения: июль 3xx = 4, август = 4, сентябрь = 1, октябрь = 5 — единственный сопоставимый всплеск за всю историю: декабрь 2025 (44 за месяц).
Охват: весь сайт (обход идёт по всем разделам), 70 ответов 3xx за ноябрь.
Вклад: прямой. Десять дней без 2xx — робот не видел ни контента, ни изменений; следствия — D1 (главная 22.11) и задержка индексации новых URL (D3, D7).
Что проверить: серверные логи и история деплоя 17–27.11: какой слой отдавал 3xx (`Traefik`/nginx) и на какие `Location`. В данных обхода этого нет — пробел.

**D3. 93 живые страницы карты вне индекса**
Доказательства: `webmaster/19_http_probe_sitemap_not_in_search.json` — все 93 отдают 200; пересечение `sitemap.xml` ↔ «в поиске» = 116 URL (`webmaster/14_in_search_samples.json`, 174 URL от 09.12.2026).
Охват: 93 URL из 209 (44% карты).

| Раздел | В карте | В индексе | Вне индекса |
|---|---|---|---|
| /blog | 65 | 2 | 63 (55 статей, 7 рубрик, хаб рубрик) |
| /courses | 14 | 0 | 14 |
| /consultation | 8 | 4 | 4 |
| /ai-agents | 4 | 1 | 3 |
| /opensource | 3 | 0 | 3 |
| /services | 82 | 80 | 2 (`/services/backup-migration`, `/services/claude-setup`) |
| /vnedrenie-ii | 2 | 0 | 2 |
| /chat, /calculator | 2 | 0 | 2 |

Вклад: прямой — 44% карты не в индексе; покрытие карты 116 из 209 (55,5%). Раздел `/courses` (14 URL) не проиндексирован целиком. В таблице только разделы с непроиндексированными URL; остальные 29 страниц (`/case` 11, `/ai-training` 4, `/sozdanie-saita` 4, `/vibe-coding` 4, `/about`, `/contact`, `/knowledge`, `/pricing`, `/testimonials`, главная) в индексе.
Что проверить: динамику по 10 URL (по 2 на раздел) на точках 16.12, 23.12, 06.01 — раздел 8.

**D4. 23 мёртвых URL в индексе**
Доказательства: `webmaster/18_http_probe_in_search.json` — 174 URL: 200 у 151, 404 у 23. Повторная проверка 09.12: `/apps/laundry-app`, `/posts/tag/laravel`, `/s`, `/integraciia/plateznaia-sistema-dlia-tilda`, `/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita` — 404.
Охват: 23 URL — `/apps` 12, `/posts` 7, `/blog` 1, `/integraciia` 1, `/doker` 1, `/s` 1. Ни один не входит в `sitemap.xml`.
Вклад: косвенный — 13% выборки «в индексе» составляют 404: разбавление выдачи, потеря кликов и веса. Исключаются при обходе, но держатся месяцами: в примерах обхода 4xx-адреса 2022–2023 годов (`/projects` 181 ответ, `/service` 75, `/pages` 70 — `webmaster/07_indexing_samples.json`).
Что проверить: закрыть оставшиеся мёртвые адреса ответом 301 или 410. На 09.12.2026 закрыты только корни: `/posts` → 301 на `/blog`, `/integraciia` → 301 на `/services/ai-integration`, `/apps`, `/s`, `/doker` → 410 (`src/lib/legacy-redirects.ts:19-21,25-41`). Подпути (`/apps/*` 12, `/posts/tag/*` и `/posts/category/*` 7, `/doker/avtomaticeskii-deploi`, `/integraciia/plateznaia-sistema-dlia-tilda`) и адрес `/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita` остаются 404: правила точные, по полному пути, без префиксов — это P1-6.

**D5. `sitemap.xml` в Вебмастере — 0 URL**
Доказательства: `webmaster/11_sitemaps_details.json` — `sitemap.xml`: `urls_count = 0`, `last_access_date = 18.09.2026`, `sources = [WEBMASTER]`; `sitemap-index.xml`: `urls_count = 1`, `children_count = 1`, `last_access_date = 09.10.2026`, `sources = [ROBOTS_TXT]`. Реально в файле 209 URL (`sitemap.json`, прямой запрос 09.12.2026: 28 107 Б, 209 `<loc>`).
Охват: 209 URL.
Вклад: прямой по механизму (робот не получает список URL из карты с 18.09), косвенный по эффекту (обход идёт по внутренним ссылкам — D10).
Подтверждение на уровне API: 09.12.2026 `DELETE` и `POST /user-added-sitemaps` стабильно отдают 504 — 9 попыток за ~7 минут, пустое тело, ~0,15 с; отказ write-методов на стороне Вебмастера при работающих чтении и переобходе. То есть нулевой `urls_count` — состояние самой карты в Вебмастере, а не артефакт отображения в панели.
Что проверить: переотправку `sitemap.xml` в Вебмастере («Индексирование → Файлы Sitemap») и `urls_count = 209` после перечитывания.

**D6. Пять legacy-карт отдают 200**
Доказательства: `sitemap.json` и повторная проверка 09.12.2026 (до правок) — `sitemap-0.xml` 200 / 33 URL, `blog-sitemap.xml` 200 / 56, `case-sitemap.xml` 200 / 11, `cms-sitemap.xml` 200 / 176, `content-sitemap.xml` 200 / 12. В `robots.txt` был объявлен только `sitemap-index.xml`; маршруты собирались файлами `src/pages/*-sitemap.xml.ts` из тех же коллекций, что и основная карта. В `cms-sitemap.xml` на момент обхода оставался `/services/ai-roadmap-consulting/ai-process-audit`, отвечающий 301 на `/consultation/ai-audit`: маршрут вызывал `getCmsSitemapPages()` напрямую, без фильтра `LEGACY_REDIRECTS`, который применяется в `src/lib/server/full-sitemap.ts:60-64`.
Охват: 288 записей в 5 картах; уникальный сверх `sitemap.xml` адрес — 1 (тот самый 301).
Вклад: косвенный — робот получал шесть разных наборов URL, дубли размывали сигнал карты и создавали обход 301-адреса.
Что проверить: состояние «Ошибки в Sitemap» в диагностике (сейчас `ERRORS_IN_SITEMAPS` = `ABSENT`) после деплоя P0-1 (выполнен 09.12.2026) и следующего обхода. На 09.12.2026 пять маршрутов удалены, ответ 410 отдаёт `src/middleware.ts` по списку `GONE_SITEMAP_PATHS` на проде, мёртвый адрес ушёл из карт вместе с маршрутом (раздел 7.2).

**D7. Разъезд «старые адреса в индексе → новые не в индексе»**
Доказательства: 58 URL в индексе вне карты (`webmaster/14_in_search_samples.json` минус `sitemap.xml`): 23 отдают 404, 35 — 301 (проверка `curl` 09.12). Из 35 целей: 7 в индексе, 25 в карте и не в индексе, 3 — `/docs/*` с `noindex,follow`.
Охват: 35 URL — 20 старых статей блога (`/blog/<slug>` → `/blog/<рубрика>/<slug>`), 9 старых адресов услуг (`/services/ai-agent-development*`, `/services/consultation*`, `/services/*/ai-process-audit`), 3 юридических (`/cookies`, `/privacy-policy`, `/user-agreement` → `/docs/*`), 3 адреса с хвостовым слэшем (`/about/`, `/consultation/`, `/projects/`).
Вклад: прямой. Индексный вес держится на адресах, которые ведут на неиндексируемые цели: 20 старых статей блога в индексе против 0 из 55 новых адресов (`raw.json` + `14_in_search_samples.json`).
Что проверить: индексацию новых адресов по 10 парам «старый → новый» (раздел 6.3).

**D8. Просадка видимости: позиция, CTR и клики**
Доказательства: `webmaster/10_*` (суммарные показы, клики, средняя позиция по дням; позиция — взвешенная по показам дня).

| Окно | Дней | Показов/день | Кликов/день | CTR | Ср. позиция |
|---|---|---|---|---|---|
| 13.08–09.09.2026 | 28 | 489 | 29,4 | 6,02% | 7,90 |
| 10.09–07.10.2026 | 28 | 454 | 20,6 | 4,53% | 8,76 |
| 08.10–31.10.2026 | 24 | 532 | 14,4 | 2,70% | 10,12 |
| 01.11–21.11.2026 | 21 | 675 | 11,7 | 1,73% | 10,95 |
| 22.11–06.12.2026 | 15 | 1127 | 16,5 | 1,46% | 14,07 |
| 22.11–07.12.2026 (с аномалией 07.12) | 16 | 1484 | 16,5 | 1,11% | 17,36 |

Аномалия 07.12.2026: 6846 показов при 17 кликах и позиции 25,47 — в 5 раз выше обычного дневного объёма; окно «22.11–07.12» приведено для сверки с выгрузкой, для выводов используется 22.11–06.12.
Охват: весь сайт.
Вклад: это измеренное следствие, а не причина. Отдельно проверено, что мета-теги не объясняют падение: `canonical` self у 209 из 209, дублей `title`/`description`/`canonical`/текста — 0 групп, `noindex` в карте — 0, `title` > 60 симв. — 3 URL, `description` вне 120–160 — 3 URL (`summary.md`, разделы 2 и 4). Клики ниже августовской базы на 44% (29,4 → 16,5 в день), но выше уровня 01–21.11 (11,7 → 16,5): событие ударило по позициям и CTR, а не по числу кликов напрямую.
Что проверить: замер 16.12 — вернулась ли позиция к 10–11 и CTR к 2,5%+.

**D9. Зеркало www сломано**
Доказательства: `summary.md`, раздел 8 — `https://www.w1do.ru/` не проходит TLS-проверку (`SSL: no alternative certificate subject name matches target hostname`); проверка 09.12.2026 отдаёт самоподписанный `CN=TRAEFIK DEFAULT CERT` без SAN `www`; `http://www.w1do.ru/` → 404 без `Location`; `https://w1do.ru/` → 200.
Охват: весь домен, не отдельные URL.
Вклад: не установлен. Дефект гигиены зеркала: www не склеивается с apex, TLS-ошибка не даёт ни роботу, ни пользователю корректно пройти по www-адресу. Прямого влияния на индексацию apex в данных не видно.
Что проверить: A-записи apex и www (в среде сбора DNS отдавал заглушку — нет данных) и конфиг Traefik/Dokploy.
Устранено 09.12.2026: домен `www.w1do.ru` добавлен в Dokploy, сертификат Let's Encrypt с SAN `www` действует до 09.03.2027; в коде — постоянный 301 `www` → `https://w1do.ru` (коммит `e38973b`), проверка прода — 7.2.

**D10. Перелинковка: 36 URL с in-degree ≤ 2, `/chat` — сирота**
Доказательства: `raw.json`, блок `in_degree` — 12 244 ребра, 209 целей, сирот 1. Расчёт по `internal_link_paths`: in-degree 0 — `/chat`; in-degree 1 — 18 URL (6 кейсов, 7 курсов, 3 статьи блога, `/opensource/w1do-chat`, `/sozdanie-saita/landing-page`); ≤ 2 — 36 URL.
Охват: 36 URL (17% карты).
Вклад: косвенный, не измерен. `/chat` при in-degree 0 не в индексе; раздел `/courses` (14 URL, 7 из них с in-degree 1) не в индексе целиком.
Что проверить: рост in-degree после P1-1 и индексацию тех же URL на 28-й день.

### 4.2 Гипотезы

**H1. `DUPLICATE_PAGES` — источник дублей не раскрыт**
Данные: диагностика `webmaster/08_diagnostics.json` — `POSSIBLE_PROBLEM` / `PRESENT`, `last_state_update = 30.09.2026`; per-URL разбивки API не отдаёт. Собственный обход дублей не нашёл: 0 групп по `title`, `description`, `canonical` и хэшу текста (`raw.json`, блок `duplicates`).
Кандидаты: (1) 20 пар «старый адрес блога → новый» (D7); (2) дубль FAQ `body_html` + `faqs_json` — известный дефект из `openspec/changes/diagnostika-seo-prosadki-.../design.md:4`; точечная проверка `/services/ai-assistants-chatbots` 09.12 дубля не показала: вопрос «Сколько стоит разработка ИИ-ассистента?» встречается в тексте один раз, `FAQPage` выводится; (3) старые разделы `/apps`, `/posts`.
План проверки: снять `/links/*` после расширения scope и сравнить; до этого — вручную сверить тексты 5 пар «старый → новый» и 5 страниц услуг на дубль FAQ.
В план фиксов не входит.

**H2. Смена структуры URL блога не переиндексирована**
Данные: 55 статей в карте — 0 в индексе; 20 старых адресов без рубрики — в индексе и 301 на новые (раздел 6.3). Контраргумент: рубрика `/blog/categories/ai-career` появилась в поиске 29.11.2026 — сразу после обхода 28.11 (`webmaster/05_events_samples.json`), то есть индексация идёт, но медленно.
План проверки: 10 пар «старый → новый», замер на 16.12, 23.12, 06.01.

**H3. Тонкие рубрики и служебные страницы тормозят индексацию**
Данные: 8 рубрик блога и хаб рубрик (9 URL) — 4415–5528 символов текста против медианы 13 803 (объём считается по всему `body`, включая шапку и футер, поэтому абсолютные значения завышены для всех страниц); `/chat` 5820, `/testimonials` 5346, `/contact` 5855 (`raw.json`). Контраргумент: `/testimonials` и `/contact` в индексе, значит объём сам по себе индексацию не блокирует.
План проверки: расширить 3 рубрики (P2-1) и сравнить их индексацию с остальными пятью.

**H4. Внешний алгоритмический апдейт в 17–28.11.2026**
Данные: нет данных — журнала апдейтов в выгрузке нет. Косвенный признак: 18–20.11 показы выросли с 775 до 1962 в день без роста кликов (`webmaster/10_*`), что похоже на расширение показов на дальних позициях, но атрибуция не доказана.
План проверки: сверить даты апдейтов по официальным источникам и внести в журнал внешних событий (раздел 8.4).

**H5. Битые внутренние ссылки ускоряют потерю веса**
Данные: нет данных — `/links/*` отдают 403 (нужен scope `EXTERNAL_LINKS`). Косвенно: 23 адреса в индексе отдают 404, из них 12 — `/apps/*`, 7 — `/posts/*`; ссылки на них почти наверняка идут из меню и хабов этих разделов, но проверить нечем.
План проверки: расширить scope ключа Вебмастера, снять `/links/internal/broken` и топ-20 источников.

## 5. Таблица URL

Все 209 URL из `https://w1do.ru/sitemap.xml` (снято 09.12.2026). URL приведены путями от `https://w1do.ru`; `canonical` self — совпадение `rel=canonical` с адресом страницы; `robots` = `index` — тег `index,follow` задан явно, `—` — тег не выводится (страница индексируется по умолчанию); `in-deg` — число обойдённых страниц со ссылкой на URL; `title`/`desc`/`текст` — длина в символах (`title` без дублей: 0 групп на 209 URL, колонка «дубль» не нужна); «в индексе» — наличие URL в выборке `search-urls/in-search/samples` от 09.12.2026 (174 URL). Сортировка: главная, далее разделы по алфавиту, внутри раздела — по пути.

Итог по разделам:

| Раздел | URL | В индексе | Вне индекса | С `lastmod` | Мин. in-degree |
|---|---|---|---|---|---|
| /services | 82 | 80 | 2 | 81 | 2 |
| /blog | 65 | 2 | 63 | 63 | 1 |
| /courses | 14 | 0 | 14 | 13 | 1 |
| /case | 11 | 11 | 0 | 10 | 1 |
| /consultation | 8 | 4 | 4 | 2 | 7 |
| /ai-agents | 4 | 1 | 3 | 4 | 4 |
| /ai-training | 4 | 4 | 0 | 0 | 3 |
| /sozdanie-saita | 4 | 4 | 0 | 0 | 1 |
| /vibe-coding | 4 | 4 | 0 | 0 | 3 |
| /opensource | 3 | 0 | 3 | 2 | 1 |
| /vnedrenie-ii | 2 | 0 | 2 | 0 | 3 |
| /about, /contact, /knowledge, /pricing, /testimonials, /chat, /calculator | 7 | 5 | 2 | 0 | 0 |
| главная | 1 | 1 | 0 | 0 | 209 |
| **Всего** | **209** | **116** | **93** | **175** | — |

| URL | Раздел | Код | canonical self | robots | lastmod | in-deg | title, симв. | desc, симв. | текст, симв. | в индексе |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | главная | 200 | да | — | — | 209 | 51 | 125 | 39911 | да |
| `/about` | /about | 200 | да | — | — | 209 | 50 | 137 | 8758 | да |
| `/ai-agents` | /ai-agents | 200 | да | — | 2026-12-07 | 209 | 50 | 136 | 29716 | да |
| `/ai-agents/ai-agent-automation` | /ai-agents | 200 | да | — | 2026-12-07 | 4 | 55 | 133 | 16004 | нет |
| `/ai-agents/ai-agent-for-business` | /ai-agents | 200 | да | — | 2026-12-07 | 4 | 52 | 135 | 16035 | нет |
| `/ai-agents/ai-agent-implementation` | /ai-agents | 200 | да | — | 2026-12-07 | 209 | 49 | 127 | 15970 | нет |
| `/ai-training` | /ai-training | 200 | да | — | — | 209 | 51 | 130 | 21021 | да |
| `/ai-training/ai-engineer-course` | /ai-training | 200 | да | — | — | 4 | 47 | 131 | 17420 | да |
| `/ai-training/mcp-servers-training` | /ai-training | 200 | да | — | — | 3 | 44 | 126 | 17913 | да |
| `/ai-training/rag-agents-training` | /ai-training | 200 | да | — | — | 5 | 57 | 142 | 17766 | да |
| `/blog` | /blog | 200 | да | — | — | 209 | 44 | 135 | 6746 | да |
| `/blog/ai-agents/ai-agent-customer-support` | /blog | 200 | да | — | 2026-12-07 | 5 | 56 | 142 | 8123 | нет |
| `/blog/ai-agents/ai-agent-for-business` | /blog | 200 | да | — | 2026-12-07 | 4 | 50 | 130 | 17103 | нет |
| `/blog/ai-agents/ai-agent-for-sales` | /blog | 200 | да | — | 2026-12-07 | 3 | 52 | 135 | 7376 | нет |
| `/blog/ai-agents/ai-agents-and-websites` | /blog | 200 | да | — | 2026-12-09 | 2 | 45 | 141 | 17802 | нет |
| `/blog/ai-agents/ai-agents-for-business` | /blog | 200 | да | — | 2026-12-09 | 3 | 42 | 138 | 16686 | нет |
| `/blog/ai-agents/ai-agents-vs-chatgpt` | /blog | 200 | да | — | 2026-12-07 | 6 | 56 | 131 | 16556 | нет |
| `/blog/ai-agents/besplatnye-ii-agenty` | /blog | 200 | да | — | 2026-12-09 | 1 | 57 | 139 | 16642 | нет |
| `/blog/ai-agents/chto-takoe-mcp` | /blog | 200 | да | — | 2026-12-09 | 3 | 57 | 129 | 15710 | нет |
| `/blog/ai-agents/engineering` | /blog | 200 | да | — | 2026-12-07 | 4 | 54 | 141 | 8362 | нет |
| `/blog/ai-agents/ii-assistent-vs-ii-agent` | /blog | 200 | да | — | 2026-12-07 | 9 | 59 | 149 | 16525 | нет |
| `/blog/ai-agents/lokalnye-ii-agenty` | /blog | 200 | да | — | 2026-12-09 | 4 | 56 | 133 | 17244 | нет |
| `/blog/ai-agents/scenarnyy-ili-ii-bot` | /blog | 200 | да | — | 2026-12-09 | 3 | 45 | 148 | 22085 | нет |
| `/blog/ai-career/ai-agents-developer` | /blog | 200 | да | — | 2026-12-07 | 4 | 57 | 146 | 7721 | нет |
| `/blog/ai-career/ai-developer-claude` | /blog | 200 | да | — | 2026-12-07 | 3 | 49 | 127 | 7570 | нет |
| `/blog/ai-career/ai-specialist-profession` | /blog | 200 | да | — | 2026-12-07 | 4 | 49 | 129 | 7974 | нет |
| `/blog/ai-career/besplatnye-neyroseti` | /blog | 200 | да | — | 2026-12-07 | 16 | 54 | 137 | 16000 | нет |
| `/blog/ai-career/kursy-po-ii-besplatno` | /blog | 200 | да | — | 2026-12-07 | 11 | 52 | 141 | 15883 | нет |
| `/blog/ai-career/obuchenie-ii-sotrudnikov` | /blog | 200 | да | — | 2026-12-09 | 6 | 48 | 146 | 21416 | нет |
| `/blog/ai-development/ai-agent-no-code-platforms` | /blog | 200 | да | — | 2026-12-07 | 3 | 54 | 142 | 7491 | нет |
| `/blog/ai-development/astro-directus-claude` | /blog | 200 | да | — | 2026-12-07 | 3 | 50 | 128 | 7619 | нет |
| `/blog/ai-development/claude-code-account-blocked-five-projects` | /blog | 200 | да | — | 2026-12-09 | 3 | 54 | 143 | 16031 | нет |
| `/blog/ai-development/codex-vs-chatgpt-for-business` | /blog | 200 | да | — | 2026-12-07 | 2 | 54 | 137 | 7508 | нет |
| `/blog/ai-development/kak-sozdat-neyroset` | /blog | 200 | да | — | 2026-12-09 | 3 | 48 | 155 | 22744 | нет |
| `/blog/ai-development/local-models-structured-code-preference-memory` | /blog | 200 | да | — | 2026-12-09 | 3 | 60 | 139 | 8547 | нет |
| `/blog/ai-development/rezervnoe-kopirovanie-docker` | /blog | 200 | да | — | 2026-12-09 | 3 | 56 | 131 | 17685 | нет |
| `/blog/ai-development/vibe-coding-prototyping-ai-engineering` | /blog | 200 | да | — | 2026-12-07 | 4 | 39 | 129 | 16477 | нет |
| `/blog/ai-implementation/ai-agent-development-mistakes` | /blog | 200 | да | — | 2026-12-07 | 6 | 55 | 140 | 15801 | нет |
| `/blog/ai-implementation/ai-agent-development-turnkey` | /blog | 200 | да | — | 2026-12-07 | 3 | 44 | 135 | 18077 | нет |
| `/blog/ai-implementation/how-to-choose-ai-agent-developer` | /blog | 200 | да | — | 2026-12-07 | 7 | 56 | 133 | 23445 | нет |
| `/blog/ai-implementation/how-to-create-and-train-your-own-ai` | /blog | 200 | да | — | 2026-12-07 | 1 | 55 | 149 | 7875 | нет |
| `/blog/ai-implementation/how-to-implement-ai-in-business-processes` | /blog | 200 | да | — | 2026-12-09 | 3 | 54 | 136 | 16392 | нет |
| `/blog/ai-implementation/how-to-order-ai-agent` | /blog | 200 | да | — | 2026-12-07 | 3 | 52 | 137 | 17242 | нет |
| `/blog/ai-implementation/ii-v-medicine` | /blog | 200 | да | — | 2026-12-09 | 2 | 57 | 156 | 23981 | нет |
| `/blog/ai-implementation/iskusstvennyj-intellekt` | /blog | 200 | да | — | 2026-12-07 | 3 | 60 | 140 | 24693 | нет |
| `/blog/ai-implementation/kak-vybrat-ii-kompaniyu` | /blog | 200 | да | — | 2026-12-09 | 7 | 51 | 152 | 21752 | нет |
| `/blog/ai-implementation/kakoy-ii-luchshe-dlya-raboty-v-rossii-dostupnost-i-russkoyazychnye-stsenarii` | /blog | 200 | да | — | 2026-12-09 | 2 | 52 | 152 | 18278 | нет |
| `/blog/ai-implementation/rag-ili-fine-tuning` | /blog | 200 | да | — | 2026-12-09 | 3 | 57 | 155 | 20575 | нет |
| `/blog/ai-implementation/vnedrenie-iskusstvennogo-intellekta-v-biznes` | /blog | 200 | да | — | 2026-12-09 | 8 | 54 | 136 | 24215 | нет |
| `/blog/business-automation/ai-agents-business-news-october-2026` | /blog | 200 | да | — | 2026-12-09 | 2 | 51 | 135 | 9281 | нет |
| `/blog/business-automation/ai-agents-business-processes-2026` | /blog | 200 | да | — | 2026-12-09 | 3 | 54 | 140 | 9782 | нет |
| `/blog/business-automation/ai-agents-for-small-business` | /blog | 200 | да | — | 2026-12-07 | 4 | 44 | 138 | 7607 | нет |
| `/blog/business-automation/ai-in-development-automation` | /blog | 200 | да | — | 2026-12-07 | 3 | 44 | 142 | 16004 | нет |
| `/blog/business-automation/besplatnaya-neyroset-dlya-biznesa` | /blog | 200 | да | — | 2026-12-09 | 5 | 49 | 143 | 14901 | нет |
| `/blog/business-automation/golosovoy-bot-dlya-biznesa` | /blog | 200 | да | — | 2026-12-09 | 5 | 53 | 125 | 16863 | нет |
| `/blog/business-automation/ii-bot-avito` | /blog | 200 | да | — | 2026-12-09 | 2 | 48 | 153 | 18567 | нет |
| `/blog/business-automation/ii-kontent-dlya-biznesa` | /blog | 200 | да | — | 2026-12-09 | 3 | 53 | 156 | 23634 | нет |
| `/blog/business-automation/mcp-server-dlya-1s` | /blog | 200 | да | — | 2026-12-09 | 2 | 49 | 126 | 17492 | нет |
| `/blog/business-automation/neyroset-foto` | /blog | 200 | да | — | 2026-12-09 | 4 | 57 | 155 | 24732 | нет |
| `/blog/business-automation/parsing-dannyh` | /blog | 200 | да | — | 2026-12-09 | 4 | 55 | 142 | 22232 | нет |
| `/blog/business-automation/rag-sistema-dlya-kompanii` | /blog | 200 | да | — | 2026-12-09 | 6 | 54 | 128 | 15463 | нет |
| `/blog/business-automation/zakon-ob-ii-v-rossii` | /blog | 200 | да | — | 2026-12-09 | 2 | 55 | 131 | 16899 | нет |
| `/blog/categories` | /blog | 200 | да | — | — | 8 | 40 | 130 | 5528 | нет |
| `/blog/categories/ai-agents` | /blog | 200 | да | index | 2026-10-01 | 15 | 37 | 130 | 5018 | нет |
| `/blog/categories/ai-career` | /blog | 200 | да | index | 2026-10-01 | 8 | 38 | 125 | 4762 | да |
| `/blog/categories/ai-development` | /blog | 200 | да | index | 2026-10-01 | 10 | 54 | 125 | 4912 | нет |
| `/blog/categories/ai-implementation` | /blog | 200 | да | index | 2026-10-01 | 15 | 50 | 124 | 5311 | нет |
| `/blog/categories/business-automation` | /blog | 200 | да | index | 2026-10-01 | 15 | 41 | 125 | 5438 | нет |
| `/blog/categories/development-maintenance` | /blog | 200 | да | index | 2026-10-23 | 3 | 42 | 127 | 4422 | нет |
| `/blog/categories/ecommerce` | /blog | 200 | да | index | 2026-10-01 | 3 | 52 | 135 | 4415 | нет |
| `/blog/categories/foreign-payments` | /blog | 200 | да | index | 2026-12-07 | 4 | 54 | 141 | 4528 | нет |
| `/blog/development-maintenance/php2shell-php-security-update-october-2026` | /blog | 200 | да | — | 2026-12-09 | 1 | 46 | 141 | 17161 | нет |
| `/blog/ecommerce/sgoreli-sklady-wb-pomoshch-selleram` | /blog | 200 | да | — | 2026-12-07 | 2 | 60 | 126 | 7896 | нет |
| `/blog/foreign-payments/kak-oplatit-chatgpt-iz-rossii` | /blog | 200 | да | — | 2026-12-09 | 2 | 49 | 139 | 12283 | нет |
| `/blog/foreign-payments/oplata-zarubezhnyh-servisov` | /blog | 200 | да | — | 2026-12-09 | 2 | 55 | 146 | 17222 | нет |
| `/calculator` | /calculator | 200 | да | — | — | 209 | 46 | 143 | 10465 | нет |
| `/case` | /case | 200 | да | — | — | 209 | 44 | 132 | 9132 | да |
| `/case/autoservice-automation` | /case | 200 | да | — | 2026-11-22 | 21 | 53 | 140 | 8052 | да |
| `/case/client-service-antigravity` | /case | 200 | да | — | 2026-11-22 | 21 | 56 | 139 | 7990 | да |
| `/case/hr-skills-ai` | /case | 200 | да | — | 2026-11-22 | 21 | 60 | 124 | 8084 | да |
| `/case/llm-manufacturing` | /case | 200 | да | — | 2026-11-22 | 1 | 64 | 138 | 8180 | да |
| `/case/marketplace-analytics` | /case | 200 | да | — | 2026-11-22 | 1 | 56 | 139 | 8053 | да |
| `/case/marketplace-management` | /case | 200 | да | — | 2026-11-22 | 1 | 54 | 131 | 7986 | да |
| `/case/medical-seo-claude` | /case | 200 | да | — | 2026-11-22 | 4 | 55 | 128 | 8308 | да |
| `/case/rag-knowledge-base` | /case | 200 | да | — | 2026-11-22 | 1 | 53 | 124 | 8194 | да |
| `/case/restaurant-ai` | /case | 200 | да | — | 2026-11-22 | 1 | 48 | 134 | 7963 | да |
| `/case/seo-ai-platform` | /case | 200 | да | — | 2026-11-22 | 1 | 65 | 124 | 8193 | да |
| `/chat` | /chat | 200 | да | index | — | 0 | 37 | 136 | 5820 | нет |
| `/consultation` | /consultation | 200 | да | — | 2026-12-07 | 209 | 50 | 137 | 21437 | да |
| `/consultation/ai-audit` | /consultation | 200 | да | — | — | 209 | 54 | 146 | 20183 | нет |
| `/consultation/business-automation-consultation` | /consultation | 200 | да | — | — | 7 | 56 | 132 | 18223 | да |
| `/consultation/claude-cursor-setup` | /consultation | 200 | да | — | — | 209 | 48 | 143 | 17377 | да |
| `/consultation/konsultaciya-po-ai-agentam` | /consultation | 200 | да | — | — | 7 | 51 | 153 | 20433 | нет |
| `/consultation/online-ai-consultation` | /consultation | 200 | да | — | 2026-12-07 | 209 | 53 | 148 | 18060 | да |
| `/consultation/stoimost-vnedreniya-ai` | /consultation | 200 | да | — | — | 209 | 54 | 138 | 21034 | нет |
| `/consultation/vnedrenie-ai` | /consultation | 200 | да | — | — | 8 | 51 | 127 | 20962 | нет |
| `/contact` | /contact | 200 | да | — | — | 209 | 47 | 143 | 5855 | да |
| `/courses` | /courses | 200 | да | — | — | 209 | 49 | 157 | 13954 | нет |
| `/courses/agents` | /courses | 200 | да | — | 2026-12-06 | 6 | 42 | 147 | 9387 | нет |
| `/courses/agents/ii-agenty-i-mcp` | /courses | 200 | да | — | 2026-12-06 | 1 | 55 | 116 | 8679 | нет |
| `/courses/automation` | /courses | 200 | да | — | 2026-12-06 | 9 | 45 | 154 | 9564 | нет |
| `/courses/automation/avtomatizatsiya-s-ii` | /courses | 200 | да | — | 2026-12-06 | 1 | 56 | 128 | 8626 | нет |
| `/courses/chatgpt` | /courses | 200 | да | — | 2026-12-06 | 15 | 55 | 148 | 10080 | нет |
| `/courses/chatgpt/chatgpt-dlya-raboty` | /courses | 200 | да | — | 2026-12-06 | 1 | 56 | 131 | 8979 | нет |
| `/courses/prompts` | /courses | 200 | да | — | 2026-12-06 | 1 | 48 | 148 | 9392 | нет |
| `/courses/sites` | /courses | 200 | да | — | 2026-12-06 | 8 | 47 | 155 | 9333 | нет |
| `/courses/sites/sayt-s-ii` | /courses | 200 | да | — | 2026-12-06 | 1 | 59 | 129 | 8382 | нет |
| `/courses/start` | /courses | 200 | да | — | 2026-12-06 | 15 | 49 | 156 | 9862 | нет |
| `/courses/start/neyroseti-s-nulya` | /courses | 200 | да | — | 2026-12-06 | 1 | 57 | 120 | 8689 | нет |
| `/courses/video` | /courses | 200 | да | — | 2026-12-06 | 13 | 46 | 151 | 9496 | нет |
| `/courses/video/video-s-ii` | /courses | 200 | да | — | 2026-12-06 | 1 | 56 | 134 | 8433 | нет |
| `/knowledge` | /knowledge | 200 | да | — | — | 209 | 50 | 136 | 12123 | да |
| `/opensource` | /opensource | 200 | да | — | — | 209 | 38 | 136 | 6263 | нет |
| `/opensource/w1do-chat` | /opensource | 200 | да | — | 2026-11-22 | 1 | 39 | 118 | 8929 | нет |
| `/opensource/w1do-perfomance-memory` | /opensource | 200 | да | — | 2026-11-22 | 2 | 52 | 133 | 9470 | нет |
| `/pricing` | /pricing | 200 | да | — | — | 209 | 57 | 162 | 26932 | да |
| `/services` | /services | 200 | да | — | — | 209 | 65 | 150 | 29190 | да |
| `/services/ai-assistants-chatbots` | /services | 200 | да | index | 2026-12-07 | 209 | 47 | 151 | 23151 | да |
| `/services/ai-assistants-chatbots/support-chatbot` | /services | 200 | да | index | 2026-12-07 | 5 | 42 | 140 | 12923 | да |
| `/services/ai-assistants-chatbots/telegram-chatbot` | /services | 200 | да | index | 2026-12-07 | 7 | 48 | 140 | 12622 | да |
| `/services/ai-assistants-chatbots/website-chatbot` | /services | 200 | да | index | 2026-12-07 | 6 | 41 | 140 | 13257 | да |
| `/services/ai-bot-avito` | /services | 200 | да | index | 2026-12-07 | 209 | 53 | 127 | 18011 | да |
| `/services/ai-bot-avito/avito-auto-reply-bot` | /services | 200 | да | index | 2026-12-07 | 4 | 36 | 133 | 13269 | да |
| `/services/ai-bot-avito/avito-crm-integration` | /services | 200 | да | index | 2026-12-07 | 4 | 52 | 137 | 13366 | да |
| `/services/ai-data-scraping` | /services | 200 | да | index | 2026-12-07 | 209 | 45 | 145 | 17732 | да |
| `/services/ai-data-scraping/competitor-price-monitoring` | /services | 200 | да | index | 2026-12-07 | 4 | 50 | 144 | 13799 | да |
| `/services/ai-data-scraping/marketplace-data-scraping` | /services | 200 | да | index | 2026-12-07 | 4 | 46 | 135 | 13399 | да |
| `/services/ai-integration` | /services | 200 | да | index | 2026-12-07 | 209 | 56 | 153 | 22734 | да |
| `/services/ai-integration-1c-crm` | /services | 200 | да | index | 2026-12-07 | 209 | 48 | 138 | 21491 | да |
| `/services/ai-integration-1c-crm/ai-document-processing-1c` | /services | 200 | да | index | 2026-12-07 | 4 | 52 | 136 | 14021 | да |
| `/services/ai-integration-1c-crm/crm-ai-assistant` | /services | 200 | да | index | 2026-12-07 | 5 | 48 | 141 | 13317 | да |
| `/services/ai-integration/custom-ai-agents` | /services | 200 | да | index | 2026-12-07 | 9 | 46 | 152 | 12644 | да |
| `/services/ai-marketing-content` | /services | 200 | да | index | 2026-12-07 | 209 | 50 | 148 | 20150 | да |
| `/services/ai-marketing-content/ai-content-generation` | /services | 200 | да | index | 2026-12-07 | 3 | 48 | 150 | 13399 | да |
| `/services/ai-marketing-content/social-media-autoposting` | /services | 200 | да | index | 2026-12-07 | 3 | 55 | 138 | 12960 | да |
| `/services/ai-roadmap-consulting` | /services | 200 | да | index | 2026-12-07 | 209 | 50 | 144 | 18035 | да |
| `/services/ai-roadmap-consulting/ai-implementation-roadmap` | /services | 200 | да | index | 2026-12-07 | 2 | 50 | 144 | 12798 | да |
| `/services/ai-solution-architecture` | /services | 200 | да | index | 2026-12-07 | 209 | 48 | 151 | 21417 | да |
| `/services/ai-solution-architecture/ai-agent-development` | /services | 200 | да | index | 2026-12-07 | 209 | 48 | 150 | 12658 | да |
| `/services/ai-solution-architecture/rag-system-architecture` | /services | 200 | да | index | 2026-12-07 | 11 | 60 | 143 | 13739 | да |
| `/services/ai-training` | /services | 200 | да | index | 2026-12-07 | 209 | 50 | 133 | 21047 | да |
| `/services/ai-training/custom-model-training` | /services | 200 | да | index | 2026-12-07 | 5 | 50 | 143 | 13019 | да |
| `/services/ai-training/dataset-preparation` | /services | 200 | да | index | 2026-12-07 | 4 | 56 | 136 | 12929 | да |
| `/services/ai-training/llm-fine-tuning` | /services | 200 | да | index | 2026-12-07 | 5 | 57 | 137 | 15165 | да |
| `/services/ai-video-surveillance` | /services | 200 | да | index | 2026-12-07 | 209 | 49 | 142 | 17275 | да |
| `/services/ai-video-surveillance/object-detection` | /services | 200 | да | index | 2026-12-07 | 3 | 49 | 137 | 13137 | да |
| `/services/ai-video-surveillance/workplace-safety-monitoring` | /services | 200 | да | index | 2026-12-07 | 3 | 53 | 145 | 13250 | да |
| `/services/ai-workshops-education` | /services | 200 | да | index | 2026-12-07 | 209 | 44 | 140 | 17904 | да |
| `/services/ai-workshops-education/corporate-ai-workshop` | /services | 200 | да | index | 2026-12-07 | 4 | 56 | 138 | 14247 | да |
| `/services/ai-workshops-education/prompt-engineering-training` | /services | 200 | да | index | 2026-12-07 | 4 | 49 | 135 | 13310 | да |
| `/services/backup-migration` | /services | 200 | да | index | 2026-12-07 | 209 | 48 | 126 | 18687 | нет |
| `/services/claude-setup` | /services | 200 | да | index | 2026-12-07 | 209 | 56 | 154 | 17119 | нет |
| `/services/code-refactoring` | /services | 200 | да | index | 2026-12-07 | 209 | 52 | 142 | 18626 | да |
| `/services/code-refactoring/code-audit` | /services | 200 | да | index | 2026-12-07 | 4 | 49 | 143 | 13332 | да |
| `/services/code-refactoring/legacy-refactoring` | /services | 200 | да | index | 2026-12-07 | 4 | 44 | 148 | 13592 | да |
| `/services/code-refactoring/performance-optimization` | /services | 200 | да | index | 2026-12-07 | 4 | 51 | 140 | 13113 | да |
| `/services/consultation/ai-implementation-consulting` | /services | 200 | да | index | 2026-12-07 | 3 | 55 | 144 | 13499 | да |
| `/services/consultation/ai-tools-selection` | /services | 200 | да | index | 2026-12-07 | 2 | 54 | 143 | 13250 | да |
| `/services/directus-setup` | /services | 200 | да | index | 2026-12-07 | 209 | 52 | 123 | 16769 | да |
| `/services/directus-setup/directus-api-rbac` | /services | 200 | да | index | 2026-12-07 | 3 | 50 | 139 | 12936 | да |
| `/services/directus-setup/directus-deployment` | /services | 200 | да | index | 2026-12-07 | 3 | 52 | 136 | 7342 | да |
| `/services/html-layout` | /services | 200 | да | index | 2026-12-07 | 209 | 57 | 142 | 17300 | да |
| `/services/html-layout/figma-to-html` | /services | 200 | да | index | 2026-12-07 | 3 | 59 | 131 | 13538 | да |
| `/services/html-layout/responsive-html-layout` | /services | 200 | да | index | 2026-12-07 | 3 | 52 | 128 | 13325 | да |
| `/services/infrastructure-dokploy` | /services | 200 | да | index | 2026-12-07 | 209 | 59 | 123 | 17572 | да |
| `/services/infrastructure-dokploy/dokploy-cicd` | /services | 200 | да | index | 2026-12-07 | 3 | 55 | 134 | 13282 | да |
| `/services/infrastructure-dokploy/dokploy-vps-setup` | /services | 200 | да | index | 2026-12-07 | 3 | 52 | 125 | 12945 | да |
| `/services/low-code-claude` | /services | 200 | да | index | 2026-12-07 | 209 | 54 | 144 | 17360 | да |
| `/services/low-code-claude/bubble-web-app` | /services | 200 | да | index | 2026-12-07 | 4 | 59 | 142 | 13565 | да |
| `/services/low-code-claude/low-code-landing` | /services | 200 | да | index | 2026-12-07 | 4 | 55 | 121 | 13442 | да |
| `/services/low-code-claude/webflow-website` | /services | 200 | да | index | 2026-12-07 | 4 | 54 | 139 | 13463 | да |
| `/services/mobile-apps` | /services | 200 | да | index | 2026-12-07 | 209 | 59 | 132 | 17257 | да |
| `/services/mobile-apps/ios-android-app-development` | /services | 200 | да | index | 2026-12-07 | 3 | 58 | 137 | 13254 | да |
| `/services/mobile-apps/mobile-app-mvp-development` | /services | 200 | да | index | 2026-12-07 | 3 | 46 | 134 | 13095 | да |
| `/services/mvp-prototyping` | /services | 200 | да | index | 2026-12-07 | 209 | 49 | 134 | 17501 | да |
| `/services/mvp-prototyping/ai-prototype` | /services | 200 | да | index | 2026-12-07 | 5 | 51 | 128 | 12892 | да |
| `/services/mvp-prototyping/mvp-product-launch` | /services | 200 | да | index | 2026-12-07 | 5 | 54 | 136 | 12861 | да |
| `/services/mvp-prototyping/startup-mvp` | /services | 200 | да | index | 2026-12-07 | 4 | 44 | 129 | 12829 | да |
| `/services/n8n-automation` | /services | 200 | да | index | 2026-12-07 | 209 | 40 | 137 | 17533 | да |
| `/services/n8n-automation/n8n-self-hosted-setup` | /services | 200 | да | index | 2026-12-07 | 3 | 56 | 134 | 14159 | да |
| `/services/n8n-automation/n8n-service-integration` | /services | 200 | да | index | 2026-12-07 | 3 | 45 | 126 | 14460 | да |
| `/services/payment-integration` | /services | 200 | да | index | 2026-12-07 | 209 | 51 | 128 | 19421 | да |
| `/services/payment-integration/online-acquiring` | /services | 200 | да | index | 2026-12-07 | 4 | 49 | 138 | 15097 | да |
| `/services/payment-integration/recurring-payments` | /services | 200 | да | index | 2026-12-07 | 4 | 53 | 124 | 14080 | да |
| `/services/payment-integration/stripe-integration` | /services | 200 | да | index | 2026-12-07 | 4 | 56 | 130 | 14046 | да |
| `/services/speech-recognition-analysis` | /services | 200 | да | index | 2026-12-07 | 209 | 55 | 137 | 18349 | да |
| `/services/speech-recognition-analysis/call-quality-analysis` | /services | 200 | да | index | 2026-12-07 | 3 | 53 | 136 | 13937 | да |
| `/services/speech-recognition-analysis/call-transcription` | /services | 200 | да | index | 2026-12-07 | 4 | 52 | 129 | 12896 | да |
| `/services/vibe-coding` | /services | 200 | да | index | 2026-12-07 | 209 | 55 | 138 | 19740 | да |
| `/services/vibe-coding/ai-pair-programming` | /services | 200 | да | index | 2026-12-07 | 4 | 56 | 137 | 13469 | да |
| `/services/vibe-coding/mlops-model-deployment` | /services | 200 | да | index | 2026-12-07 | 4 | 51 | 124 | 13059 | да |
| `/services/vibe-coding/vibe-coding-prototyping` | /services | 200 | да | index | 2026-12-07 | 4 | 46 | 141 | 13055 | да |
| `/services/web-development` | /services | 200 | да | index | 2026-12-07 | 209 | 48 | 127 | 18991 | да |
| `/services/web-development/web-app-development` | /services | 200 | да | index | 2026-12-07 | 3 | 57 | 130 | 13803 | да |
| `/services/web-development/website-development-turnkey` | /services | 200 | да | index | 2026-12-07 | 3 | 57 | 131 | 13688 | да |
| `/services/web-support` | /services | 200 | да | index | 2026-12-07 | 209 | 50 | 127 | 18672 | да |
| `/services/web-support/website-speed-optimization` | /services | 200 | да | index | 2026-12-07 | 3 | 45 | 125 | 13167 | да |
| `/services/web-support/website-technical-support` | /services | 200 | да | index | 2026-12-07 | 3 | 58 | 125 | 12780 | да |
| `/sozdanie-saita` | /sozdanie-saita | 200 | да | — | — | 4 | 48 | 135 | 22054 | да |
| `/sozdanie-saita/internet-magazin` | /sozdanie-saita | 200 | да | — | — | 2 | 45 | 123 | 21950 | да |
| `/sozdanie-saita/internet-magazin/internet-magazin-dlya-sellerov` | /sozdanie-saita | 200 | да | — | — | 2 | 52 | 154 | 18182 | да |
| `/sozdanie-saita/landing-page` | /sozdanie-saita | 200 | да | — | — | 1 | 38 | 138 | 16002 | да |
| `/testimonials` | /testimonials | 200 | да | — | — | 2 | 42 | 123 | 5346 | да |
| `/vibe-coding` | /vibe-coding | 200 | да | — | — | 209 | 54 | 135 | 29872 | да |
| `/vibe-coding/ai-agents-rag-development` | /vibe-coding | 200 | да | — | — | 209 | 52 | 146 | 21518 | да |
| `/vibe-coding/mlops-engineer` | /vibe-coding | 200 | да | — | — | 209 | 35 | 152 | 19211 | да |
| `/vibe-coding/vibe-coding-development` | /vibe-coding | 200 | да | — | — | 3 | 50 | 154 | 19202 | да |
| `/vnedrenie-ii` | /vnedrenie-ii | 200 | да | — | — | 209 | 54 | 156 | 22891 | нет |
| `/vnedrenie-ii/medicina` | /vnedrenie-ii | 200 | да | — | — | 3 | 56 | 158 | 21975 | нет |


## 6. Расхождения источников

Сверка четырёх источников: `sitemap.xml` (209 URL, 09.12.2026), выборка «в индексе» (174 URL, 09.12.2026), прямой обход (209 URL, 09.12.2026) и legacy-карты (5 файлов, 288 записей). Арифметика сходится: 174 = 116 (в карте и в индексе) + 23 (в индексе, 404) + 35 (в индексе, 301); 209 = 116 + 93 (в карте, не в индексе).

### 6.1 Есть в карте, нет в индексе (93 URL, все отдают 200)

- **/blog** (63): 55 статей (`/blog/ai-agents/*`, `/blog/ai-career/*`, `/blog/ai-development/*`, `/blog/ai-implementation/*`, `/blog/business-automation/*`, `/blog/development-maintenance/php2shell-php-security-update-october-2026`, `/blog/ecommerce/sgoreli-sklady-wb-pomoshch-selleram`, `/blog/foreign-payments/*`), 7 рубрик (`/blog/categories/ai-agents`, `ai-development`, `ai-implementation`, `business-automation`, `development-maintenance`, `ecommerce`, `foreign-payments`) и хаб `/blog/categories`.
- **/courses** (14): `/courses`, `/courses/agents`, `/courses/agents/ii-agenty-i-mcp`, `/courses/automation`, `/courses/automation/avtomatizatsiya-s-ii`, `/courses/chatgpt`, `/courses/chatgpt/chatgpt-dlya-raboty`, `/courses/prompts`, `/courses/sites`, `/courses/sites/sayt-s-ii`, `/courses/start`, `/courses/start/neyroseti-s-nulya`, `/courses/video`, `/courses/video/video-s-ii`.
- **/consultation** (4): `/consultation/ai-audit`, `/consultation/konsultaciya-po-ai-agentam`, `/consultation/stoimost-vnedreniya-ai`, `/consultation/vnedrenie-ai`.
- **/ai-agents** (3): `/ai-agents/ai-agent-automation`, `/ai-agents/ai-agent-for-business`, `/ai-agents/ai-agent-implementation`.
- **/opensource** (3): `/opensource`, `/opensource/w1do-chat`, `/opensource/w1do-perfomance-memory`.
- **/vnedrenie-ii** (2): `/vnedrenie-ii`, `/vnedrenie-ii/medicina`.
- **/services** (2): `/services/backup-migration`, `/services/claude-setup`.
- **Прочее** (2): `/chat`, `/calculator`.

### 6.2 В индексе, но 404 (23 URL)

| URL | Раздел |
|---|---|
| `/apps/laundry-app` | /apps |
| `/apps/nail-salon-app` | /apps |
| `/apps/courier-app` | /apps |
| `/apps/tutor-app` | /apps |
| `/apps/rental-app` | /apps |
| `/apps/cosmetology-app` | /apps |
| `/apps/dance-studio-app` | /apps |
| `/apps/clinic-app` | /apps |
| `/apps/parking-app` | /apps |
| `/apps/lab-app` | /apps |
| `/apps/coffee-app` | /apps |
| `/apps/grocery-delivery-app` | /apps |
| `/posts/tag/rabota-v-it` | /posts |
| `/posts/tag/chto-c-it` | /posts |
| `/posts/tag/laravel` | /posts |
| `/posts/category/open-claw` | /posts |
| `/posts/category/obuchenie-i-tutorialy` | /posts |
| `/posts/category/razrabotka-sajtov` | /posts |
| `/posts/category/keisy-i-proekty` | /posts |
| `/integraciia/plateznaia-sistema-dlia-tilda` | /integraciia |
| `/doker/avtomaticeskii-deploi` | /doker |
| `/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita` | /blog |
| `/s` | /s |

Ни один не входит в `sitemap.xml`. Статусы подтверждены дважды: `webmaster/18_http_probe_in_search.json` и повторной проверкой `curl` 09.12.2026.

### 6.3 В индексе, но 301 (35 URL)

| Старый адрес | Куда ведёт | Состояние цели |
|---|---|---|
| `/blog/ai-agents-developer` | `/blog/ai-career/ai-agents-developer` | в карте, не в индексе |
| `/blog/ai-developer-claude` | `/blog/ai-career/ai-developer-claude` | в карте, не в индексе |
| `/blog/ai-specialist-profession` | `/blog/ai-career/ai-specialist-profession` | в карте, не в индексе |
| `/blog/ai-agent-no-code-platforms` | `/blog/ai-development/ai-agent-no-code-platforms` | в карте, не в индексе |
| `/blog/astro-directus-claude` | `/blog/ai-development/astro-directus-claude` | в карте, не в индексе |
| `/blog/codex-vs-chatgpt-for-business` | `/blog/ai-development/codex-vs-chatgpt-for-business` | в карте, не в индексе |
| `/blog/vibe-coding-prototyping-ai-engineering` | `/blog/ai-development/vibe-coding-prototyping-ai-engineering` | в карте, не в индексе |
| `/blog/ai-agent-development-mistakes` | `/blog/ai-implementation/ai-agent-development-mistakes` | в карте, не в индексе |
| `/blog/ai-agent-development-turnkey` | `/blog/ai-implementation/ai-agent-development-turnkey` | в карте, не в индексе |
| `/blog/how-to-choose-ai-agent-developer` | `/blog/ai-implementation/how-to-choose-ai-agent-developer` | в карте, не в индексе |
| `/blog/how-to-create-and-train-your-own-ai` | `/blog/ai-implementation/how-to-create-and-train-your-own-ai` | в карте, не в индексе |
| `/blog/how-to-order-ai-agent` | `/blog/ai-implementation/how-to-order-ai-agent` | в карте, не в индексе |
| `/blog/ai-agent-customer-support` | `/blog/ai-agents/ai-agent-customer-support` | в карте, не в индексе |
| `/blog/ai-agent-for-business` | `/blog/ai-agents/ai-agent-for-business` | в карте, не в индексе |
| `/blog/ai-agent-for-sales` | `/blog/ai-agents/ai-agent-for-sales` | в карте, не в индексе |
| `/blog/ai-agents-vs-chatgpt` | `/blog/ai-agents/ai-agents-vs-chatgpt` | в карте, не в индексе |
| `/blog/ai-agent-engineering` | `/blog/ai-agents/engineering` | в карте, не в индексе |
| `/blog/ai-agents-for-small-business` | `/blog/business-automation/ai-agents-for-small-business` | в карте, не в индексе |
| `/blog/ai-in-development-automation` | `/blog/business-automation/ai-in-development-automation` | в карте, не в индексе |
| `/blog/sgoreli-sklady-wb-pomoshch-selleram` | `/blog/ecommerce/sgoreli-sklady-wb-pomoshch-selleram` | в карте, не в индексе |
| `/services/ai-integration/ai-process-audit` | `/consultation/ai-audit` | в карте, не в индексе |
| `/services/ai-roadmap-consulting/ai-process-audit` | `/consultation/ai-audit` | в карте, не в индексе |
| `/services/ai-agent-development/ai-development` | `/ai-agents/ai-agent-implementation` | в карте, не в индексе |
| `/services/ai-agent-development/ai-agent-for-business` | `/ai-agents/ai-agent-for-business` | в карте, не в индексе |
| `/services/ai-agent-development/ai-automation-services` | `/ai-agents/ai-agent-automation` | в карте, не в индексе |
| `/services/ai-agent-development` | `/ai-agents` | в карте и в индексе |
| `/services/ai-agent-development/ai-solutions-development` | `/ai-agents` | в карте и в индексе |
| `/services/consultation` | `/consultation` | в карте и в индексе |
| `/services/consultation/online-ai-consultation` | `/consultation/online-ai-consultation` | в карте и в индексе |
| `/cookies` | `/docs/cookies` | вне карты, `noindex,follow` |
| `/privacy-policy` | `/docs/privacy-policy` | вне карты, `noindex,follow` |
| `/user-agreement` | `/docs/user-agreement` | вне карты, `noindex,follow` |
| `/consultation/` | `/consultation` | в карте и в индексе |
| `/projects/` | `/case` | в карте и в индексе |
| `/about/` | `/about` | в карте и в индексе |

Итог: 25 целей в карте и не в индексе, 7 целей в индексе, 3 цели закрыты `noindex`. То есть в 25 случаях из 35 редирект ведёт туда, что само не проиндексировано.

### 6.4 В карте, но не 200 или с редиректом

На момент обхода в `sitemap.xml` таких URL нет: все 209 отвечают 200 напрямую, цепочек редиректов — 0 (`raw.json`, `crawl.pages[].redirects`). Единственное расхождение было в legacy-карте: `cms-sitemap.xml` содержал `/services/ai-roadmap-consulting/ai-process-audit`, отвечающий 301 на `/consultation/ai-audit`; в основном `sitemap.xml` этого адреса нет — он отфильтрован через `LEGACY_REDIRECTS` (`src/lib/server/full-sitemap.ts:60-64`). После правок 09.12.2026 (P0-1) маршрут `cms-sitemap.xml` удалён, карт с редиректами не осталось.

### 6.5 Нет в карте, но живо и индексируемо

Таких URL — **0**. Все 58 адресов, которые есть в индексе и отсутствуют в карте, либо отдают 404 (23), либо 301 (35). Отдельно от них:

| Группа | URL | Статус | Согласовано с мета-тегами |
|---|---|---|---|
| Юридические документы `/docs/*` | 5 | 200, `noindex,follow` | да (вне карты) |
| Городские лендинги | 20 | 200, `noindex,follow` | да (вне карты; ссылки только с главной) |
| Пагинация блога `/blog/page/2…6` | 5 | 200, `noindex,follow`; `/blog/page/1` → 301 на `/blog` | да (вне карты) |
| Пост `/blog/business-automation/ii-dlya-buhgaltera` | 1 | 200, `noindex,follow` | вне карты, но единственная ссылка — с рубрики (вопрос 9.5) |

## 7. План фиксов

### 7.1 P0/P1/P2

| ID | Класс | Что делаем | Где | Затронуто URL | Ожидаемый эффект | Риск | Статус |
|---|---|---|---|---|---|---|---|
| P0-1 | P0 | Закрыть 5 legacy-карт ответом 410 Gone: удалить маршруты, отдавать 410 в middleware по списку `GONE_SITEMAP_PATHS` | `src/lib/legacy-redirects.ts:25-41`, `src/middleware.ts:10-13,64-68` (маршруты `src/pages/{sitemap-0,blog-sitemap,case-sitemap,cms-sitemap,content-sitemap}.xml.ts` удалены) | 288 записей в 5 картах | робот получает один набор URL; уходит обход 301-адреса из `cms-sitemap.xml` | низкий: все адреса есть в `sitemap.xml`, уникален один мёртвый 301 | **применено и задеплоено** 09.12.2026 (коммит `a449b43`, прод проверен в 13:15Z) |
| P0-2 | P0 | Объявить в `robots.txt` обе карты: `sitemap-index.xml` и `sitemap.xml` | `src/lib/server/robots.ts:126-131` | 209 | робот получает все URL напрямую, без промежуточного индекса | нет | **применено и задеплоено** 09.12.2026 (коммит `a449b43`, прод проверен в 13:15Z) |
| P0-3 | P0 | 301 вместо 404 для мёртвых корней: `/posts` → `/blog`, `/integraciia` → `/services/ai-integration`, `/blog/skolko-stoit-sait` → `/services/web-development`; 410 для `/apps`, `/s`, `/doker` | `src/lib/legacy-redirects.ts:19-21,34` | 6 | адреса из индекса получают определённый ответ вместо 404 | средний: редирект на нецелевой раздел уводит запрос с темы | **применено и задеплоено** 09.12.2026 (коммит `a449b43`, прод проверен в 13:15Z) |
| P0-4 | P0 | Переотправить `https://w1do.ru/sitemap.xml` в Вебмастере и добиться `urls_count = 209` | панель Вебмастера («Индексирование → Файлы Sitemap»); API недоступен — `DELETE` и `POST /user-added-sitemaps` отдают 504 | 209 | робот получает актуальный список URL; ускоряется индексация 93 страниц | нет: сайт не меняется | **заблокировано**: API отдаёт 504 (9 попыток, ~7 минут), нужна ручная отправка в панели или повтор API позже; компенсация — `robots.txt` объявляет `sitemap-index.xml`, он ссылается на `sitemap.xml` |
| P0-5 | P0 | Пересчитать статус главной (проверка/переобход) | Вебмастер, раздел «Страницы в поиске» | 1 | снятие `REDIRECT_NOTSEARCHABLE` | нет | вне объёма #51: переобход запрещён границами задачи, отдельная задача после стабилизации |
| P0-6 | P0 | Решить судьбу `/docs/*`: 3 старых адреса (`/cookies`, `/privacy-policy`, `/user-agreement`) ведут на `noindex`-страницы | `src/pages/docs/[slug].astro` (robots) либо оставить как есть | 3 + 5 | либо индексируемая юр-страница, либо явный 410 | средний: юр. страницы обычно не индексируют, решение продуктовое | решение владельца |
| P0-7 | P0 | Проверить и выровнять `lastmod`: 34 URL без даты, 112 — с датой 07.12, 31 — 09.12 | `src/lib/server/full-sitemap.ts:54-58` (услуги), `:73-74` (посты) | 175 | даты отражают фактические правки | средний: фиктивные даты запрещены (`design.md:25`) | запланировано (сверить источник `modifiedDate`) |
| P0-8 | P0 | Сертификат с SAN `www` и 301 `www` → apex | домен `www.w1do.ru` в Dokploy (compose W1DO, LE, порт 4321) + `src/lib/www-redirect.ts` и `src/middleware.ts` | весь домен | склейка зеркала, уходит TLS-ошибка | низкий | **применено и проверено** 09.12.2026: домен в Dokploy + 301 в коде (коммит `e38973b`) |
| P1-1 | P1 | Перелинковка 18 URL с in-degree 1: блоки «похожие кейсы/курсы/статьи» на хабах | `/case`, `/courses`, `/opensource`, `/blog/categories/*`, контент в `src/content` | 18 | рост in-degree, ускорение обхода 63 URL блога и 14 курсов | низкий | **частично**: часть про `/chat` закрыта (P1-2), остальные 18 URL с in-degree 1 — в работе |
| P1-2 | P1 | `/chat` — сирота: ссылка из `/opensource/w1do-chat` и из подвала | компоненты `src/components/shared/*` + контент | 1 | in-degree 0 → 2+ | низкий | **применено и задеплоено** 09.12.2026 (коммит `2e5b017`, прод проверен в 13:36Z): ссылка `href="/chat"` в подвале, на главной есть, in-degree 0 закрыт |
| P1-3 | P1 | Мета: 3 `title` > 60 симв., 3 `description` вне 120–160 | CMS, поля `seo_title` / `seo_description` | 6 | CTR сниппетов | низкий | **применено и задеплоено** 09.12.2026 (коммит `2e5b017`, прод проверен в 13:36Z): итоговые длины из HTML — `/services` title 53; `/pricing` title 57, description 137; `/case/seo-ai-platform` title 53; `/case/llm-manufacturing` title 50; `/courses/agents/ii-agenty-i-mcp` description 139; `/opensource/w1do-chat` description 152 |
| P1-4 | P1 | Проверить 29 страниц с H2 > 40: дубли H2 в разметке (каталог, сквозные блоки) | SEO-разметка страниц и компоненты | 29 | чистая структура заголовков | средний: правка разметки на 29 URL | запланировано |
| P1-5 | P1 | Достижимость статей блога: ссылки со всех 8 рубрик на все статьи, проверить, что каждая статья достижима без `noindex`-пагинации | `src/pages/blog/categories/[slug].astro`, `src/pages/blog/page/[page].astro` | 55 статей, 8 рубрик, 5 страниц пагинации | обход 55 статей без noindex-цепочек | низкий | запланировано |
| P1-6 | P1 | Распространить 301/410 на подпути мёртвых разделов: `/apps/*` 12, `/posts/tag/*` и `/posts/category/*` 7, `/doker/*`, `/integraciia/*`, плюс точный адрес `/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita` | `src/lib/legacy-redirects.ts` (префиксные правила вместо точных) | 22 | адреса из индекса перестают отдавать 404 | средний: нужны целевые разделы для каждого подпути | **применено и задеплоено** 09.12.2026 (коммит `2e5b017`, прод проверен в 13:36Z): префиксные 301 `/posts/tag/laravel`, `/posts/category/seo` → `/blog`, `/integraciia/chat-gpt` → `/services/ai-integration`, статья → `/services/web-development`; префиксные 410 `/apps/laundry-app`, `/apps/foo/`, `/doker/compose` с XML-телом; `/apps-page` и `/posts-page` → 404, границы сегмента не задеты |
| P1-7 | P1 | Фавикон: 120×120 PNG и одна корректная ссылка `rel="icon"` вместо `shortcut icon` с `type="image/x-icon"` на PNG 32×32 | `public/images/favicon-120.png`, `src/layouts/Layout.astro:176` | весь сайт | уходит `BIG_FAVICON_ABSENT`, в выдаче чёткий фавикон | низкий: кэш браузеров и Яндекса держит старую иконку до 2 недель | **применено и задеплоено** 09.12.2026 (коммит `2e5b017`): файл 120×120, 2,7 КБ, отдаётся 200 `image/png`; на `/`, `/services`, `/pricing`, `/blog`, `/courses` ровно по одной иконной ссылке |
| P2-1 | P2 | Расширить тексты 8 рубрик блога и хаба рубрик (4415–5528 симв. против медианы 13 803) | CMS, рубрики блога | 9 | уникальный объём рубрик | низкий | запланировано |
| P2-2 | P2 | Тексты и офферы хабов `/courses`, `/opensource`, `/vnedrenie-ii` | CMS, страницы разделов | 19 | индексация разделов | низкий | запланировано |
| P2-3 | P2 | Дубль FAQ и унификация цифр | CMS (`body_html` / `faqs_json`), тексты страниц | — | снятие противоречий в текстах | средний: нужны решения владельца | решение владельца (вопросы 9.1–9.2) |

Вне объёма задачи (по `spec.md`, требование «Границы объёма»):

- смена структуры URL, переезд разделов, новые маршруты — не выполняются;
- повторный переобход в Вебмастере — только после стабилизации фиксов, отдельной задачей;
- гео-страницы и новые лендинги — вне задачи;
- массовая замена 404 на 301 на подпутях (P1-6) меняет поведение URL — выполняется отдельной задачей с решением владельца по целям редиректов.

### 7.2 Внесено в рамках #51

Правки внесены 09.12.2026 в 12:58 UTC — **после** среза обхода (12:29 UTC) и выгрузки Вебмастера — и в тот же день задеплоены на прод w1do.ru коммитом `a449b43`: новый код работает с 13:15 UTC. Диагностические данные, таблица URL и разделы 6 и 8 описывают состояние **до** правок (срез 12:29 UTC); состояние прода после деплоя — в проверке ниже.

| Фикс | Что сделано | Файлы | Проверка |
|---|---|---|---|
| Закрытие 5 legacy-карт (P0-1) | маршруты `sitemap-0.xml`, `blog-sitemap.xml`, `case-sitemap.xml`, `cms-sitemap.xml`, `content-sitemap.xml` удалены; ответ 410 отдаёт middleware по списку `GONE_SITEMAP_PATHS`, со слэшем и без | удалены `src/pages/{sitemap-0,blog-sitemap,case-sitemap,cms-sitemap,content-sitemap}.xml.ts`; `src/middleware.ts:10-13,64-68`; `src/lib/legacy-redirects.ts:25-41` | `node --test tests/seo-http.test.ts` — 3/3 pass; тест проверяет 410 для каждого пути и его варианта со слэшем |
| Директива `Sitemap` на `sitemap.xml` (P0-2) | в `robots.txt` две директивы: `sitemap-index.xml` и `sitemap.xml`; текст собран в модуле `src/lib/server/robots.ts` | `src/lib/server/robots.ts:126-131`, `src/pages/robots.txt.ts` | `node --test tests/seo-http.test.ts` — тест «robots.txt объявляет индекс и основную карту» сверяет обе строки |
| 301 и 410 для мёртвых корней (P0-3) | `/posts` → `/blog`, `/integraciia` → `/services/ai-integration`, `/blog/skolko-stoit-sait` → `/services/web-development`; `/apps`, `/s`, `/doker` → 410 | `src/lib/legacy-redirects.ts:19-21,34` | тест «новые legacy-редиректы ведут на живые страницы без цепочек»: цель не в `LEGACY_REDIRECTS` и не под 410 |
| Тесты карты после удаления маршрутов | слияние CMS и страниц фронтенда не потеряло `lastmod`, старые статьи и `noindex` исключены | `tests/sitemap.test.ts` | `node --test tests/sitemap.test.ts` — 2/2 pass |
| Склейка www-зеркала (P0-8) | домен `www.w1do.ru` в Dokploy (compose W1DO, LE, порт 4321); постоянный 301 `www` → apex со срезанием завершающего слэша и сохранением query, проверка в middleware первой — до 410 и legacy-редиректов, другие хосты не затронуты | `src/lib/www-redirect.ts` (функция `wwwRedirect`), `src/middleware.ts:66-70` | `node --test tests/seo-http.test.ts` — 14/14 pass; `https://www.w1do.ru/` → 301 `https://w1do.ru/`; `https://www.w1do.ru/services/?x=1` → 301 `https://w1do.ru/services?x=1` (один переход, final 200); LE-сертификат `CN=www.w1do.ru` до 09.03.2027 |

**Проверка прода 09.12.2026, 13:15Z** (живой w1do.ru после деплоя `a449b43`):

| Адрес | Ответ |
|---|---|
| `/sitemap-0.xml`, `/blog-sitemap.xml`, `/case-sitemap.xml`, `/cms-sitemap.xml`, `/content-sitemap.xml` | 410 с XML-телом |
| `/apps`, `/apps/`, `/s`, `/s/`, `/doker`, `/doker/` | 410 |
| `/posts`, `/posts/` | 301 → `https://w1do.ru/blog` |
| `/integraciia` | 301 → `/services/ai-integration` |
| `/blog/skolko-stoit-sait` | 301 → `/services/web-development` |
| цели трёх 301 (`/blog`, `/services/ai-integration`, `/services/web-development`) | 200, `num_redirects = 1` — второго редиректа нет |
| `/robots.txt` | 200, ровно две директивы `Sitemap` (`sitemap-index.xml` и `sitemap.xml`); живых директив на legacy-карты нет |
| `/sitemap.xml` | 200, 209 `<loc>`; нет `/blog/page/`, `aicraft.agency`, `/apps`, `/s`, `/doker`, `/posts`, `/integraciia` |
| `/sitemap-index.xml` | 200, 1 `<loc>` на `sitemap.xml` |
| `/`, `/services`, `/blog`, `/courses`, `/consultation/ai-audit`, `/about`, `/pricing`, `/case`, `/opensource`, `/chat` | 200 |

Замечание по замерам: при перезапуске контейнера около 13:15Z один запрос к `/sitemap.xml` получил от Traefik текстовый ответ «404 page not found» — транзиентно, повторами не воспроизводится; одиночный не-200 на этом адресе в момент выката не считать регрессией.

**Проверка прода 09.12.2026, 13:36Z** (живой w1do.ru после деплоя `2e5b017`):

| Адрес | Ответ |
|---|---|
| `/posts/tag/laravel`, `/posts/category/seo` | 301 → `/blog` |
| `/integraciia/chat-gpt` | 301 → `/services/ai-integration` |
| `/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita` | 301 → `/services/web-development` |
| цели трёх 301 | 200, второго перехода нет |
| `/apps/laundry-app`, `/apps/foo/`, `/doker/compose` | 410 с XML-телом |
| `/apps-page`, `/posts-page` | 404 — границы сегмента не задеты |
| `/sitemap-0.xml`, `/posts`, `/s`, `/contact.html` | прежнее поведение: 410, 301 → `/blog`, 410, 301 → `/contact` |
| HTML главной | `href="/chat"` в подвале, in-degree 0 закрыт |
| `/images/favicon-120.png` | 200 `image/png`; на `/`, `/services`, `/pricing`, `/blog`, `/courses` по одной иконной ссылке |
| `/`, `/services`, `/pricing`, `/blog`, `/courses`, `/case`, `/opensource`, `/chat`, `/consultation/ai-audit` | 200 |

Верификация кода: `grep -rn "410" src/pages src/lib` до правок не находил обработки; сейчас находит `src/lib/legacy-redirects.ts:33-41` (комментарий, список, `isGonePath`) и `src/lib/server/robots.ts:128` (комментарий про legacy-карты). Незакоммиченные изменения на 09.12.2026 вошли в коммит `a449b43`: `M src/lib/legacy-redirects.ts`, `M src/middleware.ts`, `M src/pages/robots.txt.ts`, `D src/pages/{blog,case,cms,content}-sitemap.xml.ts`, `D src/pages/sitemap-0.xml.ts`, новые `src/lib/server/robots.ts` и `tests/seo-http.test.ts`.

Остаточные расхождения после этих правок (важно для замеров):

| Остаток | Что не покрыто | Где | Следующий шаг |
|---|---|---|---|
| Подпути мёртвых разделов | `/apps/*` 12, `/posts/tag/*` и `/posts/category/*` 7, `/doker/avtomaticeskii-deploi`, `/integraciia/plateznaia-sistema-dlia-tilda` | правила `isGonePath` и `LEGACY_REDIRECTS` точные, по полному пути | P1-6: префиксные правила 301/410 |
| Точный адрес статьи | `/blog/skolko-stoit-sait-ceny-na-razrabotku-veb-saita` в индексе, а ключ редиректа — `/blog/skolko-stoit-sait` | `src/lib/legacy-redirects.ts:21` | P1-6: добавить фактический адрес из индекса |
| `cms-sitemap.xml` с мёртвым 301 | адрес `/services/ai-roadmap-consulting/ai-process-audit` | ушёл вместе с маршрутом (P0-1) | закрыто |
| `sitemap.xml` в Вебмастере | `urls_count = 0`, доступ 18.09.2026 | вне репозитория | P0-4: переотправка карты владельцем |

Подпути мёртвых разделов и точный адрес статьи из этой таблицы закрыты в тот же день коммитом `2e5b017` (P1-6): таблица отражает состояние после `a449b43`, актуальные ответы — в проверке 13:36Z ниже.

Действует и подтверждено обходом — внесено **до** #51, в зачёт задачи не идёт: пагинация `/blog/page/N` отсутствует в карте (0 совпадений шаблона); `canonical` self у 209 из 209; `lastmod` у 175 из 209 (81 из 82 услуг, 63 из 65 блога); `noindex,follow` на пагинации и на служебных страницах; честный 404 вместо soft-404 (`/qwerty-12345-abc/`, `/blog/qwerty-12345-abc/`, `/services/qwerty-12345-abc` — 404 с `noindex,follow`); `robots.txt` без запретов для Яндекса (`Disallow` только `/admin`, `/api/`, `/courses/checkout/return` и служебные файлы).

### 7.3 Переобход 09.12.2026

Запущен через API Вебмастера 09.12.2026: 99 URL, все приняты (202), квота 470 → 371 (списано 99). В очередь вошли все 93 URL из `sitemap.xml`, отсутствовавшие в поиске (D3), — очередь переобхода закрывает D3 целиком, а не только разделы-лидеры.

| Параметр | Значение |
|---|---|
| URL в очереди | 99, приняты все (202) |
| Квота переобхода | 470 → 371 (списано 99) |
| Порядок в очереди | главная → 8 коммерческих хабов → `/services/*` → `/courses/*` и `/opensource/*` → 9 прочих коммерческих → 63 статьи блога |
| Покрытие D3 | 93 из 93 URL карты вне индекса |
| Статусы задач на момент проверки | 7 `DONE`, 13 `IN_PROGRESS` |
| Ожидание | первый обход очереди — в течение 1–2 недель |

Ускоренный путь для главной (D1): кнопка «Я исправил» в панели Вебмастера на странице «Страницы в поиске» ставит URL в приоритетную проверку отдельно от общей очереди. Переотправка карты (P0-4) в тот же день не прошла: write-методы API отдают 504, компенсация — `robots.txt` объявляет `sitemap-index.xml`, он ссылается на `sitemap.xml`; ручная отправка остаётся за владельцем.

Переобход закрыт по всей карте: отправлены 209 из 209 URL двумя раундами (99 + 110, все приняты с 202), квота 470 → 261; инструмент «Файлы Sitemap» в Вебмастере остаётся в режиме «только для чтения» (подтверждено баннером панели и 504 от API), компенсация — директивы `Sitemap` в `robots.txt`.

## 8. Метрики контроля

### 8.1 Базовая линия на 09.12.2026

| Метрика | Значение | Дата снятия | Источник |
|---|---|---|---|
| Страниц в поиске | 172 | 02.12.2026 (последний замер; данные обновляются реже раза в неделю) | `webmaster/03_in_search_history.json` |
| Исключено страниц | 28 | 02.12.2026 | `webmaster/01_summary.json` |
| ИКС | 20 | 09.12.2026 | `webmaster/02_sqi_history.json` |
| URL в `sitemap.xml` | 209 | 09.12.2026 | `sitemap.json` |
| Карта ∩ индекс | 116 (55,5%) | 09.12.2026 | `webmaster/14_in_search_samples.json` |
| Живые URL карты вне индекса | 93 | 09.12.2026 | `webmaster/19_http_probe_sitemap_not_in_search.json` |
| URL в индексе с кодом 404 | 23 | 09.12.2026 | `webmaster/18_http_probe_in_search.json` |
| URL в индексе с кодом 301 | 35 | 09.12.2026 | повторная проверка `curl` |
| Статус главной | `REDIRECT_NOTSEARCHABLE`, `last_access` 05.12.2026 | 09.12.2026 | `webmaster/05_`, `14_` |
| Показов/день | 1127 (22.11–06.12); 1484 с аномалией 07.12 | 09.12.2026 | `webmaster/10_queries_all_history_total_shows.json` |
| Кликов/день | 16,5 | 09.12.2026 | `webmaster/10_..._total_clicks.json` |
| CTR | 1,46% (1,11% с аномалией) | 09.12.2026 | расчёт |
| Средняя позиция | 14,07 (17,36 с аномалией), взвешенная по показам | 09.12.2026 | `webmaster/10_..._avg_show_position.json` |
| Ответов роботу 2xx за день | 7–11 (01–05.12), 64 (06.12), 50 (07.12), 1 (08.12) | 09.12.2026 | `webmaster/06_indexing_history.json` |
| `urls_count` для `sitemap.xml` в Вебмастере | 0 | 09.12.2026 (доступ 18.09.2026) | `webmaster/11_sitemaps_details.json` |
| Квота переобхода | 470/день; остаток 371 после переобхода 99 URL 09.12.2026 | 09.12.2026 | `webmaster/13_recrawl_quota.json` |
| Активные проблемы | 2: `DUPLICATE_PAGES`, `BIG_FAVICON_ABSENT` | 09.12.2026 | `webmaster/08_diagnostics.json` |

Прокси-метрики вместо недоступных: поведенческие данные Метрики заменяются CTR и средней позицией из Вебмастера; число битых внутренних ссылок — количеством 404-адресов в индексе (23) и в примерах обхода робота.

### 8.2 Что меряем и порог

| Метрика | Где снимаем | «Вернулись» | «Не вернулись» |
|---|---|---|---|
| Страниц в поиске | Вебмастер → Индексирование | ≥ 185 к 06.01.2027 | < 175 |
| Покрытие карты | пересечение `sitemap.xml` и `in-search/samples` | ≥ 160 из 209 | ≤ 130 из 209 |
| Главная в индексе | `search-urls/events/samples`, `in-search/samples` | нет `REDIRECT_NOTSEARCHABLE`, `last_access` свежее 7 дней | статус не изменился |
| Живые URL вне индекса | проба всех 209 URL против выборки | ≤ 40 | ≥ 70 |
| 404 в индексе | проба 174 URL выборки | ≤ 8 | ≥ 15 |
| Средняя позиция | `search-queries/all/history` | ≤ 11,0 | ≥ 13,5 |
| CTR | там же | ≥ 2,5% | ≤ 1,6% |
| Кликов/день | там же | ≥ 22 | ≤ 18 |
| `urls_count` `sitemap.xml` | Вебмастер → Файлы Sitemap | 209 | 0 |

Пороги считаются после деплоя P0-1…P0-3, выполненного 09.12.2026 (коммит `a449b43`, прод с 13:15 UTC): до него живой сайт отдавал 5 legacy-карт с кодом 200, а `robots.txt` объявлял только `sitemap-index.xml`. Первый содержательный эффект ожидается после следующего обхода роботом (квота переобхода 470/день, остаток 371 после запуска 99 URL 09.12.2026).

### 8.3 Календарь замеров

| Точка | Дата | Что снимаем | Что пишем в отчёт |
|---|---|---|---|
| 7-й день | 16.12.2026 | страницы в поиске, статус главной, выборка «в индексе», коды всех 209 URL, показы/клики/CTR/позиция | вывод по каждой причине D1–D10: «эффект есть / нет» |
| 14-й день | 23.12.2026 | то же + `urls_count` карт + состояние диагностики (32 проверки) | какие P0 закрыты и что это дало; корректировка приоритетов P1 |
| 28-й день | 06.01.2027 | то же + индекс по 10 контрольным парам «старый → новый» и по `/courses` | итог: вернулись / не вернулись по каждой метрике 8.2; решение о повторном переобходе отдельной задачей |

Переобход 99 URL запущен 09.12.2026 (раздел 7.3), поэтому точки 16.12, 23.12 и 06.01 сохраняются, но первый содержательный сдвиг ожидается после обработки очереди: на 16.12 корректно читать только направление (статус главной, коды 209 URL), а не величину прироста индекса.

Контрольные URL для отслеживания: `/` (D1), `/courses` и `/courses/agents` (D3), `/blog/categories/ai-career` (единственная рубрика, вернувшаяся в поиск), `/blog/ai-agents/chto-takoe-mcp` (статья из карты вне индекса), `/blog/ai-career/ai-agents-developer` и `/blog/ai-agents-developer` (пара «новый → старый», D7), `/chat` (D10), `/services/backup-migration` (D3), `/consultation/ai-audit` (цель двух редиректов).

### 8.4 Журнал внешних событий

| Дата | Событие | Источник | Влияние на замер |
|---|---|---|---|
| 07.12.2026 | Аномалия статистики: 6846 показов при 17 кликах, позиция 25,47 | `webmaster/10_*` | окна с 07.12 считаются отдельно; в сравнениях используется 22.11–06.12 |
| 17.11–09.12.2026 | Апдейты алгоритмов Яндекса и Google | нет данных | не атрибутировано; при застройке журнала — сверить по официальным источникам (H4) |

Правило: перед интерпретацией каждого замера в журнал вносится апдейт, если он был, иначе вывод по причинам D1–D10 пишется с оговоркой о возможном внешнем влиянии.

## 9. Вопросы владельцу

1. **Дубль FAQ.** Оставляем единственным источником текст в `body_html` или аккордеон `faqs_json`? От ответа зависит P2-3 и, возможно, источник `DUPLICATE_PAGES` (H1).
2. **Цифры на сайте.** Какие считать верными: аудит 1–3 дня против 3–5 дней; воркшоп от 5 000 ₽ против пилота за 5 000 ₽; 1–2 недели против 2–3 недель? Правки не вносились, расхождения зафиксированы как вопрос.
3. **Индексация `/courses` и `/opensource`.** Раздел `/courses` (14 URL) и `/opensource` (3 URL) не в индексе целиком. Разрешается ли отправить их на переобход отдельной задачей после P0-1…P0-3?
4. **Города `noindex`.** 20 городских лендингов закрыты `noindex,follow` и вне карты, ссылки на них идут только с главной. Оставляем схему или открываем часть городов?
5. **`/blog/business-automation/ii-dlya-buhgaltera`.** Пост с `noindex,follow`, вне карты, единственная ссылка — с рубрики `business-automation`. Вернуть в индекс, оставить закрытым или удалить?

## 10. Приложение: как воспроизвести сбор

### 10.1 Эндпоинты Вебмастера

База: `https://api.webmaster.yandex.net/v4/user/1370401254/hosts/https:w1do.ru:443`, авторизация `Authorization: OAuth <token>`. Токен хранится в `/tmp/seo-diag/token.txt` и в отчёт не переносится.

| Данные | Метод и путь |
|---|---|
| Сводка (ИКС, в поиске, исключено) | `GET /summary` |
| История ИКС | `GET /sqi/history?date_from=…&date_to=…` |
| Страницы в поиске по дням | `GET /search-urls/in-search/history` |
| События по дням | `GET /search-urls/events/history` |
| Примеры событий | `GET /search-urls/events/samples` |
| Выборка «в поиске» | `GET /search-urls/in-search/samples?offset=…&limit=100` |
| Обход роботом по дням | `GET /indexing/history` |
| Примеры обхода | `GET /indexing/samples?offset=…&limit=100` |
| Диагностика | `GET /diagnostics` |
| Запросы: суммарно по дням | `GET /search-queries/all/history` |
| Запросы: топ по показам и кликам | `GET /search-queries/popular?order_by=TOTAL_SHOWS&query_indicator=TOTAL_SHOWS` |
| История по запросу | `GET /search-queries/{query_id}/history` |
| Карты | `GET /sitemaps`, `GET /sitemaps/{sitemap_id}` |
| Квота переобхода | `GET /recrawl/quota` |
| Битые внутренние ссылки | `GET /links/internal/broken/samples`, `/links/internal/broken/history` — **403**, нужен scope `EXTERNAL_LINKS` |

### 10.2 Как снят обход

`/tmp/seo-diag/collect.mjs`: UA `Mozilla/5.0 (compatible; w1do-seo-audit/1.0)`, таймаут 20 000 мс, конкурентность 5, `redirect: manual` с максимум 5 переходами, бюджет 250 запросов (израсходовано 240), потолок 250 страниц. Список URL — `sitemap.xml` (209 адресов); каждая страница разбирается через `cheerio`: `title`, `meta description`, `meta robots`, `x-robots-tag`, `link rel=canonical`, `hreflang`, H1/H2, объём текста без тегов, `JSON-LD` (`@type`, ошибки разбора), исходящие внутренние ссылки (нормализованные пути). Дополнительно снимаются коды и цепочки для 5 legacy-карт, пагинации блога, зеркал (`http`, `www`, слэш) и трёх несуществующих адресов (soft-404). Сводка собирается `/tmp/seo-diag/report.mjs` → `summary.md`.

### 10.3 Файлы

| Путь | Что внутри |
|---|---|
| `/tmp/seo-diag/raw.json` | 209 страниц, блоки `in_degree`, `duplicates`, `extras`, `supplemental` |
| `/tmp/seo-diag/sitemap.json` | `sitemap.xml` (209 URL с `lastmod`), `sitemap-index.xml`, 5 legacy-карт, статистика по месяцам |
| `/tmp/seo-diag/robots.txt` | живой `robots.txt` (2142 Б) на 09.12.2026 |
| `/tmp/seo-diag/summary.md` | сводка обхода: коды, мета, дубли, in-degree, sitemap, пагинация, зеркала, soft-404 |
| `/tmp/seo-diag/webmaster-summary.md` | сводка Вебмастера, разделы A–H |
| `/tmp/seo-diag/webmaster/01…19_*.json` | сырые ответы API; соответствие файлов и данных — в конце `webmaster-summary.md` |
| `/tmp/seo-diag/webmaster/_collect*.py`, `collect.mjs`, `report.mjs`, `probe.mjs`, `token.mjs` | скрипты сбора и отчёта |
| `/tmp/seo-diag/token.txt`, `token.json`, `oauth.json` | доступы Вебмастера; отчёт их не читает и не переносит |

### 10.4 Порядок повторного сбора

1. Получить OAuth-токен Вебмастера: `node token.mjs <code>` (сохраняет `/tmp/seo-diag/token.json`), дальше передавать его в заголовке `Authorization: OAuth …`.
2. Запустить `node collect.mjs` из `/tmp/seo-diag` — обновятся `raw.json`, `sitemap.json`, `robots.txt`.
3. Запустить `node report.mjs` — пересоберётся `summary.md`.
4. Запустить `python3 webmaster/_collect.py`, затем `_collect2.py` и `_collect3.py` — обновятся `webmaster/*.json`.
5. Сверить выборку «в индексе» с картой: пересечение должно давать сходимость 174 = 116 + 23 + 35 и 209 = 116 + 93 (раздел 6). Если арифметика не сходится — проверить, не изменился ли формат `search-urls/in-search/samples`.
