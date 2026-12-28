import { TagLinks } from "@/modules/posts/TagLinks";
import { PostCard } from "@/modules/posts/PostCard/PostCard";
import type { Post } from "@/modules/posts/types";

import styles from "./PostDetail.module.scss";
import contentStyles from "./PostContent.module.scss";
import { classNames } from "@/lib/classNames";
import { PostBackLink } from "./PostBackLink";
import { PostDetailMedia } from "../PostDetailMedia/PostDetailMedia";
import { PostToc } from "../PostToc/PostToc";

interface PostDetailProps {
    post: Post;
    related: Post[];
    relatedLabel: string;
    content: React.ReactElement;
    backLabel: string;
    tocLabel: string;
    publishedLabel: string;
    publishedDate: string;
}

export const PostDetail: React.FC<PostDetailProps> = ({
    post,
    related,
    relatedLabel,
    content,
    backLabel,
    tocLabel,
    publishedLabel,
    publishedDate,
}) => {
    return (
        <article className={classNames(styles["post-detail"], "section")}>
            <header className={styles["post-detail__hero"]}>
                <div className={styles["post-detail__hero-meta"]}>
                    <PostBackLink label={backLabel} />

                    <p className={styles["post-detail__published"]}>
                        <span>{publishedLabel}</span>
                        <time dateTime={post.date}>{publishedDate}</time>
                    </p>
                </div>

                <div className={styles["post-detail__hero-content"]}>
                    <h1 className={styles["post-detail__title"]}>{post.title}</h1>
                    {post.subtitle && (
                        <p className={styles["post-detail__subtitle"]}>{post.subtitle}</p>
                    )}
                    <TagLinks tags={post.tags} />{" "}
                </div>
                <PostDetailMedia post={post} />
            </header>

            <div className={styles["post-detail__content-layout"]}>
                <PostToc label={tocLabel} />

                <div className={contentStyles["post-content"]} data-post-content>
                    {content}
                </div>
            </div>
            {related.length > 0 && (
                <section className={styles["related"]}>
                    <h2>{relatedLabel}</h2>
                    <div>
                        {related.map((item) => (
                            <PostCard key={item.id} post={item} />
                        ))}
                    </div>
                </section>
            )}
        </article>
    );
};
