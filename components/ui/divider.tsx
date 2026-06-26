export function Divider() {
    return (
        <div className="flex items-center justify-center gap-4 py-2" aria-hidden>
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-rose/30" />
            <span className="text-rose/60">♡</span>
            <span className="h-px w-16 bg-gradient-to-l from-transparent to-rose/30" />
        </div>
    );
}
