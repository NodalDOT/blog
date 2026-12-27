"use client";

import React, { ViewTransition, useEffect, useRef, type FC } from "react";
import Image from "next/image";
import styles from "./PostCard.module.scss";
import { Link } from "@/shared/i18n/navigation";

export type ViewMode = "compact" | "image" | "video";

export interface PostCardProps {
    slug: string;
    title: string;
    subtitle: string;
    image: { src: string; alt: string; thumbnailSrc?: string | undefined };
    videoUrl?: string;
    viewMode?: ViewMode;
}

const PostCard: FC<PostCardProps> = ({
    slug,
    title,
    subtitle,
    image,
    videoUrl,
    viewMode = "image",
}) => {
    const imageSrc = image.thumbnailSrc?.trim() || image.src;
    const hasImage = imageSrc.trim().length > 0;
    const showVideo = viewMode === "video" && Boolean(videoUrl?.trim());

    const video = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        const node = video.current;
        if (!showVideo || !node) return;
        const motion = matchMedia("(prefers-reduced-motion: reduce)");
        let visible = false;
        function sync() {
            if (!node) return;
            if (visible && !motion.matches) void node.play().catch(() => {});
            else node.pause();
        }
        const observer = new IntersectionObserver(([entry]) => {
            visible = !!entry?.isIntersecting;
            sync();
        });
        observer.observe(node);
        motion.addEventListener("change", sync);
        return () => {
            observer.disconnect();
            motion.removeEventListener("change", sync);
            node.pause();
        };
    }, [showVideo, videoUrl]);
    return (
        <article className={styles["post-card"]}>
            <Link href={`/posts/${slug}`} className={styles["post-card__link"]}>
                <h3 className={styles["post-card__title"]}>
                    <span className={styles["post-card__title-text"]}>{title}</span>
                </h3>
            </Link>

            {subtitle && <p className={styles["post-card__subtitle"]}>{subtitle}</p>}

            <ViewTransition
                name={`cover-${slug}`}
                default="none"
                share={viewMode === "compact" ? "none" : "cover"}
            >
                <div className={styles["post-card__media"]}>
                    {hasImage && (
                        <Image
                            src={imageSrc}
                            alt={image.alt}
                            width={960}
                            height={600}
                            sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 30vw"
                            className={styles["post-card__image"]}
                        />
                    )}

                    {showVideo && (
                        <video
                            src={videoUrl}
                            width={1200}
                            height={675}
                            ref={video}
                            preload="none"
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
                    )}
                </div>
            </ViewTransition>
        </article>
    );
};

export const MemoizedPostCard = React.memo(PostCard);
export { PostCard };
export default MemoizedPostCard;
