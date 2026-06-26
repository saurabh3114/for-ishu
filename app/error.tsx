"use client";

import { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
    error: Error;
    reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="grid min-h-screen place-items-center bg-midnight px-6 py-16 text-white">
            <div className="max-w-xl rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-2xl">
                <p className="text-sm uppercase tracking-[0.35em] text-rose">Unexpected emotion</p>
                <h1 className="mt-4 text-4xl font-semibold">Something beautiful took a pause.</h1>
                <p className="mt-4 text-base leading-7 text-slate-300">The story will continue as soon as we gather the constellations.</p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    <button onClick={reset} className="rounded-full bg-rose px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-blush/90">
                        Try again
                    </button>
                    <Link href="/" className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5">
                        Return home
                    </Link>
                </div>
            </div>
        </main>
    );
}
