import { getLocale, getTranslations } from "next-intl/server";
import { PostCard } from "@/modules/posts/PostCard/PostCard";
import { getPosts } from "@/modules/posts/server/getPosts";
import PostsSwiper from "./PostsSwiper";
import styles from "./Posts.module.scss";

export async function Posts() {
    const locale = await getLocale();
    const [t, posts] = await Promise.all([getTranslations("HomePage.Posts"), getPosts(locale)]);

    return (
        <section id="main-posts" className={`${styles["main-posts"]} section`}>
            <h2 className={styles["main-posts__title"]}>{t("title")}</h2>

            {posts.length > 0 && (
                <PostsSwiper
                    a11y={{
                        prevSlideMessage: t("previousSlide"),
                        nextSlideMessage: t("nextSlide"),
                        containerMessage: t("carouselLabel"),
                        slideLabelMessage: t("slideLabel", {
                            index: "{{index}}",
                            slidesLength: "{{slidesLength}}",
                        }),
                        paginationBulletMessage: t("paginationLabel", { index: "{{index}}" }),
                    }}
                >
                    {posts.map((post) => (
                        <PostCard key={post.slug} post={post} />
                    ))}
                </PostsSwiper>
            )}
        </section>
    );
}
