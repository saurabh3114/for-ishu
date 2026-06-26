"use client";

import { motion } from "framer-motion";
import { loveMeter } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function LoveMeter() {
    return (
        <Section variant="bare">
            <SectionHeader
                eyebrow="How I feel"
                title="My heart, measured in light"
                align="center"
            />
            <div className="mx-auto max-w-md space-y-8">
                {loveMeter.map((item, index) => (
                    <motion.div
                        key={item.label}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="text-center"
                    >
                        <p className="mb-3 font-serif text-lg text-white/70">{item.label}</p>
                        <div className="relative mx-auto h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                            <motion.div
                                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-rose/60 to-rose-deep"
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.value}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.4, ease: "easeOut", delay: index * 0.15 }}
                            />
                        </div>
                        <p className="mt-2 text-sm text-rose/70">{item.value}%</p>
                    </motion.div>
                ))}
            </div>
        </Section>
    );
}
