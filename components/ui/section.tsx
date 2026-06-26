import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { type HTMLAttributes, type ReactNode } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
    id?: string;
    children: ReactNode;
    variant?: "default" | "highlight" | "fullscreen" | "bare";
}

export function Section({ id, className, children, variant = "fullscreen", ...props }: SectionProps) {
    return (
        <section
            id={id}
            className={twMerge(
                clsx(
                    "relative flex w-full flex-col items-center justify-center px-6 py-20 sm:px-12 sm:py-24",
                    variant === "fullscreen" && "min-h-screen",
                    variant === "highlight" &&
                        "min-h-screen bg-gradient-to-b from-rose/[0.06] via-transparent to-transparent",
                    variant === "default" && "py-16",
                    variant === "bare" && "py-16"
                ),
                className
            )}
            {...props}
        >
            <div className="w-full max-w-5xl">{children}</div>
        </section>
    );
}

interface SectionHeaderProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
}

export function SectionHeader({ eyebrow, title, description, align = "center" }: SectionHeaderProps) {
    return (
        <div
            className={clsx(
                "mb-12 sm:mb-14",
                align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
            )}
        >
            {eyebrow ? (
                <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.35em] text-rose/80">
                    {eyebrow}
                </p>
            ) : null}
            <h2 className="font-serif text-4xl font-medium leading-[1.1] text-white sm:text-5xl lg:text-6xl">
                {title}
            </h2>
            {description ? (
                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/50">{description}</p>
            ) : null}
        </div>
    );
}
