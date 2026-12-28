import Image from "next/image";
import type { Post } from "@/modules/posts/types";
import { PostVideoModal } from "./PostVideoModal";
import styles from "./PostDetailMedia.module.scss";

export function PostDetailMedia({ post }: { post: Post }) {
    const { image, videoUrl } = post;

    return (
        <div className={styles["preview"]}>
            <Image
                src={image.src}
                alt={image.alt}
                width={1280}
                height={720}
                preload
                fetchPriority="high"
                sizes="(max-width: 767px) 90vw, (max-width: 1023px) 64rem, (max-width: 1599px) 41vw, 62rem"
            />
            {videoUrl && <PostVideoModal src={videoUrl} />}
        </div>
    );
}
