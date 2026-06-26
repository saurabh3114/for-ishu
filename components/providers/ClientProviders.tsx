"use client";

import { useEffect, type ReactNode } from "react";

/**
 * Prevents Next.js dev overlay from crashing on benign webpack
 * chunk-load rejections that pass a DOM Event instead of an Error.
 */
export function ClientProviders({ children }: { children: ReactNode }) {
    useEffect(() => {
        const onUnhandledRejection = (event: PromiseRejectionEvent) => {
            const { reason } = event;

            if (reason instanceof Event) {
                event.preventDefault();
                return;
            }

            if (reason && typeof reason === "object" && "type" in reason && reason.type === "error") {
                event.preventDefault();
            }
        };

        window.addEventListener("unhandledrejection", onUnhandledRejection);
        return () => window.removeEventListener("unhandledrejection", onUnhandledRejection);
    }, []);

    return children;
}
