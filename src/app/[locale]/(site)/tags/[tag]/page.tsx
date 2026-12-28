import { ROUTES } from "@/config/routes";
import { getPosts } from "@/modules/posts/server/getPosts";
import { PostsFeed } from "../../posts/_components/PostsFeed/PostsFeed";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { getTranslations } from "next-intl/server";
import { createPageMetadata } from "@/app/[locale]/metadata";

import { notFound } from "next/navigation";
import { labels, tagsOf } from "@/modules/posts/tags";

type Props = { params: Promise<{ locale: Locale; tag: string }> };
export async function generateStaticParams({ params }: { params: { locale: string } }) {
    return tagsOf(await getPosts(params.locale)).map((tag) => ({ tag }));
}
async function getArchive({ params }: Props) {
    const { locale, tag: slug } = await params;
    const posts = await getPosts(locale);
    const tag = tagsOf(posts).find((key) => key === slug);
    if (!tag) notFound();
    return { locale, posts, tag };
}
export default async function TagPage(props: Props) {
    const { posts, tag } = await getArchive(props);
    return (
        <PostsFeed
            tags={tagsOf(posts)}
            posts={posts.filter((post) => post.tags.includes(tag))}
            tag={tag}
            key={tag}
        />
    );
}
export async function generateMetadata(props: Props): Promise<Metadata> {
    const { locale, tag } = await getArchive(props);
    const t = await getTranslations({ locale, namespace: "PostsFeed" });
    return createPageMetadata({
        locale,
        path: `/${locale}${ROUTES.tag(tag)}`,
        title: labels[tag],
        description: t("tagDescription", { tag: labels[tag] }),
    });
}
