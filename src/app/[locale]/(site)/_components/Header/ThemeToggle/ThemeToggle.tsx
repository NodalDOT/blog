"use client";

import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import { useTheme } from "@/app/providers/theme";
import styles from "./ThemeToggle.module.scss";

export function ThemeToggle() {
    const { preference, toggleTheme } = useTheme();
    const t = useTranslations("Theme");

    return (
        <div role="group" aria-label={t("group")} className={styles["toggle"]}>
            {(["light", "dark"] as const).map((theme) => (
                <button
                    key={theme}
                    type="button"
                    aria-label={t(theme)}
                    aria-pressed={preference === theme}
                    title={preference === theme ? t("reset") : t(theme)}
                    onClick={(event) => toggleTheme(theme, event.currentTarget)}
                >
                    <Icon name={theme === "light" ? "sun" : "moon"} size={18} />
                </button>
            ))}
        </div>
    );
}
