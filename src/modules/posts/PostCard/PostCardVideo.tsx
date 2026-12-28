"use client";

import styles from "./PostCard.module.scss";

export function PostCardVideo({ src }: { src: string }) {
    return (
        <video
            src={src}
            width={1200}
            height={675}
            autoPlay
            muted
            loop
            playsInline
            onPlaying={(event) => {
                event.currentTarget.dataset["playing"] = "true";
            }}
            className={styles["post-card__video"]}
            aria-hidden="true"
            tabIndex={-1}
        />
    );
}
