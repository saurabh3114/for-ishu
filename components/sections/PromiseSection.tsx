"use client";

import { motion } from "framer-motion";
import { promises } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function PromiseSection() {
    return (
        <Section id="promises" variant="bare">
            <SectionHeader
                eyebrow="My vows"
                title="Promises I make to you"
                align="center"
            />
            <div className="grid gap-4 sm:grid-cols-2">
                {promises.map((promise, index) => (
                    <motion.div
                        key={promise}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.08 }}
                        className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 text-center"
                    >
                        <span className="text-2xl text-rose/40">♡</span>
                        <p className="mt-3 text-sm leading-relaxed text-white/60">{promise}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
