import Link from "next/link";
import type { Post } from "@/entities/post";
import type { Locale } from "@/shared/i18n/types";
import { classNames } from "@/shared/lib/classNames";
import styles from "./TagPosts.module.scss";

interface TagPostsProps {
    locale: Locale;
    title: string;
    posts: Post[];
}

export function TagPosts({ locale, title, posts }: TagPostsProps) {
    return (
        <section className={classNames("section", styles["tag-posts"])}>
            <h1>{title}</h1>
            {posts.map((post) => (
                <article className={styles["tag-posts__item"]} key={post.id}>
                    <h2>
                        <Link href={`/${locale}/posts/${post.id}`}>{post.title}</Link>
                    </h2>
                    <p className={styles["tag-posts__description"]}>{post.subtitle}</p>
                </article>
            ))}
        </section>
    );
}
