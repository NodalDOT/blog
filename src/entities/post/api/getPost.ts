import { getPosts } from "./getPosts";

export function findPost(locale: string, slug: string) {
    return getPosts(locale).find((post) => post.slug === slug);
}

export async function getPost(locale: string, slug: string) {
    const post = findPost(locale, slug);
    if (!post) return undefined;
    const { default: Content } = await import(`@content/posts/${locale}/${post.id}.mdx`);
    return { Content, post };
}
