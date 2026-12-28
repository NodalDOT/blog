import { type FC } from "react";
import styles from "./MainPosts.module.scss";
import { classNames } from "@/shared/lib/classNames";
import { PostCard } from "@/components/PostCard";
import { useTranslations } from "next-intl";
import type { Post } from "@/entities/post";
import PostsSwiper from "./PostsSwiper";

interface MainPostsProps {
    posts: Post[];
}

export const MainPosts: FC<MainPostsProps> = (props) => {
    const { posts } = props;
    const t = useTranslations("HomePage.MainPosts");

    return (
        <section id="main-posts" className={classNames(styles["main-posts"], "section")}>
            <h2 className={styles["main-posts__title"]}>{t("title")}</h2>

            <PostsSwiper>
                {posts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
            </PostsSwiper>
        </section>
    );
};

export default MainPosts;
