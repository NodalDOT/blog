import { createPageMetadata } from "@/app/[locale]/metadata";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/types";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { HomeStructuredData } from "./_components/HomeStructuredData";
import { Hero } from "./_sections/Hero/Hero";
import { Posts } from "./_sections/Posts/Posts";

type HomePageProps = {
    params: Promise<{ locale: Locale }>;
};

export default async function HomePage({ params }: HomePageProps) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    return (
        <>
            <HomeStructuredData locale={locale} />
            <Hero />
            <Posts />
        </>
    );
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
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
