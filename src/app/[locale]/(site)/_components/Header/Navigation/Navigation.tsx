"use client";

import React, { type FC } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import styles from "./Navigation.module.scss";
import { classNames } from "@/lib/classNames";

interface NavigationProps {
    links: Array<{ href: string; label: string }>;
    ariaLabel?: string;
}

const NavigationComponent: FC<NavigationProps> = (props) => {
    const { links, ariaLabel } = props;
    const pathname = usePathname();
    return (
        <nav className={classNames(styles["navigation"])} aria-label={ariaLabel}>
            <ul className={classNames(styles["navigation__list"])}>
                {links.map(({ href, label }) => (
                    <li key={href}>
                        <Link
                            href={href}
                            className={styles["navigation__link"]}
                            aria-current={pathname === href ? "page" : undefined}
                        >
                            {label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export const Navigation = React.memo(NavigationComponent);
