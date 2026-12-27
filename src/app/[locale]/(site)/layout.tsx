import { NavigationProgress } from "@/shared/ui/NavigationProgress";
import type { ReactNode } from "react";
import { PageTransition } from "./PageTransition";
import { getTranslations } from "next-intl/server";
import Header from "@/widgets/Header";
import Footer from "@/widgets/Footer";

export default async function SiteLayout({ children }: { children: ReactNode }) {
    const t = await getTranslations("SkipLink");

    return (
        <>
            <NavigationProgress />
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
                <Footer />
            </div>
        </>
    );
}
