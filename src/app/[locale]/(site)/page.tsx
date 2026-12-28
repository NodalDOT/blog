import { SEO } from "@/config/seo";
import { SITE } from "@/config/site";
import { resolveAbsoluteAssetUrl } from "@/lib/resolveAbsoluteAssetUrl";
import { createPageMetadata } from "@/app/[locale]/metadata";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { getPosts } from "@/entities/post/api/getPosts";
import type { FC } from "react";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import MainHero from "@/sections/main/MainHero";
import MainPosts from "@/sections/main/MainPosts";

interface MainPageProps {
    params: Promise<{ locale: Locale }>;
}

const MainPage: FC<MainPageProps> = async ({ params }) => {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    const posts = await getPosts(locale);
    const profileUrl = `${SITE.url}/${locale}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                name: "NodalDOT",
                url: profileUrl,
                image: resolveAbsoluteAssetUrl(SITE.url, SITE.defaultImage),
                sameAs: ["https://github.com/NodalDOT"],
                jobTitle: "Frontend Developer",
            },
            {
                "@type": "WebSite",
                name: SEO[locale].siteName,
                url: profileUrl,
                inLanguage: locale,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <MainHero />
            <MainPosts posts={posts} />
        </>
    );
};

export default MainPage;

export async function generateMetadata({
    params,
}: {
    params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    const t = await getTranslations("Metadata");
    return createPageMetadata({
        title: t("title"),
        description: t("description"),
        path: `/${locale}`,
        locale,
    });
}
