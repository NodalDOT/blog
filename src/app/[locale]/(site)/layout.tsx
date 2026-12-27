import type { ReactNode } from "react";
import { PageTransition } from "./PageTransition";
import { getTranslations } from "next-intl/server";
import Header from "@/widgets/Header";
import Footer from "@/widgets/Footer";

export default async function SiteLayout({
    children,
    params,
}: {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    const t = await getTranslations({ locale, namespace: "SkipLink" });

    return (
        <>
            <a href="#main-content" className="skip-link">
                {t("label")}
            </a>
            <div className="container">
                <Header />
                <PageTransition>
                    <main id="main-content" tabIndex={-1}>
                        {children}
                    </main>
                </PageTransition>
                <Footer locale={locale} />
            </div>
        </>
    );
}
