import { Icon } from "@/components/Icon";
import { ROUTES } from "@/config/routes";
import type { Post } from "@/modules/posts/types";
import { PostCardVideo } from "./PostCardVideo";
import Image from "next/image";
import styles from "./PostCard.module.scss";
import { Link } from "@/i18n/navigation";

export interface PostCardProps {
    post: Post;
    showVideo?: boolean;
}

export function PostCard({ post, showVideo }: PostCardProps) {
    const { slug, title, subtitle, image, videoUrl } = post;
    const imageSrc = image.thumbnailSrc?.trim() || image.src;

    return (
        <article data-slug={slug} className={styles["post-card"]}>
            <Link href={ROUTES.post(slug)} className={styles["post-card__link"]}>
                <h3 className={styles["post-card__title"]}>{title}</h3>
                <Icon name="arrow-up-right" className={styles["post-card__arrow"]} />
            </Link>

            {subtitle && <p className={styles["post-card__subtitle"]}>{subtitle}</p>}

            <div className={styles["post-card__media"]}>
                {imageSrc.trim() && (
                    <Image
                        src={imageSrc}
                        alt={image.alt}
                        width={1200}
                        height={675}
                        sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 30vw"
                        className={styles["post-card__image"]}
                    />
                )}

                {showVideo !== undefined && videoUrl?.trim() && (
                    <PostCardVideo src={videoUrl} active={showVideo} />
                )}
            </div>
        </article>
    );
}
