import { getPost, getPostSlugs } from "./getPost";
import type { Post } from "../model/types";

export async function getPosts(locale: string) {
    const modules = await Promise.all(getPostSlugs(locale).map((slug) => getPost(locale, slug)));

    return modules
        .filter((module) => module !== undefined)
        .map(({ post }): Post => post)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function tagsOf(posts: Post[]) {
    return [...new Set(posts.flatMap((p) => p.tags))];
}
export function relatedPosts(posts: Post[], post: Post) {
    return posts
        .filter((p) => p.id !== post.id)
        .map((p) => ({ p, score: p.tags.filter((tag) => post.tags.includes(tag)).length }))
        .filter((item) => item.score)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map((item) => item.p);
}
