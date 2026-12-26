import AboutHero from "@/sections/about/AboutHero";
import AboutPath from "@/sections/about/AboutPath";
import AboutSkill from "@/sections/about/AboutSkill";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { createPageMetadata } from "@/app/[locale]/metadata";
import type { Locale } from "@/shared/i18n/types";

interface AboutPageProps {
    params: Promise<{ locale: Locale }>;
}

function AboutPage() {
    return (
        <>
            <AboutHero />
            <AboutPath />
            <AboutSkill />
        </>
    );
}

export default AboutPage;

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "Metadata.About" });
    return createPageMetadata({
        title: t("title"),
        description: t("description"),
        path: `/${locale}/about`,
        locale,
    });
}
