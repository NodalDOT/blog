import { ROUTES } from "@/config/routes";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { notFound } from "next/navigation";
import { getPost } from "@/modules/posts/server/getPost";
import { PostStructuredData } from "./_components/PostStructuredData";
import { PostDetail } from "./_components/PostDetail/PostDetail";
import { createPageMetadata } from "@/app/[locale]/metadata";
import { getTranslations } from "next-intl/server";

import { getPostSlugs } from "@/modules/posts/server/postFiles";
import { routing } from "@/i18n/routing";
export async function generateStaticParams({ params }: { params: { locale: string } }) {
    return (await getPostSlugs(params.locale)).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { locale, slug } = await params;

    const article = await getPost(locale, slug);
    if (!article) return notFound();

    const availableLocales = (
        await Promise.all(
            routing.locales.map(async (lang) =>
                (await getPostSlugs(lang)).includes(slug) ? [lang] : []
            )
        )
    ).flat();
    const { title, subtitle, image } = article.post;

    return createPageMetadata({
        title,
        description: subtitle || title,
        openGraphTitle: title,
        openGraphDescription: subtitle || title,
        openGraphImage: image.src,
        openGraphType: "article",
        availableLocales,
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
            <PostStructuredData locale={locale} slug={slug} post={post} />
            <PostDetail
                key={`${locale}/${slug}`}
                post={post}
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
