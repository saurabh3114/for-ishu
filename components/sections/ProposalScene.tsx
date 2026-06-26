"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Section, SectionHeader } from "@/components/ui/section";
import { herName } from "@/lib/data";

function Celebration({ onDone }: { onDone: () => void }) {
    const hearts = Array.from({ length: 24 }, (_, i) => i);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight/90 px-6 backdrop-blur-md"
            onClick={onDone}
        >
            {hearts.map((i) => (
                <motion.span
                    key={i}
                    className="pointer-events-none absolute text-2xl sm:text-3xl"
                    initial={{
                        x: 0,
                        y: 0,
                        opacity: 1,
                        scale: 0
                    }}
                    animate={{
                        x: (Math.random() - 0.5) * 600,
                        y: (Math.random() - 0.5) * 600,
                        opacity: 0,
                        scale: Math.random() * 1.5 + 0.5
                    }}
                    transition={{ duration: 2, delay: i * 0.05, ease: "easeOut" }}
                    style={{ left: "50%", top: "50%" }}
                >
                    ♡
                </motion.span>
            ))}

            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 12, delay: 0.2 }}
                className="relative z-10 max-w-lg text-center"
                onClick={(e) => e.stopPropagation()}
            >
                <p className="text-6xl">💕</p>
                <h3 className="mt-6 font-serif text-4xl text-white sm:text-5xl">
                    She said <span className="text-love">YES!</span>
                </h3>
                <p className="mt-4 text-lg text-white/50">
                    {herName}, you just made me the happiest person alive.
                </p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button
                        variant="love"
                        type="button"
                        onClick={() => {
                            onDone();
                            document.querySelector("#music")?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Play our song ♡
                    </Button>
                    <Button variant="ghost" onClick={onDone}>
                        Close
                    </Button>
                </div>
                <p className="mt-6 text-xs text-white/25">Tap anywhere to close</p>
            </motion.div>
        </motion.div>
    );
}

export function ProposalScene() {
    const [saidYes, setSaidYes] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);

    const handleYes = () => {
        setSaidYes(true);
        setShowCelebration(true);
        if (typeof window !== "undefined") {
            window.sessionStorage.setItem("ishu-said-yes", "true");
        }
    };

    return (
        <>
            <Section id="proposal" variant="highlight">
                <SectionHeader
                    eyebrow="The question"
                    title={`${herName}, will you be mine forever?`}
                    description="Every beat of my heart already knows the answer."
                />
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto w-full max-w-xl text-center"
                >
                    <p className="text-lg leading-relaxed text-white/50">
                        I promise to love you through every season, cherish every smile, and hold your hand through every adventure life brings us.
                    </p>

                    {saidYes ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="mt-10 rounded-2xl border border-rose/20 bg-rose/10 px-6 py-8"
                        >
                            <p className="font-serif text-2xl text-rose">Yes! Forever yours ♡</p>
                            <p className="mt-2 text-sm text-white/50">I love you, {herName}</p>
                        </motion.div>
                    ) : (
                        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <Button
                                type="button"
                                variant="love"
                                className="min-w-[200px] py-4 text-base"
                                onClick={handleYes}
                            >
                                Yes, {herName}! ♡
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                className="min-w-[200px] py-4 text-base"
                                onClick={handleYes}
                            >
                                Always & Forever ♡
                            </Button>
                        </div>
                    )}

                    {!saidYes ? (
                        <p className="mt-10 font-serif text-xl italic text-rose/60">
                            (both buttons mean yes)
                        </p>
                    ) : null}
                </motion.div>
            </Section>

            <AnimatePresence>
                {showCelebration ? <Celebration onDone={() => setShowCelebration(false)} /> : null}
            </AnimatePresence>
        </>
    );
}
