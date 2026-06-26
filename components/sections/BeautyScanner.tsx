"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import { Section, SectionHeader } from "@/components/ui/section";

export function BeautyScanner() {
    const x = useMotionValue(50);
    const gradient = useTransform(x, [0, 100], ["0%", "100%"]);

    useEffect(() => {
        const interval = setInterval(() => {
            x.set(Math.random() * 100);
        }, 2400);
        return () => clearInterval(interval);
    }, [x]);

    return (
        <Section>
            <SectionHeader
                eyebrow="Beauty scanner"
                title="The canvas reveals how breathtaking she is"
                description="Watch the scanner drift across a portrait made of gentle stars and rose light."
            />
            <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-midnight/70 p-5 shadow-glow sm:p-6">
                <motion.div
                    style={{ left: gradient }}
                    className="pointer-events-none absolute inset-y-0 w-[15%] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-xl"
                />
                <div className="relative grid gap-5 lg:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6">
                        <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">Scan result</p>
                        <h3 className="mt-3 font-serif text-2xl font-medium text-white">
                            Her beauty is a constellation of grace
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                            Soft light, warm whispers, and a presence that feels like moonlit velvet.
                        </p>
                    </div>
                    <div className="flex flex-col justify-center rounded-xl border border-white/10 bg-gradient-to-br from-rose/10 to-aurora/5 p-6">
                        <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">Radiance meter</p>
                        <p className="mt-4 font-serif text-3xl font-medium text-white">Eternal glow</p>
                        <p className="mt-2 text-sm text-slate-300">Every scan finds more poetry in her light.</p>
                    </div>
                </div>
            </div>
        </Section>
    );
}
