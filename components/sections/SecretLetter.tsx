"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { herName } from "@/lib/data";

const letterCopy = [
    `My dearest ${herName},`,
    "",
    "From the moment you came into my life, everything changed. The world became brighter, softer, and infinitely more beautiful — because you were in it.",
    "",
    "I made this little corner of the internet just for you. Every word, every star, every heartbeat here belongs to you.",
    "",
    "You are my favorite person, my safest place, my greatest adventure. I love the way you laugh, the way you care, the way you make me want to be better.",
    "",
    "Ishu, I don't just love you — I adore you. Today, tomorrow, and every day after.",
    "",
    "Forever yours, with all my heart ♡"
];

export function SecretLetter() {
    return (
        <Section id="letter" variant="highlight">
            <SectionHeader eyebrow="My letter" title={`A letter for you, ${herName}`} />
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mx-auto w-full max-w-2xl"
            >
                <div className="rounded-3xl border border-rose/15 bg-midnight/40 px-8 py-12 sm:px-12 sm:py-14">
                    <div className="space-y-1 text-center font-serif text-base leading-[2] text-white/70 sm:text-lg">
                        {letterCopy.map((line, index) => (
                            <p
                                key={index}
                                className={
                                    index === 0
                                        ? "mb-6 text-3xl text-white sm:text-4xl"
                                        : line === ""
                                          ? "h-4"
                                          : line.includes("Forever yours")
                                            ? "mt-8 text-xl italic text-rose/80"
                                            : undefined
                                }
                            >
                                {line}
                            </p>
                        ))}
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}
