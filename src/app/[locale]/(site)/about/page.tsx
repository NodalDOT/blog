import { ROUTES } from "@/config/routes";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { createPageMetadata } from "@/app/[locale]/metadata";
import type { Locale } from "@/i18n/types";
import { AboutStructuredData } from "./_components/AboutStructuredData";
import { Hero } from "./_sections/Hero/Hero";
import { Path } from "./_sections/Path/Path";
import { Skills } from "./_sections/Skills/Skills";

type AboutPageProps = {
    params: Promise<{ locale: Locale }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
    const { locale } = await params;

    return (
        <>
            <AboutStructuredData locale={locale} />
            <Hero />
            <Path />
            <Skills />
        </>
    );
}

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.About" });
    return createPageMetadata({
        title: t("title"),
        description: t("description"),
        path: `/${locale}${ROUTES.about}`,
        locale,
    });
}
