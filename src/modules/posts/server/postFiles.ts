import { readdir, readFile } from "node:fs/promises";
import JSON5 from "json5";
import { z } from "zod";
import path from "node:path";
import { cache } from "react";
import type { MDXContent } from "mdx/types";
import { LOCALES } from "../../../i18n/types";
import type { Post, PostMetadata } from "../types";

interface PostModule {
    default: MDXContent;
    metadata: PostMetadata;
}

export async function getPostSlugs(locale: string): Promise<string[]> {
    if (!LOCALES.some((supported) => supported === locale)) return [];

    const dir = path.join(process.cwd(), "content/posts", locale);
    const entries = await readdir(dir, { withFileTypes: true }).catch(
        (error: NodeJS.ErrnoException) => {
            if (error.code === "ENOENT") return [];
            throw error;
        }
    );
    return entries
        .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
        .map((entry) => entry.name.slice(0, -4));
}

const postMetadataSchema = z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.iso.date(),
    updated: z.iso.date().optional(),
    videoUrl: z.string(),
    image: z.object({ src: z.string(), alt: z.string(), thumbnailSrc: z.string().optional() }),
});

export async function readPostMetadata(locale: string, slug: string): Promise<Post> {
    const filename = path.join(process.cwd(), "content/posts", locale, slug + ".mdx");
    const source = await readFile(filename, "utf8");
    const literal = /^\s*export\s+const\s+metadata\s*=\s*(\{[\s\S]*?\})[ \t]*;[ \t]*$/m.exec(
        source
    )?.[1];
    if (!literal) throw new Error("Missing metadata in " + filename);
    const {
        updated,
        image: { thumbnailSrc, ...image },
        ...metadata
    } = postMetadataSchema.parse(JSON5.parse(literal));
    return {
        ...metadata,
        image: { ...image, ...(thumbnailSrc ? { thumbnailSrc } : {}) },
        id: slug,
        ...(updated ? { updated } : {}),
    };
}

// Only load slugs returned by getPostSlugs for this locale.
export const loadPost = cache(async (locale: string, slug: string) => {
    const { default: Content, metadata }: PostModule = await import(
        `../../../../content/posts/${locale}/${slug}.mdx`
    );

    const post: Post = { ...metadata, id: slug };
    return { Content, post };
});
