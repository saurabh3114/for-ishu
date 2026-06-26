"use client";

import { motion } from "framer-motion";
import { futureDreams } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function FutureDreams() {
    return (
        <Section id="dreams" variant="bare">
            <SectionHeader
                eyebrow="Together"
                title="Dreams we'll chase"
                align="center"
            />
            <div className="space-y-3">
                {futureDreams.map((dream, index) => (
                    <motion.div
                        key={dream}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                        className="flex items-start gap-4 rounded-xl px-2 py-3"
                    >
                        <span className="mt-1 text-xs text-rose/50">✦</span>
                        <p className="font-serif text-lg text-white/75">{dream}</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
