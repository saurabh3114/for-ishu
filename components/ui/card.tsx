import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { type HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> { }

export function Card({ className, ...props }: CardProps) {
    return (
        <div
            className={twMerge(
                clsx("rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-2xl", className),
            )}
            {...props}
        />
    );
}
