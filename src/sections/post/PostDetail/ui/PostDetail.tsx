import Link from "next/link";
import type { Post } from "@/entities/post";

import styles from "./PostDetail.module.scss";
import contentStyles from "./PostContent.module.scss";
import { classNames } from "@/shared/lib/classNames";
import { PostBackLink } from "./PostBackLink";
import { PostDetailMedia } from "./PostDetailMedia";
import { PostToc } from "./PostToc";

interface PostDetailProps {
    post: Post;
    locale: string;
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
    locale,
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

                    <div className={styles["post-detail__tags"]}>
                        {post.tags.map((tag) => (
                            <Link key={tag} href={`/${locale}/tags/${tag}`}>
                                #{tag}
                            </Link>
                        ))}
                    </div>

                    {post.subtitle && (
                        <p className={styles["post-detail__subtitle"]}>{post.subtitle}</p>
                    )}
                </div>
                <PostDetailMedia post={post} />
            </header>

            <div className={styles["post-detail__content-layout"]}>
                <PostToc label={tocLabel} />

                <div className={contentStyles["post-content"]} data-post-content>
                    {content}
                    {related.length > 0 && (
                        <aside>
                            <h2>{relatedLabel}</h2>
                            <ul>
                                {related.map(({ id, title }) => (
                                    <li key={id}>
                                        <Link href={`/${locale}/posts/${id}`}>{title}</Link>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    )}
                </div>
            </div>
        </article>
    );
};
