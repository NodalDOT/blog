"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "light" | "dark";

interface ThemeContextValue {
    preference: Theme | null;
    toggleTheme: (theme: Theme, button: HTMLButtonElement) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function subscribe(listener: () => void) {
    window.addEventListener("themechange", listener);
    return () => window.removeEventListener("themechange", listener);
}

function readPreference(): Theme | null {
    const stored = document.documentElement.dataset["theme"];
    return stored === "dark" || stored === "light" ? stored : null;
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const preference = useSyncExternalStore(subscribe, readPreference, () => null);

    function toggleTheme(theme: Theme, button: HTMLButtonElement) {
        const root = document.documentElement;
        const next = preference === theme ? null : theme;
        const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

        function update() {
            if (next) root.dataset["theme"] = next;
            else delete root.dataset["theme"];
            window.dispatchEvent(new Event("themechange"));
            try {
                if (next) localStorage.setItem("theme", next);
                else localStorage.removeItem("theme");
            } catch {
                // Storage may be disabled. Keep the selection for this page.
            }
        }

        if (
            (preference ?? system) === (next ?? system) ||
            !document.startViewTransition ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            update();
            return;
        }

        const { left, top, width, height } = button.getBoundingClientRect();
        root.style.setProperty("--theme-origin", `${left + width / 2}px ${top + height / 2}px`);
        root.classList.add("theme-transition");
        const transition = document.startViewTransition(() => flushSync(update));
        transition.finished.finally(() => {
            root.classList.remove("theme-transition");
            root.style.removeProperty("--theme-origin");
        });
    }

    return (
        <ThemeContext.Provider value={{ preference, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = (): ThemeContextValue => {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
    return ctx;
};
