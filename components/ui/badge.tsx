import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { type HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> { }

export function Badge({ className, ...props }: BadgeProps) {
    return (
        <span
            className={twMerge(
                clsx("inline-flex rounded-full bg-rose/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-rose", className)
            )}
            {...props}
        />
    );
}
