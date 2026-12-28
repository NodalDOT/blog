"use client";

import { Icon } from "@/components/Icon";
import type { FC } from "react";
import styles from "./MobileMenu.module.scss";
import { Link, usePathname } from "@/i18n/navigation";
import Modal from "@/components/Modal";
import { useModal } from "@/hooks/useModal";
import { useTranslations } from "next-intl";

interface MobileMenuProps {
    links: { href: string; label: string }[];
    ariaLabel?: string;
}

export const MobileMenu: FC<MobileMenuProps> = (props) => {
    const { links, ariaLabel } = props;
    const { open, openModal, closeModal } = useModal();
    const pathname = usePathname();
    const t = useTranslations("MobileMenu");

    return (
        <div className={styles["mobile-menu"]}>
            <button
                type="button"
                aria-haspopup="dialog"
                onClick={openModal}
                aria-expanded={open}
                aria-label={t("openMenu")}
                className={styles["mobile-menu__trigger"]}
            >
                <span className={styles["mobile-menu__line"]} />
                <span className={styles["mobile-menu__line"]} />
                <span className={styles["mobile-menu__line"]} />
            </button>

            <Modal
                open={open}
                onClose={closeModal}
                title={t("dialogTitle")}
                contentClassName={styles["mobile-menu__panel"]}
            >
                <nav aria-label={ariaLabel}>
                    <ul className={styles["mobile-menu__list"]}>
                        {links.map(({ href, label }, index) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={styles["mobile-menu__link"]}
                                    aria-current={pathname === href ? "page" : undefined}
                                    onNavigate={closeModal}
                                >
                                    <span
                                        className={styles["mobile-menu__number"]}
                                        aria-hidden="true"
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className={styles["mobile-menu__label"]}>{label}</span>
                                    <Icon
                                        name="arrow-up-right"
                                        className={styles["mobile-menu__arrow"]}
                                    />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </Modal>
        </div>
    );
};
