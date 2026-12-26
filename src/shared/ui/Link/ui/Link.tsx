"use client";
import React from "react";
import styles from "./Link.module.scss";
import { classNames } from "@/shared/lib/classNames";
import { Link as LocaleLink } from "@/shared/i18n/navigation";
interface LinkProps {
    href: string;
    label: string;
    isActive?: boolean;
    current?: boolean;
}

const Link: React.FC<LinkProps> = (props) => {
    const { href, label, isActive } = props;
    return (
        <LocaleLink
            href={href}
            aria-current={props.current ? "page" : undefined}
            className={classNames(styles["link"], isActive && styles["active"])}
        >
            {label}
        </LocaleLink>
    );
};

export const MemoizedLink = React.memo(Link);
