import type { Metadata } from "next";
import type { Locale } from "@/shared/i18n/types";
import { notFound } from "next/navigation";
import { getPosts } from "@/entities/post/api/getPosts";
import { getPost, findPost } from "@/entities/post/api/getPost";
import PostDetail from "@/sections/post/PostDetail";
import { createPageMetadata } from "@/app/[locale]/metadata";

export function generateStaticParams({ params }: { params: { locale: string } }) {
    return getPosts(params.locale).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
    const { locale, slug } = await params;

    const post = findPost(locale, slug);
    if (!post) notFound();
    return createPageMetadata({
        title: post.seo?.title ?? post.title,
        description: post.seo?.description ?? post.subtitle,
        openGraphImage: post.seo?.image ?? post.image.src,
        openGraphType: "article",
        path: `/${locale}/posts/${slug}`,
        locale,
    });
}

export interface PostPageProps {
    params: Promise<{ locale: Locale; slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
    const { locale, slug } = await params;

    const article = await getPost(locale, slug);
    if (!article) return notFound();

    const { Content, post } = article;

    return (
        <PostDetail locale={locale} post={post}>
            <Content />
        </PostDetail>
    );
}
