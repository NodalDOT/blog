"use client";

import { useId, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useModalFocus } from "./useModalFocus";
import { useScrollLock } from "./useScrollLock";
import styles from "./Modal.module.scss";
import { classNames } from "@/shared/lib/classNames";
import { Icon } from "@/components/Icon";
import { useTranslations } from "next-intl";

const subscribe = () => () => {};

export interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: ReactNode;
    title?: string | undefined;
    description?: string | undefined;
    ariaLabel?: string | undefined;
    contentClassName?: string | undefined;
}

export default function Modal({
    open,
    onClose,
    children,
    title,
    description,
    ariaLabel,
    contentClassName,
}: ModalProps) {
    const t = useTranslations("Modal");
    const portalRoot = useSyncExternalStore(
        subscribe,
        () => document.body,
        () => null
    );
    const modalRef = useRef<HTMLDivElement>(null);
    const active = open && portalRoot !== null;

    useScrollLock(active, modalRef);
    const focusBoundary = useModalFocus(active, modalRef);

    const id = useId();
    const titleId = title ? `${id}-title` : undefined;
    const descId = description ? `${id}-description` : undefined;

    if (!portalRoot) return null;

    return createPortal(
        <div
            className={classNames(
                styles["modal__backdrop"],
                open && styles["modal__backdrop--visible"]
            )}
            onClick={onClose}
            aria-hidden={!open}
            inert={!open}
        >
            <div
                ref={modalRef}
                tabIndex={-1}
                onKeyDown={(event) => {
                    if (event.key === "Escape") {
                        event.preventDefault();
                        onClose();
                    }
                }}
                className={classNames(styles["modal__content"], contentClassName)}
                role="dialog"
                aria-modal="true"
                aria-label={title ? undefined : ariaLabel}
                aria-labelledby={titleId}
                aria-describedby={descId}
                onClick={(event) => event.stopPropagation()}
            >
                <span
                    className={styles["modal__focus-guard"]}
                    data-modal-focus-guard
                    tabIndex={open ? 0 : -1}
                    onFocus={() => focusBoundary(true)}
                />
                <div className={styles["modal__header"]}>
                    {title && (
                        <h2 className={styles["modal__title"]} id={titleId}>
                            {title}
                        </h2>
                    )}
                    <button
                        type="button"
                        className={styles["modal__close"]}
                        onClick={onClose}
                        aria-label={t("close")}
                    >
                        <Icon name="x" aria-hidden="true" />
                    </button>
                </div>
                {description && <p id={descId}>{description}</p>}
                {children}
                <span
                    className={styles["modal__focus-guard"]}
                    data-modal-focus-guard
                    tabIndex={open ? 0 : -1}
                    onFocus={() => focusBoundary(false)}
                />
            </div>
        </div>,
        portalRoot
    );
}
