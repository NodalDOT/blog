"use client";

import { useEffect, useOptimistic } from "react";
import { useTranslations } from "next-intl";
import styles from "./NavigationProgress.module.scss";

export function NavigationProgress() {
    const t = useTranslations("NavigationProgress");
    const [pending, setPending] = useOptimistic(false);

    useEffect(() => {
        // Next invokes the hook inside the router transition. React rolls back
        // the optimistic flag when that transition finishes or is interrupted.
        const start = () => setPending(true);
        window.addEventListener("blog:navigation-start", start);
        return () => window.removeEventListener("blog:navigation-start", start);
    }, [setPending]);

    if (!pending) return null;

    return (
        <div className={styles["progress"]} role="status">
            <span>{t("loading")}</span>
        </div>
    );
}
