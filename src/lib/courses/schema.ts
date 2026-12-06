import type { CourseFaq } from "./types";

/**
 * Разметка FAQPage из вопросов кластера.
 * Без вопросов возвращает null: пустую схему странице не передаём.
 */
export function faqSchema(faq?: CourseFaq[]) {
    const items = (faq || []).filter(item => item.question.trim() && item.answer.trim());
    if (!items.length) return null;
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": items.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": { "@type": "Answer", "text": item.answer },
        })),
    };
}
