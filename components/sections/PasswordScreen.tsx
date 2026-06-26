"use client";

import { type FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { herName } from "@/lib/data";

const SECRET = "ishu";

export function PasswordScreen({ onUnlock }: { onUnlock: () => void }) {
    const [value, setValue] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const saved = window.sessionStorage.getItem("romantic-unlocked");
        if (saved === "true") onUnlock();
    }, [onUnlock]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (value.toLowerCase().trim() === SECRET) {
            window.sessionStorage.setItem("romantic-unlocked", "true");
            onUnlock();
            return;
        }
        setError("That's not it — try again, love.");
    };

    return (
        <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(240,171,206,0.1),transparent_60%)]" />

            <motion.div
                className="relative w-full max-w-md text-center"
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <p className="text-5xl">♡</p>
                <h2 className="mt-5 font-serif text-4xl text-white sm:text-5xl">
                    For <span className="text-love">{herName}</span>
                </h2>
                <p className="mt-4 text-white/45">Enter the secret word to unlock this love letter.</p>

                <form onSubmit={handleSubmit} className="mt-10 space-y-4">
                    <input
                        value={value}
                        onChange={(e) => {
                            setValue(e.target.value);
                            setError("");
                        }}
                        type="password"
                        placeholder="Secret word..."
                        autoFocus
                        className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 text-center text-lg text-white placeholder:text-white/25 outline-none transition focus:border-rose/50 focus:ring-2 focus:ring-rose/20"
                    />
                    {error ? <p className="text-sm text-rose">{error}</p> : null}
                    <Button type="submit" variant="love" className="w-full py-4 text-base">
                        Unlock for {herName}
                    </Button>
                </form>

                <p className="mt-8 text-sm text-white/25">Hint: the name of the one I love most</p>
            </motion.div>
        </motion.div>
    );
}
