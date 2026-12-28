"use client";

import { useEffect, useMemo, useRef, type FC } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { PostPaths } from "@/modules/posts/server/getPosts";
import styles from "./Header.module.scss";

import { Icon } from "@/components/Icon";
import { throttle } from "@/lib/throttle";
import { GITHUB_URL } from "@/config/contacts";
import { getNavigationsLinks } from "./navigation";
import { ThemeToggle } from "./ThemeToggle/ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher/LanguageSwitcher";
import { MobileMenu } from "./MobileMenu/MobileMenu";
import { Navigation } from "./Navigation/Navigation";

export const Header: FC<{ postPaths: PostPaths }> = ({ postPaths }) => {
    const locale = useLocale();
    const t = useTranslations();
    const headerRef = useRef<HTMLElement | null>(null);
    useEffect(() => {
        const setHeight = () => {
            if (headerRef.current) {
                const height = headerRef.current.offsetHeight;
                document.body.style.setProperty("--header-height", `${height}px`);
            }
        };

        setHeight();

        const onResize = throttle(setHeight, 300);
        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("resize", onResize);
            onResize.cancel();
        };
    }, []);

    const links = useMemo(
        () =>
            getNavigationsLinks().map((link) => ({
                href: link.href,
                label: t(link.labelKey),
            })),
        [t]
    );

    const navAriaLabel = useMemo(() => t("Nav.ariaLabel"), [t]);

    return (
        <header ref={headerRef} className={styles["header"]}>
            <div className={styles["header__nav-desktop"]}>
                <Navigation links={links} ariaLabel={navAriaLabel} />
            </div>

            <MobileMenu links={links} ariaLabel={navAriaLabel} />

            <div className={styles["header__socials"]}>
                <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("Social.githubAria")}
                    className={styles["header__social"]}
                >
                    <Icon name="github" size={48} />
                </a>
                <a
                    href={`/${locale}/rss.xml`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("Social.rssAria")}
                    className={styles["header__social"]}
                >
                    <Icon name="rss" size={48} />
                </a>
            </div>

            <div className={styles["header__settings"]}>
                <ThemeToggle />
                <LanguageSwitcher postPaths={postPaths} />
            </div>
        </header>
    );
};
