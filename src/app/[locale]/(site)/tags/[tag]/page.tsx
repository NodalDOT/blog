import TagPosts from "@/sections/post/TagPosts";
import { getPosts, tagsOf } from "@/entities/post/api/getPosts";
import { createPageMetadata } from "@/app/[locale]/metadata";
import { LOCALES, type Locale } from "@/shared/i18n/types";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

type Params = { locale: Locale; tag: string };

export async function generateStaticParams() {
    const localizedTags = await Promise.all(
        LOCALES.map(async (locale) =>
            tagsOf(await getPosts(locale)).map((tag) => ({ locale, tag }))
        )
    );
    return localizedTags.flat();
}

async function getTopic({ locale, tag }: Params) {
    const posts = (await getPosts(locale)).filter((p) => p.tags.includes(tag));
    if (!posts.length) notFound();
    const t = await getTranslations({ locale, namespace: "TagPosts" });
    return { posts, title: t("title", { tag }) };
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
    const { locale, tag } = await params;
    const { title, posts } = await getTopic({ locale, tag });
    return createPageMetadata({
        locale,
        title,
        description: title + " — " + posts.map((p) => p.title).join(", "),
        path: `/${locale}/tags/${tag}`,
    });
}

export default async function TagPage({ params }: { params: Promise<Params> }) {
    const values = await params;
    const { locale } = values;
    const { title, posts } = await getTopic(values);
    return <TagPosts locale={locale} title={title} posts={posts} />;
}
