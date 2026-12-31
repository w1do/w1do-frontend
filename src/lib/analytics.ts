const YM_COUNTER_ID = (import.meta.env.PUBLIC_YM_COUNTER_ID ?? "").trim();

type YmFunction = (counterId: number, method: string, ...args: unknown[]) => void;

declare global {
    interface Window {
        ym?: YmFunction;
        __ymReady?: boolean;
    }
}

export function getYmCounterId(): number {
    const counterId = Number(YM_COUNTER_ID);
    return Number.isFinite(counterId) ? counterId : 0;
}

export function trackGoal(goal: string, params?: Record<string, unknown>): void {
    if (typeof window === "undefined") return;

    const counterId = getYmCounterId();
    const ym = window.ym;

    if (!counterId || window.__ymReady !== true || typeof ym !== "function") return;

    if (params) {
        ym(counterId, "reachGoal", goal, params);
    } else {
        ym(counterId, "reachGoal", goal);
    }
}
