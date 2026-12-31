import { LEADS_API_BASE_URL, LEADS_API_KEY } from "astro:env/server";
import type { CityText } from "../../regions";
import { cached } from "../cache";

const CACHE_KEY = "w1do:city-texts";
const CACHE_OPTIONS = { ttlMs: 300_000, staleMs: 86_400_000 };
const PAGE_SIZE = 48;

interface Entry {
  status?: string | null;
  values?: { city?: string | null; lead?: string | null; body?: string | null; faq?: string | null } | null;
}

/** «Вопрос\nОтвет», пары разделены пустой строкой — так поле faq заполняют в CMS. */
function parseFaq(value: string): CityText["faq"] {
  return value.split(/\r?\n\s*\r?\n/).flatMap(block => {
    const [question, ...answer] = block.trim().split(/\r?\n/);
    return question && answer.length ? [{ question: question.trim(), answer: answer.join(" ").trim() }] : [];
  });
}

async function fetchCityTexts(): Promise<Record<string, CityText>> {
  if (!LEADS_API_KEY) throw new Error("W1DO API key is not configured.");
  const texts: Record<string, CityText> = {};
  let page = 1;
  let lastPage = 1;
  do {
    const url = new URL("/api/v1/content/collections/city-texts/entries", LEADS_API_BASE_URL || "https://backend.w1do.ru");
    url.search = `locale=ru&per_page=${PAGE_SIZE}&page=${page}`;
    const response = await fetch(url, {
      headers: { Accept: "application/json", "X-Api-Key": LEADS_API_KEY },
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`W1DO city texts API returned HTTP ${response.status}.`);
    const result = await response.json() as { data?: Entry[]; meta?: { last_page?: number } };
    if (!Array.isArray(result.data)) throw new Error("W1DO city texts API returned invalid data.");
    for (const { status, values } of result.data) {
      if (status !== "published" || !values?.city || !values.body) continue;
      texts[values.city.trim()] = { lead: values.lead?.trim() || undefined, body: values.body, faq: parseFaq(values.faq || "") };
    }
    lastPage = result.meta?.last_page || 1;
    page += 1;
  } while (page <= lastPage);
  return texts;
}

/** Без текстов сайт работает, поэтому ошибка CMS не роняет страницу. */
export async function getCityTexts(): Promise<Record<string, CityText>> {
  try {
    return await cached(CACHE_KEY, CACHE_OPTIONS, fetchCityTexts);
  } catch (error) {
    console.error("[city-texts]", error instanceof Error ? error.message : error);
    return {};
  }
}
