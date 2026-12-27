import { NextIntlClientProvider, hasLocale, type Locale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/shared/i18n/routing";

import type { Viewport } from "next";
import { ThemeProvider } from "../providers/theme";
import { ResponsiveProvider } from "../providers/responsive";

import { Montserrat } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/shared/styles/index.scss";
import { BASE_SEO } from "./seo";

export const metadata: Metadata = {
    title: "NodalDOT",
    description: BASE_SEO.en.siteName,
    metadataBase: new URL(BASE_SEO.en.url),
};

const montserrat = Montserrat({
    subsets: ["latin", "cyrillic"],
    variable: "--font-montserrat",
    display: "swap",
});
const themeInitScript = `(() => {
    let stored;
    try {
        stored = localStorage.getItem("theme");
    } catch {}
    const systemTheme = typeof window.matchMedia === "function"
        && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    const theme = stored === "light" || stored === "dark" ? stored : systemTheme;
    document.documentElement.setAttribute("data-theme", theme);
})();`;

export const viewport: Viewport = {
    themeColor: "#ffffff",
};

type LocaleParams = { locale: Locale };
type LocaleLayoutProps = {
    children: ReactNode;
    params: Promise<LocaleParams>;
};

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) notFound();

    return (
        <html lang={locale} suppressHydrationWarning data-scroll-behavior="smooth">
            <head>
                <meta name="color-scheme" content="light dark" />
                <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />
            </head>
            <body className={`${montserrat.variable} ${montserrat.className}`}>
                <NextIntlClientProvider locale={locale}>
                    <ThemeProvider>
                        <ResponsiveProvider>{children}</ResponsiveProvider>
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}
