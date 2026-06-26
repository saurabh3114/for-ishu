"use client";

export function AmbientGlow() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
            <div className="absolute -left-1/4 top-0 h-[60vh] w-[60vw] rounded-full bg-rose/10 blur-[150px]" />
            <div className="absolute -right-1/4 top-1/3 h-[50vh] w-[50vw] rounded-full bg-aurora/8 blur-[120px]" />
            <div className="absolute bottom-0 left-1/2 h-[40vh] w-[80vw] -translate-x-1/2 rounded-full bg-rose-deep/6 blur-[100px]" />
        </div>
    );
}
