"use client";

import { useState } from "react";

import type { ViewMode } from "./types";
import type { Post } from "@/modules/posts/types";
import styles from "./PostsFeed.module.scss";
import { classNames } from "@/lib/classNames";
import { PostsSearch } from "./PostsSearch";
import { usePostsFilter } from "./usePostsFilter";
import { useTranslations } from "next-intl";

import { useAnimatedPosts } from "./useAnimatedPosts";

import { PostsGrid } from "./PostsGrid";
import { ViewModeSwitch } from "./ViewModeSwitch";

interface PostsFeedProps {
    posts: Post[];
}

export function PostsFeed({ posts }: PostsFeedProps) {
    const t = useTranslations("PostsFeed");
    const { query, setQuery, visiblePosts } = usePostsFilter({
        posts,
    });
    const displayedPosts = useAnimatedPosts(visiblePosts);
    const [viewMode, setViewMode] = useState<ViewMode>("image");

    return (
        <section className={classNames(styles["posts-feed"], "section")}>
            <div className={styles["posts-feed__intro"]}>
                <h1 className={styles["posts-feed__title"]}>{t("title")}</h1>
                <p className={styles["posts-feed__description"]}>{t("description")}</p>
            </div>

            <div className={styles["posts-feed__toolbar"]}>
                <PostsSearch value={query} onChange={setQuery} />

                <div className={styles["posts-feed__results-bar"]}>
                    <p className={styles["posts-feed__count"]} role="status" aria-atomic="true">
                        {t("results", { count: displayedPosts.length })}
                    </p>
                    <ViewModeSwitch value={viewMode} onChange={setViewMode} />
                </div>
            </div>

            <div className={styles["posts-feed__results"]}>
                {displayedPosts.length > 0 ? (
                    <PostsGrid posts={displayedPosts} viewMode={viewMode} />
                ) : (
                    <p className={styles["posts-feed__empty"]}>{t("empty")}</p>
                )}
            </div>
        </section>
    );
}
