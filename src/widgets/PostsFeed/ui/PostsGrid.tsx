"use client";

import { memo, type FC } from "react";
import { PostCard } from "@/components/PostCard";
import type { ViewMode } from "../model/types";
import type { Post } from "@/entities/post";
import { classNames } from "@/shared/lib/classNames";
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
                <PostCard key={post.id} post={post} showVideo={viewMode === "video"} />
            ))}
        </div>
    );
};

export const PostsGrid = memo(PostsGridComponent);
