import { ROUTES } from "@/config/routes";
import { getPosts } from "@/modules/posts/server/getPosts";
import { PostsFeed } from "./_components/PostsFeed/PostsFeed";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { getTranslations } from "next-intl/server";
import { createPageMetadata } from "@/app/[locale]/metadata";

interface PostsPageProps {
    params: Promise<{ locale: Locale }>;
}

export default async function PostsPage({ params }: PostsPageProps) {
    const { locale } = await params;
    const posts = await getPosts(locale);
    return <PostsFeed posts={posts} />;
}

export async function generateMetadata({ params }: PostsPageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.Posts" });
    return createPageMetadata({
        title: t("title"),
        description: t("description"),
        path: `/${locale}${ROUTES.posts}`,
        locale,
    });
}
