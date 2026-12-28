"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import Modal from "@/components/Modal";
import { useModal } from "@/hooks/useModal";
import styles from "./PostDetailMedia.module.scss";

export const PostVideoModal = ({ src }: { src: string }) => {
    const { open, openModal, closeModal } = useModal();
    const t = useTranslations("PostDetail");
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video || !open) return;

        video.currentTime = 0;
        void video.play().catch(() => undefined);
        return () => video.pause();
    }, [src, open]);

    return (
        <>
            <button
                type="button"
                aria-label={t("playVideo")}
                className={styles["play"]}
                onClick={openModal}
            >
                <span>
                    <Icon name="play" />
                </span>
            </button>
            <Modal
                open={open}
                onClose={closeModal}
                title={t("videoDialogTitle")}
                contentClassName={styles["dialog"]}
            >
                <video
                    ref={videoRef}
                    className={styles["video"]}
                    src={src}
                    preload="none"
                    controls
                    playsInline
                />
            </Modal>
        </>
    );
};
