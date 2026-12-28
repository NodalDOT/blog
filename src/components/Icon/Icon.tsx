import type { CSSProperties } from "react";
import styles from "./Icon.module.scss";
import { classNames } from "@/shared/lib/classNames";
import { ICON_PATHS } from "./paths";

export type IconName = keyof typeof ICON_PATHS;

export interface IconProps {
    name: IconName;
    size?: number;
    color?: string | undefined;
    className?: string | undefined;
    ariaLabel?: string | undefined;
    style?: CSSProperties | undefined;
}

export default function Icon({ name, size = 24, color, className, ariaLabel, style }: IconProps) {
    const accessibleProps = ariaLabel
        ? { role: "img" as const, "aria-label": ariaLabel }
        : { "aria-hidden": true };

    const mergedStyle: CSSProperties | undefined = color ? { color, ...style } : style;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={classNames(styles["icon"], className)}
            style={mergedStyle}
            {...accessibleProps}
        >
            {ICON_PATHS[name]}
        </svg>
    );
}
