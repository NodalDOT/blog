import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { MDXContent } from "mdx/types";
import { LOCALES } from "@/i18n/types";
import type { Post, PostMetadata } from "../types";

interface PostModule {
    default: MDXContent;
    metadata: PostMetadata;
}

export function getPostSlugs(locale: string): string[] {
    if (!LOCALES.some((supported) => supported === locale)) return [];

    const dir = path.join(process.cwd(), "content/posts", locale);
    if (!fs.existsSync(dir)) return [];

    return fs
        .readdirSync(dir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
        .map((entry) => entry.name.slice(0, -4));
}

// Only load slugs returned by getPostSlugs for this locale.
export const loadPost = cache(async (locale: string, slug: string) => {
    const { default: Content, metadata }: PostModule = await import(
        `../../../../content/posts/${locale}/${slug}.mdx`
    );

    const post: Post = { ...metadata, id: slug };
    return { Content, post };
});
