"use client";

import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { introLottie } from "@/lib/introAnimation";
import { Section } from "@/components/ui/section";

export function MovieIntro() {
    return (
        <Section variant="highlight">
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
            >
                <div className="space-y-5">
                    <span className="inline-flex rounded-full bg-rose/15 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.28em] text-rose">
                        Opening scene
                    </span>
                    <h2 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl">
                        A movie preview written just for her
                    </h2>
                    <p className="max-w-xl text-base leading-relaxed text-slate-300">
                        The first cinematic chapter of a love story where stars dance, glass glows, and every moment is made to make her smile.
                    </p>
                </div>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-midnight/90 shadow-glow">
                    <Lottie animationData={introLottie} loop autoplay className="h-full w-full" />
                </div>
            </motion.div>
        </Section>
    );
}
