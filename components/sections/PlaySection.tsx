"use client";

import { CatchHeartGame } from "@/components/games/CatchHeartGame";
import { Section, SectionHeader } from "@/components/ui/section";
import { herName } from "@/lib/data";

export function PlaySection() {
    return (
        <Section id="play">
            <SectionHeader
                eyebrow="Just for fun"
                title={`Catch hearts for ${herName}`}
                description="Tap the floating hearts before they drift away — each one is a little I love you."
            />
            <div className="mx-auto w-full max-w-xl">
                <CatchHeartGame />
            </div>
        </Section>
    );
}
