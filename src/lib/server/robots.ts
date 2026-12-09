// robots.txt собирается из origin сайта: после смены домена старый адрес карты не остаётся в файле.
export function buildRobotsTxt(siteOrigin: string): string {
  return `# AiCRAFT — ${siteOrigin}
# LLM-контекст: ${siteOrigin}/llms.txt

# --- OpenAI ---
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

# --- Anthropic ---
User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: anthropic-ai
Allow: /

# --- Perplexity ---
User-agent: PerplexityBot
Allow: /

# --- Google ---
User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

# --- Microsoft / Bing / Copilot ---
User-agent: Bingbot
Allow: /

# --- Apple ---
User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

# --- Meta ---
User-agent: FacebookBot
Allow: /

User-agent: Meta-ExternalAgent
Allow: /

User-agent: Meta-ExternalFetcher
Allow: /

# --- Amazon ---
User-agent: Amazonbot
Allow: /

# --- Cohere ---
User-agent: cohere-ai
Allow: /

# --- Common Crawl ---
User-agent: CCBot
Allow: /

# --- ByteDance ---
User-agent: Bytespider
Allow: /

# --- You.com ---
User-agent: YouBot
Allow: /

# --- Diffbot ---
User-agent: Diffbot
Allow: /

# --- AI2 ---
User-agent: AI2Bot
Allow: /

# --- DuckDuckGo ---
User-agent: DuckAssistBot
Allow: /

# --- Timpi ---
User-agent: Timpibot
Allow: /

# --- Omgili ---
User-agent: Omgilibot
Allow: /

# --- Imagesift ---
User-agent: ImagesiftBot
Allow: /

# --- Huawei Petal ---
User-agent: PetalBot
Allow: /

# --- Все остальные боты ---
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /courses/checkout/return
Disallow: /node_modules/
Disallow: /Dockerfile
Disallow: /package.json
Disallow: /package-lock.json

# Яндекс: не индексировать дубли с UTM-метками
Clean-param: utm_source&utm_medium&utm_campaign&utm_term&utm_content&yclid&gclid /

# Объявляем обе карты: индекс ссылается на sitemap.xml, а вторая директива отдаёт
# Яндексу все 209 URL напрямую, без промежуточного индекса.
# Legacy-карты sitemap-0, blog-, case-, cms- и content-sitemap отвечают 410 Gone.
Sitemap: ${siteOrigin}/sitemap-index.xml
Sitemap: ${siteOrigin}/sitemap.xml
`;
}
