import Link from "next/link";

export default function NotFound() {
    return (
        <main className="grid min-h-screen place-items-center bg-midnight px-6 py-16 text-white">
            <div className="max-w-xl rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-soft backdrop-blur-2xl">
                <p className="text-sm uppercase tracking-[0.35em] text-blush">Page not found</p>
                <h1 className="mt-4 text-4xl font-semibold">The stars missed the path.</h1>
                <p className="mt-4 text-base leading-7 text-slate-300">No worries, the next scene is waiting for you in the love story.</p>
                <Link href="/" className="mt-8 inline-flex rounded-full bg-blush px-6 py-3 text-sm font-semibold text-midnight shadow-glow transition hover:bg-rose/90">
                    Return to Dream
                </Link>
            </div>
        </main>
    );
}
