"use client";

import { miniGames } from "@/lib/data";
import { CatchHeartGame } from "@/components/games/CatchHeartGame";
import { FollowButterflyGame } from "@/components/games/FollowButterflyGame";
import { PromisePuzzle } from "@/components/games/PromisePuzzle";
import { Section, SectionHeader } from "@/components/ui/section";

export function MiniGames() {
    return (
        <Section id="games" variant="bare">
            <SectionHeader
                eyebrow="Play"
                title="Little games, big smiles"
                align="center"
            />
            <div className="mb-6 flex flex-wrap justify-center gap-2">
                {miniGames.map((game) => (
                    <a
                        key={game.title}
                        href={game.link}
                        className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/50 transition hover:border-rose/30 hover:text-white"
                    >
                        {game.title}
                    </a>
                ))}
            </div>
            <div className="space-y-5">
                <div id="game-1">
                    <CatchHeartGame />
                </div>
                <div id="game-2">
                    <FollowButterflyGame />
                </div>
                <div id="game-3">
                    <PromisePuzzle />
                </div>
            </div>
        </Section>
    );
}
