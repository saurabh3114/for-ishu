"use client";

import { useEffect, useState } from "react";

const pieces = ["moon", "star", "rose", "heart"];

const labels: Record<string, string> = {
    moon: "Moonlight",
    star: "Starlight",
    rose: "Rose bloom",
    heart: "Heart glow"
};

export function PromisePuzzle() {
    const [selected, setSelected] = useState<string[]>([]);
    const [shuffled, setShuffled] = useState<string[]>(pieces);

    useEffect(() => {
        setShuffled([...pieces].sort(() => Math.random() - 0.5));
    }, []);

    return (
        <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5">
            <div className="mb-4 flex items-center justify-between">
                <p className="text-sm text-white/50">Promise puzzle</p>
                <span className="text-xs text-rose/60">
                    {selected.length}/{pieces.length}
                </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
                {shuffled.map((piece) => (
                    <button
                        key={piece}
                        type="button"
                        onClick={() =>
                            setSelected((c) => (c.includes(piece) ? c : [...c, piece]))
                        }
                        className={`rounded-xl px-4 py-4 text-left transition ${
                            selected.includes(piece)
                                ? "border border-rose/20 bg-rose/10"
                                : "border border-transparent bg-midnight/40 hover:bg-midnight/60"
                        }`}
                    >
                        <span className="text-lg">{piece === "heart" ? "♡" : piece === "rose" ? "✿" : piece === "star" ? "✦" : "☽"}</span>
                        <p className="mt-1 text-xs text-white/50">{labels[piece]}</p>
                    </button>
                ))}
            </div>
        </div>
    );
}
