import type { CaseEntry } from "./server/w1do/cases";
import { CASE_SCENES } from "./case-scenes";

export type SceneKind = "problem" | "call" | "calendar" | "documents" | "routing" | "chart" | "review" | "flow" | "result";

export interface StoryScene {
    scene: SceneKind;
    items: string[];
    lines?: string[];
}

export interface StoryStep extends StoryScene {
    label?: string;
    title: string;
    text: string;
}

export interface CaseStoryData {
    slug: string;
    lead: string;
    poster: string;
    posterAlt: string;
    posterIsDrawing: boolean;
    steps: StoryStep[];
}

const sceneRules: [SceneKind, RegExp][] = [
    ["review", /провер|качеств/i],
    ["calendar", /календар|запис|расписан|план/i],
    ["routing", /передач|оператор|эскалац|классифик|маршрут/i],
    ["chart", /прогноз|спрос|отч[её]т|аналит|сигнал|остат|sku|импорт|оценк/i],
    ["documents", /документ|источник|индекс|поиск|семантик|данн|черновик|тз|компетенц/i],
    ["call", /звон|телефон|вопрос|диалог/i],
];

const sceneDefaults: Record<SceneKind, string[]> = {
    problem: [],
    call: ["Запрос", "Детали", "Контакт"],
    calendar: ["Пн", "Вт", "Ср", "Чт", "Пт"],
    documents: ["Документы", "Фрагменты", "Ссылки"],
    routing: ["Обращение", "Типовой вопрос", "Сложный случай", "Сотрудник"],
    chart: ["Данные", "Расчёт", "Сигнал"],
    review: ["Примеры", "Сверка", "Настройка"],
    flow: ["Данные", "Агент", "Сотрудник"],
    result: [],
};

const firstPerson = /(^|[^а-яё])(я|мой|моя|мои)([^а-яё]|$)/i;

const sentences = (text: string) => text.match(/[^.!?]+[.!?]*/g)?.map((part) => part.trim()) ?? [];

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const teamVoice = (text: string) => capitalize(sentences(text).filter((part) => !firstPerson.test(part)).join(" "));

function detectScene(title: string, description: string): SceneKind {
    const match = (text: string) => sceneRules.find(([, pattern]) => pattern.test(text))?.[0];
    return match(title) ?? match(description) ?? "flow";
}

function problemStep(entry: CaseEntry): StoryStep[] {
    const [first] = entry.challenges;
    if (!first) return [];
    return [{
        label: "Что было",
        title: first.title,
        text: sentences(teamVoice(first.description))[0] ?? "",
        scene: "problem",
        items: entry.challenges.map((challenge) => challenge.title),
    }];
}

function solutionSteps(entry: CaseEntry): StoryStep[] {
    return entry.approach.map((step, index) => {
        const scene = detectScene(step.title, step.description);
        return {
            label: index === 0 ? "Что сделали" : undefined,
            title: step.title,
            text: teamVoice(step.description),
            scene,
            items: sceneDefaults[scene],
            ...CASE_SCENES[entry.id]?.[index],
        };
    });
}

function resultStep(entry: CaseEntry): StoryStep[] {
    const text = teamVoice(entry.approachConclusion);
    const items = entry.challenges.flatMap((challenge) => challenge.points).map((point) => point.replace(/\.$/, ""));
    if (!text && !items.length) return [];
    return [{ label: "Что получилось", title: "Результат", text, scene: "result", items }];
}

export function buildCaseStory(entry: CaseEntry, photo?: { src: string; alt: string }): CaseStoryData | undefined {
    const steps = [...problemStep(entry), ...solutionSteps(entry), ...resultStep(entry)];
    if (steps.length < 2) return undefined;
    return {
        slug: entry.id,
        lead: teamVoice(entry.description),
        poster: photo?.src ?? entry.image,
        posterAlt: photo?.alt ?? entry.title,
        posterIsDrawing: !photo && /\.svg(\?|$)/i.test(entry.image),
        steps,
    };
}
