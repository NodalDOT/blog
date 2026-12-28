"use client";

import Button, { type ButtonProps } from "@/components/Button";

type ScrollButtonProps = Exclude<ButtonProps, { href: unknown }> & {
    target?: string;
    offset?: number;
    behavior?: ScrollBehavior;
    fallback?: "top" | "bottom";
};

export default function ScrollButton({
    target,
    offset = 0,
    behavior = "smooth",
    fallback = "top",
    onClick,
    ...buttonProps
}: ScrollButtonProps) {
    const scroll = () => {
        const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : behavior;

        if (target) {
            const el = document.querySelector(target);
            if (el) {
                const y = el.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top: y, behavior: scrollBehavior });
                return;
            }

            if (process.env.NODE_ENV !== "production") {
                console.warn(`ScrollButton: target "${target}" not found, using fallback scroll.`);
            }
        }

        window.scrollTo({
            top: fallback === "bottom" ? document.body.scrollHeight : 0,
            behavior: scrollBehavior,
        });
    };

    return (
        <Button
            {...buttonProps}
            onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                onClick?.(event);
                scroll();
            }}
        />
    );
}
