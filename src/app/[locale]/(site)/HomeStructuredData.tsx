import { SEO } from "@/config/seo";
import { SITE } from "@/config/site";
import { resolveAbsoluteAssetUrl } from "@/lib/resolveAbsoluteAssetUrl";
import type { Locale } from "@/i18n/types";

export function HomeStructuredData({ locale }: { locale: Locale }) {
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
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
