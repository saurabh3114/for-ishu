"use client";

import { motion } from "framer-motion";
import { LottiePlayer } from "@/components/ui/LottiePlayer";
import { Button } from "@/components/ui/button";
import { heroData, herName } from "@/lib/data";
import { introLottie } from "@/lib/introAnimation";

export function HeroSection() {
    return (
        <section
            id="hero"
            className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center sm:px-12"
        >
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-[min(90vw,600px)] w-[min(90vw,600px)] opacity-20">
                    <LottiePlayer animationData={introLottie} loop autoplay className="h-full w-full" />
                </div>
            </div>

            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,171,206,0.12),transparent_65%)]" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-10 w-full max-w-4xl"
            >
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mb-6 text-sm font-medium uppercase tracking-[0.4em] text-rose/80"
                >
                    A love story for {herName}
                </motion.p>

                <h1 className="font-serif text-5xl font-medium leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl">
                    I love you,{" "}
                    <span className="text-love">{herName}</span>
                </h1>

                <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/50 sm:text-xl">
                    {heroData.subtitle}
                </p>

                <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button variant="love" as="a" href="#letter" className="min-w-[180px] px-8 py-4 text-base">
                        Open my letter
                    </Button>
                    <Button variant="ghost" as="a" href="#music" className="min-w-[180px] px-8 py-4 text-base">
                        Play our song
                    </Button>
                </div>
            </motion.div>

            <motion.a
                href="#compliments"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/30 transition hover:text-rose/70"
            >
                <span className="text-[10px] uppercase tracking-[0.35em]">Discover</span>
                <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-xl">
                    ↓
                </motion.span>
            </motion.a>
        </section>
    );
}
