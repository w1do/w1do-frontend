import { useCallback, useEffect, useRef, useState } from "react";
import SubscriptionModal from "./SubscriptionModal";
import { VIDEO_SOON_NOTE } from "../../lib/courses/labels";
import type { CoursesAccess, CoursesLessonContent } from "../../lib/courses/types";
import "./CourseAccess.css";

/**
 * Остров доступа к курсам: читает состояние подписки, разблокирует платные уроки
 * без перезагрузки и открывает модалку подписки по клику на data-courses-subscribe.
 * Тело урока приходит только от /api/courses/lesson и только при grants_access.
 */

interface CourseAccessProps {
    /** Путь страницы курса: на него возвращаемся после оплаты. */
    returnPath?: string;
}

const ACCESS_ENDPOINT = "/api/courses/access";
const LESSON_ENDPOINT = "/api/courses/lesson";

async function fetchAccess(): Promise<CoursesAccess | null> {
    try {
        const response = await fetch(ACCESS_ENDPOINT, {
            headers: { Accept: "application/json" },
            cache: "no-store",
            credentials: "same-origin",
        });
        if (!response.ok) return null;
        return await response.json() as CoursesAccess;
    } catch {
        return null;
    }
}

/** Разметка разблокированного урока: та же структура, что рендерит LessonList. */
function renderLessonContent(lesson: CoursesLessonContent): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "courses-lesson__unlocked";

    if (lesson.summary) {
        const summary = document.createElement("p");
        summary.className = "courses-lesson__summary";
        summary.textContent = lesson.summary;
        wrapper.append(summary);
    }

    if (lesson.videoUrl) {
        const video = document.createElement("video");
        video.className = "courses-lesson__video";
        video.controls = true;
        video.preload = "none";
        video.src = lesson.videoUrl;
        wrapper.append(video);
    } else {
        const note = document.createElement("p");
        note.className = "courses-lesson__note";
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-video";
        icon.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = VIDEO_SOON_NOTE;
        note.append(icon, label);
        wrapper.append(note);
    }

    if (lesson.body) {
        const body = document.createElement("div");
        body.className = "courses-lesson__body";
        // Тело урока — HTML из CMS, как и в серверной разметке.
        body.innerHTML = lesson.body;
        wrapper.append(body);
    }

    return wrapper;
}

export default function CourseAccess({ returnPath = "/courses" }: CourseAccessProps) {
    const [access, setAccess] = useState<CoursesAccess | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [planCode, setPlanCode] = useState("");
    const unlocked = useRef(false);

    const unlockLessons = useCallback(async () => {
        if (unlocked.current) return;
        unlocked.current = true;
        const slots = Array.from(document.querySelectorAll<HTMLElement>("[data-lesson-slot][data-lesson-locked]"));
        for (const slot of slots) {
            const payload = {
                categorySlug: slot.dataset.categorySlug || "",
                courseSlug: slot.dataset.courseSlug || "",
                lessonSlug: slot.dataset.lessonSlug || "",
            };
            if (!payload.categorySlug || !payload.courseSlug || !payload.lessonSlug) continue;
            try {
                const response = await fetch(LESSON_ENDPOINT, {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Accept: "application/json" },
                    body: JSON.stringify(payload),
                    credentials: "same-origin",
                });
                if (!response.ok) continue;
                const lesson = await response.json() as CoursesLessonContent;
                const lock = slot.querySelector("[data-lesson-lock]");
                if (!lock) continue;
                lock.replaceWith(renderLessonContent(lesson));
                slot.removeAttribute("data-lesson-locked");
                slot.removeAttribute("data-courses-subscribe");
                slot.removeAttribute("data-plan-code");
            } catch {
                // Доступ не подтверждён — замок остаётся на месте.
            }
        }
    }, []);

    useEffect(() => {
        let cancelled = false;
        void (async () => {
            const next = await fetchAccess();
            if (cancelled || !next) return;
            setAccess(next);
            if (next.subscription?.grantsAccess) void unlockLessons();
        })();
        return () => {
            cancelled = true;
        };
    }, [unlockLessons]);

    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-courses-subscribe]") : null;
            if (!target) return;
            event.preventDefault();
            setPlanCode(target.dataset.planCode || "");
            setModalOpen(true);
        };
        document.addEventListener("click", onClick);
        return () => document.removeEventListener("click", onClick);
    }, []);

    const refreshAccess = useCallback(async () => {
        const next = await fetchAccess();
        if (next) setAccess(next);
        return next;
    }, []);

    const closeModal = useCallback(() => setModalOpen(false), []);

    const handleAccessGranted = useCallback((next: CoursesAccess) => {
        setAccess(next);
        void unlockLessons();
    }, [unlockLessons]);

    return (
        <SubscriptionModal
            open={modalOpen}
            planCode={planCode}
            plan={access?.plan}
            access={access}
            returnPath={returnPath}
            onClose={closeModal}
            refreshAccess={refreshAccess}
            onAccessGranted={handleAccessGranted}
        />
    );
}
