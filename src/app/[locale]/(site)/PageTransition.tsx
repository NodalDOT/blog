"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { useLayoutEffect, useRef, ViewTransition, type ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const locale = useLocale();
    const label = locale === "ru" ? "Загрузка" : "Loading";
    const indicator = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (indicator.current) indicator.current.ariaHidden = "true";
    }, [pathname]);

    return (
        <>
            <div
                ref={indicator}
                id="route-loading"
                data-pathname={pathname}
                role="status"
                aria-label={locale === "ru" ? "Загрузка страницы" : "Loading page"}
                aria-hidden="true"
            >
                <span aria-hidden="true">
                    {Array.from(label, (letter, index) => (
                        <span key={index} style={{ animationDelay: `${index * 75}ms` }}>
                            {letter}
                        </span>
                    ))}
                </span>
            </div>
            <ViewTransition key={pathname} name="page" default="none" share="route">
                {children}
            </ViewTransition>
        </>
    );
}
