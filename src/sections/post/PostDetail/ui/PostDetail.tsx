import Link from "next/link";
import type { Post } from "@/entities/post";

import styles from "./PostDetail.module.scss";
import contentStyles from "./PostContent.module.scss";
import { classNames } from "@/shared/lib/classNames";
import { Icon } from "@/shared/ui/Icon";
import { getTranslations } from "next-intl/server";
import { PostDetailMedia } from "./PostDetailMedia";
import { PostToc } from "./PostToc";

interface PostDetailProps {
    locale: string;
    post: Post;
    children: React.ReactNode;
}

export async function PostDetail({ locale, post, children }: PostDetailProps) {
    const t = await getTranslations({ locale, namespace: "PostDetail" });
    const publishedDate = new Intl.DateTimeFormat(locale, {
        dateStyle: "long",
        timeZone: "UTC",
    }).format(new Date(post.date));
    return (
        <article className={classNames(styles["post-detail"], "section")}>
            <header className={styles["post-detail__hero"]}>
                <div className={styles["post-detail__hero-meta"]}>
                    <Link href={`/${locale}/posts`} className={styles["post-detail__back-link"]}>
                        <Icon name="arrow-left" className={styles["post-detail__back-icon"]} />
                        {t("backToPosts")}
                    </Link>

                    <p className={styles["post-detail__published"]}>
                        <time dateTime={post.date}>{publishedDate}</time>
                        <time
                            className={styles["post-detail__duration"]}
                            dateTime={`PT${post.minutes}M`}
                            aria-label={t("readingLabel", { minutes: post.minutes })}
                        >
                            <Icon name="clock" size={16} />
                            {t("readingTime", { minutes: post.minutes })}
                        </time>
                    </p>
                </div>

                <div className={styles["post-detail__hero-content"]}>
                    <h1 className={styles["post-detail__title"]}>{post.title}</h1>

                    {post.subtitle && (
                        <p className={styles["post-detail__subtitle"]}>{post.subtitle}</p>
                    )}
                </div>
                <PostDetailMedia post={post} />
            </header>

            <div className={styles["post-detail__content-layout"]}>
                <PostToc label={t("tocTitle")} />

                <div className={contentStyles["post-content"]} data-post-content>
                    {children}
                </div>
            </div>
        </article>
    );
}
