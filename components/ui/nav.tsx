"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { Menu, X, Music } from "lucide-react";
import { herName } from "@/lib/data";

const links = [
    { href: "#compliments", label: "Love" },
    { href: "#letter", label: "Letter" },
    { href: "#play", label: "Play" },
    { href: "#music", label: "Music" },
    { href: "#proposal", label: "Forever" }
];

export function Nav() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    return (
        <header
            className={clsx(
                "fixed top-0 right-0 left-0 z-40 transition-all duration-500",
                scrolled ? "bg-midnight/80 py-3 backdrop-blur-2xl" : "bg-transparent py-5"
            )}
        >
            <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 sm:px-10">
                <a href="#hero" className="font-serif text-2xl text-white">
                    {herName} <span className="text-love">♡</span>
                </a>

                <div className="hidden items-center gap-2 md:flex">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="rounded-full px-4 py-2 text-sm text-white/50 transition hover:bg-white/5 hover:text-white"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <a
                        href="#music"
                        className="hidden rounded-full bg-rose/15 p-2.5 text-rose transition hover:bg-rose/25 sm:flex"
                        aria-label="Play music"
                    >
                        <Music size={18} />
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        className="rounded-full p-2.5 text-white/70 transition hover:bg-white/5 hover:text-white md:hidden"
                        aria-label={open ? "Close menu" : "Open menu"}
                    >
                        {open ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            {open ? (
                <div className="fixed inset-0 top-16 z-30 bg-midnight/95 backdrop-blur-xl md:hidden">
                    <div className="flex flex-col items-center gap-1 px-6 py-12">
                        {links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="w-full rounded-2xl py-5 text-center font-serif text-3xl text-white/80 transition hover:bg-white/5 hover:text-white"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            ) : null}
        </header>
    );
}
