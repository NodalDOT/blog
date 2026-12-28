import type { ComponentPropsWithRef, ReactNode } from "react";
import { Link as LocaleLink } from "@/i18n/navigation";
import { classNames } from "@/lib/classNames";
import styles from "./Button.module.scss";

type CommonProps = {
    children: ReactNode;
    variant?: "primary" | "secondary";
};

type ButtonLabel =
    | { iconOnly: true; "aria-label": string; leftIcon?: never; rightIcon?: never }
    | { iconOnly?: false; leftIcon?: ReactNode; rightIcon?: ReactNode };

export type ButtonProps = CommonProps &
    ButtonLabel &
    (
        | ComponentPropsWithRef<"button">
        | ({ disabled?: never } & Omit<ComponentPropsWithRef<typeof LocaleLink>, "as">)
    );

export default function Button({
    children,
    leftIcon,
    rightIcon,
    variant = "primary",
    iconOnly,
    className,
    ...props
}: ButtonProps) {
    const classes = classNames(
        styles["button"],
        variant === "secondary" && styles["button--secondary"],
        iconOnly && styles["button--icon-only"],
        className
    );

    const content = iconOnly ? (
        <span className={styles["button__icon"]}>{children}</span>
    ) : (
        <>
            {leftIcon && <span className={styles["button__icon"]}>{leftIcon}</span>}
            {children && <span className={styles["button__text"]}>{children}</span>}
            {rightIcon && <span className={styles["button__icon"]}>{rightIcon}</span>}
        </>
    );

    if ("href" in props) {
        if (typeof props.href === "string" && props.href.startsWith("#")) {
            return (
                <a {...props} href={props.href} className={classes}>
                    {content}
                </a>
            );
        }

        return (
            <LocaleLink className={classes} {...props}>
                {content}
            </LocaleLink>
        );
    }

    return (
        <button className={classes} {...props}>
            {content}
        </button>
    );
}
