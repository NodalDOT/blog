import { Link as LocaleLink } from "@/shared/i18n/navigation";
import { classNames } from "@/shared/lib/classNames";
import styles from "./Link.module.scss";

interface LinkProps {
    href: string;
    label: string;
    isActive?: boolean;
}

export default function Link({ href, label, isActive }: LinkProps) {
    return (
        <LocaleLink
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={classNames(styles["link"], isActive && styles["active"])}
        >
            {label}
        </LocaleLink>
    );
}
