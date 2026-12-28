import { cache } from "react";
import { readPostMetadata, getPostIds } from "./postFiles";
import { LOCALES, type Locale } from "../../../i18n/types";
import { ROUTES } from "../../../config/routes";

export const getPosts = cache(async (locale: string) => {
    const ids = await getPostIds(locale);
    const posts = await Promise.all(ids.map((id) => readPostMetadata(locale, id)));
    const seen = new Set<string>();
    for (const { slug } of posts) {
        if (seen.has(slug)) throw new Error(`Duplicate post slug: ${locale}/${slug}`);
        seen.add(slug);
    }
    return posts.sort((a, b) => b.date.localeCompare(a.date));
});

export type PostPaths = Record<string, Partial<Record<Locale, string>>>;
export const getPostPaths = cache(async (locale: Locale): Promise<PostPaths> => {
    const byId = new Map<string, Partial<Record<Locale, string>>>();
    for (const lang of LOCALES) {
        for (const { id, slug } of await getPosts(lang)) {
            const paths = byId.get(id) ?? {};
            paths[lang] = ROUTES.post(slug);
            byId.set(id, paths);
        }
    }
    const result: PostPaths = {};
    for (const paths of byId.values()) {
        const path = paths[locale];
        if (path) result[path] = paths;
    }
    return result;
});
