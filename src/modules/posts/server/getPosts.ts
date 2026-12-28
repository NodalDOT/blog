import { loadPost, getPostSlugs } from "./postFiles";
import type { Post } from "../types";

export async function getPosts(locale: string) {
    const modules = await Promise.all(getPostSlugs(locale).map((slug) => loadPost(locale, slug)));

    return modules
        .map(({ post }): Post => post)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
