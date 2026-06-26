"use client";

import { useEffect, useState } from "react";

export function FollowButterflyGame() {
    const [position, setPosition] = useState({ x: 40, y: 35 });
    const [score, setScore] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setPosition({ x: Math.random() * 75, y: Math.random() * 70 });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-white/50">Follow the butterfly</p>
                <span className="text-xs text-rose/60">{score} taps</span>
            </div>
            <div className="relative h-48 overflow-hidden rounded-xl bg-midnight/50">
                <button
                    type="button"
                    onClick={() => setScore((s) => s + 1)}
                    className="absolute text-2xl transition hover:scale-125"
                    style={{ left: `${position.x}%`, top: `${position.y}%` }}
                >
                    🦋
                </button>
            </div>
        </div>
    );
}
