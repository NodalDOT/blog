import { getTranslations } from "next-intl/server";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import type { Locale } from "@/i18n/types";
import { resolveAbsoluteAssetUrl } from "@/lib/resolveAbsoluteAssetUrl";
import type { Post } from "@/modules/posts/types";

export async function PostStructuredData({
    locale,
    slug,
    post,
}: {
    locale: Locale;
    slug: string;
    post: Post;
}) {
    const tNav = await getTranslations({ locale, namespace: "Nav" });
    const postUrl = `${SITE.url}/${locale}${ROUTES.post(slug)}`;
    const imageUrl = resolveAbsoluteAssetUrl(SITE.url, post.image.src);
    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BlogPosting",
                headline: post.title,
                description: post.subtitle || post.title,
                image: [imageUrl],
                url: postUrl,
                mainEntityOfPage: postUrl,
                inLanguage: locale,
                datePublished: new Date(post.date).toISOString(),
                dateModified: new Date(post.updated ?? post.date).toISOString(),
                author: {
                    "@type": "Person",
                    name: "NodalDOT",
                    url: `${SITE.url}/${locale}`,
                },
                publisher: {
                    "@type": "Person",
                    name: "NodalDOT",
                    url: `${SITE.url}/${locale}`,
                },
            },
            {
                "@type": "BreadcrumbList",
                itemListElement: [
                    {
                        "@type": "ListItem",
                        position: 1,
                        name: tNav("home"),
                        item: `${SITE.url}/${locale}`,
                    },
                    {
                        "@type": "ListItem",
                        position: 2,
                        name: tNav("posts"),
                        item: `${SITE.url}/${locale}${ROUTES.posts}`,
                    },
                    {
                        "@type": "ListItem",
                        position: 3,
                        name: post.title,
                        item: postUrl,
                    },
                ],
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
