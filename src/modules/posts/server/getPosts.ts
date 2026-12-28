import { readPostMetadata, getPostSlugs } from "./postFiles";
export async function getPosts(locale: string) {
    const slugs = await getPostSlugs(locale);
    const posts = await Promise.all(slugs.map((slug) => readPostMetadata(locale, slug)));
    return posts.sort((a, b) => b.date.localeCompare(a.date));
}
