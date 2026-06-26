import { herName } from "@/lib/data";

export function Footer() {
    return (
        <footer className="w-full py-16 text-center">
            <p className="text-3xl text-rose/30">♡</p>
            <p className="mt-4 font-serif text-2xl text-white/50">
                Made with love for <span className="text-love">{herName}</span>
            </p>
            <p className="mt-2 text-sm text-white/20">Forever & always</p>
        </footer>
    );
}
