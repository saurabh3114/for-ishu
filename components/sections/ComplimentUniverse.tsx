"use client";

import { motion } from "framer-motion";
import { compliments } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function ComplimentUniverse() {
    return (
        <Section id="compliments">
            <SectionHeader
                eyebrow="Why I love you"
                title="Ishu, you are everything"
                description="Six reasons my heart chose you — and keeps choosing you every single day."
            />
            <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {compliments.map((message, index) => (
                    <motion.div
                        key={message}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.5, delay: index * 0.07 }}
                        className="flex flex-col items-center rounded-2xl border border-white/[0.06] bg-white/[0.03] p-6 text-center transition hover:border-rose/20 hover:bg-rose/[0.04] sm:p-8"
                    >
                        <span className="mb-4 text-3xl text-rose/60">♡</span>
                        <p className="font-serif text-lg leading-relaxed text-white/80">{message}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
