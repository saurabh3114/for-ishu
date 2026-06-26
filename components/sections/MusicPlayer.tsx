"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/section";
import { herName, spotifyLabel, spotifyShareUrl } from "@/lib/data";
import { toSpotifyEmbedUrl } from "@/lib/spotify";

const embedUrl = toSpotifyEmbedUrl(spotifyShareUrl);

export function MusicPlayer() {
    return (
        <Section id="music" variant="highlight">
            <SectionHeader
                eyebrow="Our song"
                title="i love you"
                description={`This song is for you, ${herName}. Press play and feel every word.`}
            />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mx-auto w-full max-w-2xl"
            >
                <div className="overflow-hidden rounded-3xl border border-rose/15 bg-[#121212] shadow-glow">
                    <div className="border-b border-white/5 px-6 py-4 text-center">
                        <p className="font-serif text-xl text-white">{spotifyLabel}</p>
                        <p className="mt-1 text-sm text-white/40">Dedicated to {herName} ♡</p>
                    </div>

                    <iframe
                        src={embedUrl}
                        width="100%"
                        height="352"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        title={`Spotify player for ${herName}`}
                        className="block w-full border-0"
                    />

                    <div className="flex flex-col items-center gap-3 border-t border-white/5 px-6 py-4 sm:flex-row sm:justify-between">
                        <p className="text-center text-xs text-white/35 sm:text-left">
                            Log in to Spotify on this device for full playback
                        </p>
                        <a
                            href={spotifyShareUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shrink-0 rounded-full bg-[#1DB954] px-5 py-2 text-sm font-semibold text-black transition hover:bg-[#1ed760]"
                        >
                            Open in Spotify
                        </a>
                    </div>
                </div>
            </motion.div>
        </Section>
    );
}
