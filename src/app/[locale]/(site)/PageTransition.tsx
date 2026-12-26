"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";

export function PageTransition({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    return (
        <ViewTransition key={pathname} name="page" default="none" share="route">
            {children}
        </ViewTransition>
    );
}
