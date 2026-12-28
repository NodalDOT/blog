"use client";

import {
    type FC,
    type MouseEventHandler,
    type ReactElement,
    cloneElement,
    isValidElement,
} from "react";

type ScrollTrigger = {
    onClick?: MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
};

type ScrollButtonProps = {
    children: ReactElement<ScrollTrigger>;
    target?: string;
    offset?: number;
    behavior?: ScrollBehavior;
    fallback?: "top" | "bottom";
};

export const ScrollButton: FC<ScrollButtonProps> = (props) => {
    const { children, target, offset = 0, behavior = "smooth", fallback = "top" } = props;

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

    const child = Array.isArray(children) ? children.find((c) => isValidElement(c)) : children;

    if (!isValidElement<ScrollTrigger>(child)) {
        return <>{children}</>;
    }

    return cloneElement(child, {
        onClick: (event) => {
            child.props.onClick?.(event);
            scroll();
        },
    });
};
