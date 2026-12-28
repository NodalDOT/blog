import { tagKeys } from "../tags";
import { readdir, readFile } from "node:fs/promises";
import { parse } from "yaml";
import { z } from "zod";
import path from "node:path";
import type { MDXContent } from "mdx/types";
import { LOCALES } from "../../../i18n/types";
import type { Post } from "../types";

interface PostModule {
    default: MDXContent;
}

export async function getPostIds(locale: string): Promise<string[]> {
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
    slug: z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/),
    tags: z.array(z.enum(tagKeys)).default([]),
    title: z.string(),
    subtitle: z.string(),
    date: z.iso.date(),
    updated: z.iso.date().optional(),
    videoUrl: z.string(),
    image: z.object({ src: z.string(), alt: z.string(), thumbnailSrc: z.string().optional() }),
});

export async function readPostMetadata(locale: string, id: string): Promise<Post> {
    const filename = path.join(process.cwd(), "content/posts", locale, id + ".mdx");
    const source = await readFile(filename, "utf8");
    const frontmatter = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(
        source
    )?.[1];
    if (!frontmatter) throw new Error("Missing YAML frontmatter in " + filename);

    let data;
    try {
        data = postMetadataSchema.parse(parse(frontmatter));
    } catch (cause) {
        throw new Error("Invalid YAML frontmatter in " + filename, { cause });
    }

    const {
        updated,
        image: { thumbnailSrc, ...image },
        ...metadata
    } = data;
    return {
        ...metadata,
        image: { ...image, ...(thumbnailSrc ? { thumbnailSrc } : {}) },
        id,
        ...(updated ? { updated } : {}),
    };
}

export async function loadPost(locale: string, post: Post) {
    const { default: Content }: PostModule = await import(
        `../../../../content/posts/${locale}/${post.id}.mdx`
    );
    return { Content, post };
}
