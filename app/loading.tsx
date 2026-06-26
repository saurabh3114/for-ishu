"use client";

import { motion } from "framer-motion";

export default function Loading() {
    return (
        <main className="fixed inset-0 z-50 grid place-items-center bg-midnight/95 text-white">
            <motion.div
                className="flex flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-2xl"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-rose/10 text-4xl text-rose shadow-glow">💖</div>
                <p className="max-w-xs text-center text-sm leading-6 text-blush">Every moment is being crafted with stardust and soft light. Please wait while magic wakes.</p>
            </motion.div>
        </main>
    );
}
