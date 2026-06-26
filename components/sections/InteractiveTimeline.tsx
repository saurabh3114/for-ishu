"use client";

import { motion } from "framer-motion";
import { timeline } from "@/lib/data";
import { Section, SectionHeader } from "@/components/ui/section";

export function InteractiveTimeline() {
    return (
        <Section id="timeline" variant="bare">
            <SectionHeader
                eyebrow="Our story"
                title="Moments that became forever"
                align="center"
            />
            <div className="relative mx-auto max-w-lg">
                <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-rose/40 via-rose/20 to-transparent" />
                <div className="space-y-10">
                    {timeline.map((item, index) => (
                        <motion.article
                            key={item.title}
                            initial={{ opacity: 0, x: -12 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8"
                        >
                            <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-rose/50 bg-midnight" />
                            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-rose/60">{item.date}</p>
                            <h3 className="mt-1 font-serif text-xl text-white">{item.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-white/45">{item.description}</p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </Section>
    );
}
