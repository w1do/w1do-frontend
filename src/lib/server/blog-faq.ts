import { defaultTreeAdapter, type DefaultTreeAdapterMap } from "parse5";

type HtmlNode = DefaultTreeAdapterMap["node"];
type HtmlElement = DefaultTreeAdapterMap["element"];
type HtmlParent = DefaultTreeAdapterMap["parentNode"];
type HtmlFragment = DefaultTreeAdapterMap["documentFragment"];

const xhtmlNamespace = "http://www.w3.org/1999/xhtml";
const faqHeadingId = "section-faq";
// Навигационные подзаголовки внутри секции остаются обычными h3.
const navigationHeadings = ["дальше по теме", "читайте также", "что почитать", "полезные материалы", "похожие статьи"];

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogFaqResult {
  fragment: HtmlFragment;
  items: BlogFaqItem[];
}

function* htmlElements(node: HtmlParent): IterableIterator<HtmlElement> {
  for (const child of node.childNodes) {
    if ("tagName" in child) yield child;
    if ("childNodes" in child) yield* htmlElements(child);
  }
}

function textContent(node: HtmlNode): string {
  if ("value" in node) return node.value;
  return "childNodes" in node ? node.childNodes.map(textContent).join(" ") : "";
}

function normalizeText(text: string): string {
  return text.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}

function isHeading(node: HtmlNode, tagName: string): node is HtmlElement {
  return "tagName" in node && node.tagName === tagName;
}

function createElement(tagName: string, attributes: Record<string, string>): HtmlElement {
  return defaultTreeAdapter.createElement(tagName, xhtmlNamespace,
    Object.entries(attributes).map(([name, value]) => ({ name, value })));
}

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "post";
}

function isNavigationHeading(question: string): boolean {
  const text = question.toLowerCase().replace(/[:.!]+$/, "");
  return navigationHeadings.includes(text);
}

/** Аккордеонная пара: разметка повторяет shared/faq/FaqItem.astro. */
function accordionItem(base: string, index: number, question: string, active: boolean) {
  const itemId = `${base}-${index}`;
  const headingId = `heading${itemId}`;
  const collapseId = `collapse${itemId}`;
  const item = createElement("div", { class: "accordion-item" });
  const header = createElement("h2", { class: "accordion-header", id: headingId });
  const button = createElement("button", {
    class: `accordion-button${active ? "" : " collapsed"}`,
    type: "button",
    "data-bs-toggle": "collapse",
    "data-bs-target": `#${collapseId}`,
    "aria-expanded": active ? "true" : "false",
    "aria-controls": collapseId,
  });
  defaultTreeAdapter.appendChild(button, defaultTreeAdapter.createTextNode(question));
  defaultTreeAdapter.appendChild(header, button);
  defaultTreeAdapter.appendChild(item, header);
  const collapse = createElement("div", {
    id: collapseId,
    class: `accordion-collapse collapse${active ? " show" : ""}`,
    role: "region",
    "aria-labelledby": headingId,
    "data-bs-parent": `#accordion_${base}`,
  });
  const body = createElement("div", { class: "accordion-body" });
  defaultTreeAdapter.appendChild(collapse, body);
  defaultTreeAdapter.appendChild(item, collapse);
  return { item, body };
}

/**
 * Превращает секцию «Частые вопросы» из тела CMS-поста в аккордеон.
 * Правит переданный фрагмент и возвращает пары «вопрос — ответ» для FAQPage.
 * Без h2#section-faq фрагмент не меняется.
 */
export function faqToAccordion(fragment: HtmlFragment, slug = ""): BlogFaqResult {
  const items: BlogFaqItem[] = [];
  const heading = [...htmlElements(fragment)].find(node =>
    node.tagName === "h2" && node.attrs.some(attribute => attribute.name === "id" && attribute.value === faqHeadingId));
  const parent = heading?.parentNode;
  if (!heading || !parent) return { fragment, items };

  const siblings = parent.childNodes;
  const sectionNodes: HtmlNode[] = [];
  for (let index = siblings.indexOf(heading) + 1; index < siblings.length; index += 1) {
    const node = siblings[index];
    if (isHeading(node, "h2")) break;
    sectionNodes.push(node);
  }

  const groups: Array<{ heading: HtmlElement; nodes: HtmlNode[] }> = [];
  for (const node of sectionNodes) {
    if (isHeading(node, "h3")) groups.push({ heading: node, nodes: [] });
    else groups[groups.length - 1]?.nodes.push(node);
  }
  const converted = groups
    .map(group => ({
      heading: group.heading,
      nodes: group.nodes,
      question: normalizeText(textContent(group.heading)),
      answer: normalizeText(group.nodes.map(textContent).join(" ")),
    }))
    // Пустой ответ и навигационные подзаголовки остаются в теле обычным h3.
    .filter(group => group.question && group.answer && !isNavigationHeading(group.question));
  if (!converted.length) return { fragment, items };

  const base = `faq-${slugify(slug)}`;
  const accordion = createElement("div", { class: "faqs-accordion our-faq-accordion", id: `accordion_${base}` });
  defaultTreeAdapter.insertBefore(parent, accordion, converted[0].heading);
  for (const [index, group] of converted.entries()) {
    // Индекс в id отвечает за уникальность, даже если вопросы повторяются;
    // первый пункт раскрыт, как FaqItem с active.
    const { item, body } = accordionItem(base, index + 1, group.question, index === 0);
    defaultTreeAdapter.appendChild(accordion, item);
    defaultTreeAdapter.detachNode(group.heading);
    for (const node of group.nodes) {
      defaultTreeAdapter.detachNode(node);
      if ("value" in node && !normalizeText(node.value)) continue;
      defaultTreeAdapter.appendChild(body, node);
    }
    items.push({ question: group.question, answer: group.answer });
  }
  return { fragment, items };
}
