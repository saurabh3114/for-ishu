"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function useLenis() {
    useEffect(() => {
        if (typeof window === "undefined") return;

        let rafId = 0;
        let lenis: Lenis | null = null;

        try {
            lenis = new Lenis({
                duration: 1.6,
                easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                orientation: "vertical",
                gestureOrientation: "vertical",
                smoothWheel: true,
                lerp: 0.1
            });

            const raf = (time: number) => {
                lenis?.raf(time);
                rafId = requestAnimationFrame(raf);
            };

            rafId = requestAnimationFrame(raf);

            const onAnchorClick = (event: MouseEvent) => {
                const target = event.target;
                if (!(target instanceof Element)) return;

                const anchor = target.closest('a[href^="#"]');
                if (!anchor || !(anchor instanceof HTMLAnchorElement)) return;

                const hash = anchor.getAttribute("href");
                if (!hash || hash === "#") return;

                const el = document.querySelector(hash);
                if (!el || !(el instanceof HTMLElement)) return;

                event.preventDefault();
                lenis?.scrollTo(el, { offset: -80 });
            };

            document.addEventListener("click", onAnchorClick);
            return () => {
                document.removeEventListener("click", onAnchorClick);
                cancelAnimationFrame(rafId);
                lenis?.destroy();
                lenis = null;
            };
        } catch {
            return () => {
                cancelAnimationFrame(rafId);
                lenis?.destroy();
            };
        }
    }, []);
}
