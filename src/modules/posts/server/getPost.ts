import { cache } from "react";
import { getPostSlugs, loadPost } from "./postFiles";

export const getPost = cache(async (locale: string, slug: string) => {
    if (!(await getPostSlugs(locale)).includes(slug)) return undefined;

    return loadPost(locale, slug);
});
