"use client";

import { memo, type FC } from "react";
import { PostCard } from "@/modules/posts/PostCard/PostCard";
import type { ViewMode } from "./types";
import type { Post } from "@/modules/posts/types";
import { classNames } from "@/lib/classNames";
import styles from "./PostsFeed.module.scss";

interface PostsGridProps {
    posts: Post[];
    viewMode: ViewMode;
}

const PostsGridComponent: FC<PostsGridProps> = ({ posts, viewMode }) => {
    return (
        <div
            className={classNames(styles["posts-feed__grid"], styles[`mode-${viewMode}`])}
            data-view-mode={viewMode}
        >
            {posts.map((post) => (
                <PostCard key={post.slug} post={post} showVideo={viewMode === "video"} />
            ))}
        </div>
    );
};

export const PostsGrid = memo(PostsGridComponent);
