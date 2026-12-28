import { SEO } from "@/config/seo";
import { SITE } from "@/config/site";
import { Montserrat } from "next/font/google";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { ThemeInitScript } from "../providers/theme/ThemeInitScript";
import { ThemeProvider } from "../providers/theme";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/styles/index.scss";

export const viewport = { themeColor: "#ffffff" };
export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
    title: "NodalDOT",
    description: SEO.en.siteName,
    metadataBase: new URL(SITE.url),
};

const montserrat = Montserrat({
    subsets: ["latin", "cyrillic"],
    variable: "--font-montserrat",
    display: "swap",
});

export default async function LocaleLayout({
    children,
    params,
}: {
    children: ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const translations = await getMessages();
    const messages = {
        Nav: translations["Nav"],
        Theme: translations["Theme"],
        Social: translations["Social"],
        Modal: translations["Modal"],
        PostCard: translations["PostCard"],
        PostDetail: translations["PostDetail"],
        NotFound: translations["NotFound"],
        PostsFeed: translations["PostsFeed"],
        MobileMenu: translations["MobileMenu"],
        LanguageSwitcher: translations["LanguageSwitcher"],
        Search: translations["Search"],
        AboutPage: { Workspace: translations["AboutPage"].Workspace },
    };

    return (
        <html lang={locale} suppressHydrationWarning data-scroll-behavior="smooth">
            <head>
                <meta name="color-scheme" content="light dark" />
                <ThemeInitScript />
            </head>
            <body id="top" className={`${montserrat.variable} ${montserrat.className}`}>
                <NextIntlClientProvider messages={messages} locale={locale}>
                    <ThemeProvider>{children}</ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
