import { createPageMetadata } from "@/app/[locale]/metadata";
import type { Metadata } from "next";
import type { Locale } from "@/shared/i18n/types";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { getPosts } from "@/entities/post/api/getPosts";
import type { FC } from "react";
import { notFound } from "next/navigation";
import { routing } from "@/shared/i18n/routing";
import MainHero from "@/sections/main/MainHero";
import MainPosts from "@/sections/main/MainPosts";
import { BASE_SEO, resolveAbsoluteAssetUrl } from "@/app/[locale]/seo";

interface MainPageProps {
    params: Promise<{ locale: Locale }>;
}

const MainPage: FC<MainPageProps> = async ({ params }) => {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    const posts = getPosts(locale);
    const profileUrl = `${BASE_SEO[locale].url}/${locale}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "@id": `${BASE_SEO[locale].url}/#person`,
                name: "NodalDOT",
                url: `${profileUrl}/about`,
                image: resolveAbsoluteAssetUrl(BASE_SEO[locale].url, BASE_SEO[locale].defaultImage),
                sameAs: ["https://github.com/NodalDOT"],
                jobTitle: "Frontend Developer",
            },
            {
                "@type": "WebSite",
                "@id": `${BASE_SEO[locale].url}/#website`,
                name: BASE_SEO[locale].siteName,
                url: profileUrl,
                inLanguage: locale,
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
                }}
            />
            <MainHero locale={locale} />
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

    const t = await getTranslations({ locale, namespace: "Metadata" });
    return createPageMetadata({
        title: t("title"),
        description: t("description"),
        path: `/${locale}`,
        locale,
    });
}
