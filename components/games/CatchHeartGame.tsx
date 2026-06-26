"use client";

import { useEffect, useState } from "react";

const HEART_COUNT = 8;

export function CatchHeartGame() {
    const [score, setScore] = useState(0);
    const [hearts, setHearts] = useState<{ id: number; top: string; left: string }[]>([]);
    const [done, setDone] = useState(false);

    useEffect(() => {
        setHearts(
            Array.from({ length: HEART_COUNT }, (_, index) => ({
                id: index,
                top: `${8 + Math.random() * 72}%`,
                left: `${8 + Math.random() * 72}%`
            }))
        );
    }, []);

    const reset = () => {
        setScore(0);
        setDone(false);
        setHearts(
            Array.from({ length: HEART_COUNT }, (_, index) => ({
                id: index,
                top: `${8 + Math.random() * 72}%`,
                left: `${8 + Math.random() * 72}%`
            }))
        );
    };

    return (
        <div className="w-full rounded-3xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between">
                <p className="font-serif text-xl text-white">Catch the hearts ♡</p>
                <span className="rounded-full bg-rose/15 px-4 py-1.5 text-sm font-medium text-rose">
                    {score} / {HEART_COUNT}
                </span>
            </div>

            <div className="relative h-64 w-full overflow-hidden rounded-2xl bg-midnight/60 sm:h-72">
                {hearts.map((heart) => (
                    <button
                        key={heart.id}
                        type="button"
                        onClick={() => {
                            const next = score + 1;
                            setScore(next);
                            setHearts((h) => h.filter((item) => item.id !== heart.id));
                            if (next === HEART_COUNT) setDone(true);
                        }}
                        className="absolute text-3xl transition hover:scale-125 active:scale-95"
                        style={{ top: heart.top, left: heart.left }}
                    >
                        ♡
                    </button>
                ))}

                {hearts.length === 0 && done ? (
                    <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                        <p className="font-serif text-2xl text-rose">All hearts caught!</p>
                        <p className="text-sm text-white/40">Every heart belongs to Ishu ♡</p>
                        <button
                            type="button"
                            onClick={reset}
                            className="rounded-full border border-rose/30 px-6 py-2 text-sm text-rose transition hover:bg-rose/10"
                        >
                            Play again
                        </button>
                    </div>
                ) : null}
            </div>
        </div>
    );
}
