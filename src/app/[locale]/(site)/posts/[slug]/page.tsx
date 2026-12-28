import { relatedPosts } from "@/modules/posts/tags";
import { ROUTES } from "@/config/routes";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { notFound } from "next/navigation";
import { getPost } from "@/modules/posts/server/getPost";
import { PostStructuredData } from "./_components/PostStructuredData";
import { PostDetail } from "./_components/PostDetail/PostDetail";
import { createPageMetadata } from "@/app/[locale]/metadata";
import { getTranslations } from "next-intl/server";

import { getPosts, getPostPaths } from "@/modules/posts/server/getPosts";

export async function generateStaticParams({ params }: { params: { locale: string } }) {
    return (await getPosts(params.locale)).map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { locale, slug } = await params;

    const article = await getPost(locale, slug);
    if (!article) return notFound();

    const alternatePaths = (await getPostPaths(locale))[ROUTES.post(slug)] ?? {};
    const { title, subtitle, image } = article.post;

    return createPageMetadata({
        title,
        description: subtitle || title,
        openGraphTitle: title,
        openGraphDescription: subtitle || title,
        openGraphImage: image.src,
        openGraphType: "article",
        alternatePaths,
        path: `/${locale}${ROUTES.post(slug)}`,
        locale,
    });
}

interface PostPageProps {
    params: Promise<{ locale: Locale; slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
    const { locale, slug } = await params;
    const t = await getTranslations({ locale, namespace: "PostDetail" });

    const article = await getPost(locale, slug);
    if (!article) return notFound();

    const { Content, post } = article;

    return (
        <>
            <PostStructuredData locale={locale} post={post} />
            <PostDetail
                key={`${locale}/${slug}`}
                post={post}
                related={relatedPosts(await getPosts(locale), post)}
                relatedLabel={(await getTranslations({ locale, namespace: "PostsFeed" }))(
                    "related"
                )}
                content={<Content />}
                backLabel={t("backToPosts")}
                tocLabel={t("tocTitle")}
                publishedLabel={t("published")}
                publishedDate={new Intl.DateTimeFormat(locale, {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    timeZone: "UTC",
                }).format(new Date(post.date))}
            />
        </>
    );
}
