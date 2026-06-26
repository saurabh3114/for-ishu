"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { herName } from "@/lib/data";

export function EndingScene() {
    return (
        <Section>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center"
            >
                <p className="text-5xl text-rose/40">♡</p>
                <h2 className="mt-6 font-serif text-4xl text-white sm:text-5xl lg:text-6xl">
                    I love you, <span className="text-love">{herName}</span>
                </h2>
                <p className="mx-auto mt-5 max-w-md text-white/40">
                    This is only the beginning of our story. Thank you for being you.
                </p>
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button variant="love" as="a" href="#hero">
                        Start again
                    </Button>
                    <Button variant="ghost" as="a" href="#music">
                        Play our song
                    </Button>
                </div>
            </motion.div>
        </Section>
    );
}
