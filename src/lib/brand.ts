// Единая очистка старых брендовых подстановок из CMS.
const LEGACY_PLACEHOLDER = ["разработчик", "ии"].join("_");

export function brandName(value: string): string {
    return value
        .replace(/W1DO DIGITAL/g, "AiCRAFT")
        .replace(/W1DO/g, "AiCRAFT")
        .replaceAll(LEGACY_PLACEHOLDER, "разработчик ИИ");
}

// Поля со ссылками и адресами: их значения остаются как в CMS.
const ADDRESS_KEYS = new Set(["@context", "@id", "url", "sameAs", "email", "image", "logo", "contentUrl"]);
const ADDRESS_VALUE = /^(?:[a-z][a-z0-9+.-]*:\/\/|\/\/|\/|mailto:|tel:)/i;

function brandStructuredValue(value: unknown, key: string): unknown {
    if (Array.isArray(value)) return value.map((item) => brandStructuredValue(item, key));
    if (value !== null && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([name, item]) => [name, brandStructuredValue(item, name)])
        );
    }
    if (typeof value !== "string" || ADDRESS_KEYS.has(key) || ADDRESS_VALUE.test(value) || value.includes("@")) {
        return value;
    }
    return brandName(value);
}

// Рекурсивно чистит текстовые поля схемы, не трогая ключи, ссылки и адреса.
export function brandStructuredData<T>(value: T): T {
    return brandStructuredValue(value, "") as T;
}
