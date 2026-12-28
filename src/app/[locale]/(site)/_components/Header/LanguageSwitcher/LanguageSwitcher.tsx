"use client";

import { type FC } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Icon } from "@/components/Icon";
import type { PostPaths } from "@/modules/posts/server/getPosts";
import styles from "./LanguageSwitcher.module.scss";
import { classNames } from "@/lib/classNames";

export const LanguageSwitcher: FC<{ postPaths: PostPaths }> = ({ postPaths }) => {
    const pathname = usePathname();
    const paths = postPaths[pathname];
    const locale = useLocale();
    const t = useTranslations("LanguageSwitcher");

    return (
        <div className={styles["language-switcher"]}>
            <button
                type="button"
                aria-label={t("ariaLabel")}
                className={styles["language-switcher__trigger"]}
            >
                <Icon name="languages" size={24} />
            </button>

            <ul className={styles["language-switcher__options"]}>
                {routing.locales
                    .filter((lang) => !paths || paths[lang])
                    .map((lang) => (
                        <li key={lang}>
                            <Link
                                href={paths?.[lang] ?? pathname}
                                locale={lang}
                                hrefLang={lang}
                                aria-current={locale === lang ? "true" : undefined}
                                className={classNames(locale === lang && styles["selected"])}
                                tabIndex={locale === lang ? -1 : undefined}
                            >
                                {lang.toUpperCase()}
                            </Link>
                        </li>
                    ))}
            </ul>
        </div>
    );
};
