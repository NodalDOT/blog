import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    experimental: { globalNotFound: true },
    async redirects() {
        const legacyPosts = {
            "1": { en: "building-my-blog", ru: "pervyy-blog" },
            "2": { en: "tailwind-todo", ru: "todo-na-tailwind" },
            "3": { en: "code-trace", ru: "code-trace" },
            "4": { en: "promise-internals", ru: "kak-ustroen-promise" },
        };
        return Object.entries(legacyPosts).flatMap(([id, translations]) =>
            Object.entries(translations).map(([locale, slug]) => ({
                source: `/${locale}/posts/${id}`,
                destination: `/${locale}/posts/${slug}`,
                permanent: false,
            }))
        );
    },
    async headers() {
        return [
            {
                source: "/posts/:directory(images|videos)/:file",
                headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
            },
        ];
    },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const withMDX = createMDX({
    options: {
        remarkPlugins: ["remark-frontmatter", "remark-gfm"],
    },
});

export default withNextIntl(withMDX(nextConfig));
