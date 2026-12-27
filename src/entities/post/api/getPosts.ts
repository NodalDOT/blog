import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { LOCALES } from "../../../shared/i18n/types";
import { validatePost } from "./validate";
import type { Post } from "../model/types";

export const getPosts = cache((locale: string): Post[] => {
    if (!LOCALES.some((lang) => lang === locale)) return [];
    const dir = join(process.cwd(), "content/posts", locale);
    const posts: Post[] = [];
    const seen = new Set<string>();
    for (const name of readdirSync(dir)) {
        if (!name.endsWith(".mdx")) continue;
        const file = join(dir, name);
        const source = readFileSync(file, "utf8");
        const header = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
        if (!header?.[1]) throw new Error(`${file}: missing YAML front matter`);
        const raw: unknown = parse(header[1]);
        if (raw && typeof raw === "object" && "draft" in raw && raw.draft === true) continue;
        const data = validatePost(raw, file);
        if (seen.has(data.slug)) throw new Error(`${file}: duplicate slug ${data.slug}`);
        seen.add(data.slug);
        const words = source
            .slice(header[0].length)
            .replace(/\]\([^)]+\)/g, "]")
            .match(/[\p{L}\p{N}_]+/gu);
        posts.push({
            ...data,
            id: name.slice(0, -4),
            minutes: Math.max(1, Math.ceil((words?.length ?? 0) / 200)),
        });
    }
    return posts.sort((a, b) => b.date.localeCompare(a.date));
});
