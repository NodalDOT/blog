import { cache } from "react";
import { loadPost } from "./postFiles";

import { getPosts } from "./getPosts";

export const getPost = cache(async (locale: string, slug: string) => {
    const post = (await getPosts(locale)).find((post) => post.slug === slug);
    return post ? loadPost(locale, post) : undefined;
});
