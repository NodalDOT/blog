"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

const themeInitScript = `(() => {
    let stored;
    try {
        stored = localStorage.getItem("theme");
    } catch {}
    const systemTheme = typeof window.matchMedia === "function"
        && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    const theme = stored === "light" || stored === "dark" ? stored : systemTheme;
    document.documentElement.setAttribute("data-theme", theme);
})();`;

export function ThemeInitScript() {
    const inserted = useRef(false);

    useServerInsertedHTML(() => {
        // Streaming can flush the head more than once per document.
        if (inserted.current) return null;
        inserted.current = true;
        return <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />;
    });

    return null;
}
