"use client";

import { useEffect, type RefObject } from "react";

interface CursorProximityGlowOptions {
    radius?: number;
}

/**
 * Tracks cursor proximity to an element and writes `--glow-x`, `--glow-y`,
 * and `--glow-opacity` CSS custom properties via requestAnimationFrame.
 * Skips hidden elements (0x0 bounds) and avoids redundant updates when the
 * pointer is outside the activation radius.
 */
export function useCursorProximityGlow(
    ref: RefObject<HTMLElement | null>,
    { radius = 200 }: CursorProximityGlowOptions = {}
) {
    useEffect(() => {
        let cursor: { x: number; y: number } | null = null;
        let frame = 0;
        let isActive = false;

        const resetGlow = () => {
            if (!isActive) return;
            isActive = false;
            const el = ref.current;
            if (!el) return;
            el.style.setProperty("--glow-opacity", "0");
        };

        const updateGlow = () => {
            frame = 0;
            const el = ref.current;
            if (!el || !cursor) return;

            const rect = el.getBoundingClientRect();
            if (!rect.width || !rect.height) {
                resetGlow();
                return;
            }

            const dx = Math.max(rect.left - cursor.x, 0, cursor.x - rect.right);
            const dy = Math.max(rect.top - cursor.y, 0, cursor.y - rect.bottom);
            const distance = Math.hypot(dx, dy);

            if (distance >= radius) {
                resetGlow();
                return;
            }

            const opacity = Math.max(0, 1 - distance / radius);
            isActive = true;
            el.style.setProperty("--glow-x", `${cursor.x - rect.left}px`);
            el.style.setProperty("--glow-y", `${cursor.y - rect.top}px`);
            el.style.setProperty("--glow-opacity", opacity.toFixed(3));
        };

        const scheduleUpdate = () => {
            if (cursor && !frame) {
                frame = window.requestAnimationFrame(updateGlow);
            }
        };

        const clearGlow = () => {
            cursor = null;
            window.cancelAnimationFrame(frame);
            frame = 0;
            resetGlow();
        };

        const handlePointerMove = (event: PointerEvent) => {
            if (event.pointerType === "touch") {
                clearGlow();
                return;
            }
            cursor = { x: event.clientX, y: event.clientY };
            scheduleUpdate();
        };

        const handlePointerOut = (event: PointerEvent) => {
            if (!event.relatedTarget) clearGlow();
        };

        window.addEventListener("pointermove", handlePointerMove, { passive: true });
        window.addEventListener("pointerout", handlePointerOut);
        window.addEventListener("blur", clearGlow);
        window.addEventListener("scroll", scheduleUpdate, { passive: true, capture: true });
        window.addEventListener("resize", scheduleUpdate);

        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerout", handlePointerOut);
            window.removeEventListener("blur", clearGlow);
            window.removeEventListener("scroll", scheduleUpdate, true);
            window.removeEventListener("resize", scheduleUpdate);
        };
    }, [ref, radius]);
}
