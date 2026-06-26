import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { type ComponentPropsWithoutRef, type ElementType, type ReactNode, type ForwardedRef, forwardRef } from "react";

interface BaseButtonProps {
    variant?: "primary" | "ghost" | "love";
    children: ReactNode;
    className?: string;
    as?: ElementType;
}

type ButtonProps<T extends ElementType = "button"> = BaseButtonProps &
    Omit<ComponentPropsWithoutRef<T>, keyof BaseButtonProps>;

export const Button = forwardRef(<T extends ElementType = "button">(
    { as, className, variant = "primary", ...props }: ButtonProps<T>,
    ref: ForwardedRef<Element>
) => {
    const Component = as ?? "button";

    return (
        <Component
            ref={ref as ForwardedRef<HTMLElement>}
            className={twMerge(
                clsx(
                    "inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium tracking-wide transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose/40",
                    variant === "primary" &&
                        "bg-rose text-midnight hover:bg-blush hover:shadow-glow",
                    variant === "love" &&
                        "bg-gradient-to-r from-rose to-rose-deep text-midnight hover:opacity-90 hover:shadow-glow",
                    variant === "ghost" &&
                        "border border-white/10 text-white/80 hover:border-rose/30 hover:bg-white/5 hover:text-white"
                ),
                className
            )}
            {...props}
        />
    );
});

Button.displayName = "Button";
