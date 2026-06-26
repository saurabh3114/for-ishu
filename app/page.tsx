"use client";

import { useCallback, useEffect, useState } from "react";
import { useLenis } from "@/hooks/useLenis";
import { AmbientGlow } from "@/components/ui/ambient";
import { Nav } from "@/components/ui/nav";
import { Footer } from "@/components/ui/footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ComplimentUniverse } from "@/components/sections/ComplimentUniverse";
import { SecretLetter } from "@/components/sections/SecretLetter";
import { PlaySection } from "@/components/sections/PlaySection";
import { MusicPlayer } from "@/components/sections/MusicPlayer";
import { ProposalScene } from "@/components/sections/ProposalScene";
import { EndingScene } from "@/components/sections/EndingScene";
import { PasswordScreen } from "@/components/sections/PasswordScreen";

export default function Page() {
    const [unlocked, setUnlocked] = useState(false);

    const handleUnlock = useCallback(() => setUnlocked(true), []);

    useLenis();

    useEffect(() => {
        if (typeof window === "undefined") return;
        setUnlocked(window.sessionStorage.getItem("romantic-unlocked") === "true");
    }, []);

    return (
        <>
            {!unlocked && <PasswordScreen onUnlock={handleUnlock} />}
            <AmbientGlow />
            <Nav />
            <main className="relative z-10 w-full">
                <HeroSection />
                <ComplimentUniverse />
                <SecretLetter />
                <PlaySection />
                <MusicPlayer />
                <ProposalScene />
                <EndingScene />
                <Footer />
            </main>
        </>
    );
}
