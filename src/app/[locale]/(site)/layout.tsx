import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { PageTransition } from "./PageTransition";
import { getPostPaths } from "@/modules/posts/server/getPosts";
import { getTranslations } from "next-intl/server";
import { Header } from "./_components/Header/Header";
import { Footer } from "./_components/Footer/Footer";

export default async function SiteLayout({
    children,
    params,
}: {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations("SkipLink");

    return (
        <>
            <a href="#main-content" className="skip-link">
                {t("label")}
            </a>
            <div className="container">
                <Header postPaths={await getPostPaths(locale)} />
                <PageTransition>
                    <main id="main-content" tabIndex={-1}>
                        {children}
                    </main>
                </PageTransition>
                <Footer />
            </div>
        </>
    );
}
