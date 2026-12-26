"use client";

import React, { type FC } from "react";
import { usePathname } from "@/shared/i18n/navigation";
import styles from "./Navigation.module.scss";
import Link from "@/shared/ui/Link";
import { classNames } from "@/shared/lib/classNames";

interface NavigationProps {
    links: Array<{ href: string; label: string }>;
    ariaLabel?: string;
}

const NavigationComponent: FC<NavigationProps> = (props) => {
    const { links, ariaLabel } = props;
    const pathname = usePathname();
    const active =
        pathname.startsWith("/posts/") || pathname.startsWith("/tags/") ? "/posts" : pathname;
    return (
        <nav className={classNames(styles["navigation"])} aria-label={ariaLabel}>
            <ul className={classNames(styles["navigation__list"])}>
                {links.map(({ href, label }) => (
                    <li key={href}>
                        <Link
                            href={href}
                            label={label}
                            isActive={active === href}
                            current={pathname === href}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export const Navigation = React.memo(NavigationComponent);
