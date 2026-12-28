"use client";

import { useEffect, useRef } from "react";
import styles from "./PostCard.module.scss";

export function PostCardVideo({ src, active }: { src: string; active: boolean }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video || !active) return;

        void video.play().catch(() => {});
        return () => video.pause();
    }, [active, src]);

    return (
        <video
            src={src}
            width={1200}
            height={675}
            ref={ref}
            preload="none"
            muted
            loop
            playsInline
            onPlaying={(event) => {
                event.currentTarget.dataset["playing"] = "true";
            }}
            onPause={(event) => {
                delete event.currentTarget.dataset["playing"];
            }}
            className={styles["post-card__video"]}
            aria-hidden="true"
            tabIndex={-1}
        />
    );
}
