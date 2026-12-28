import type { Post } from "./types";

export const labels = {
    react: "React",
    javascript: "JavaScript",
    typescript: "TypeScript",
    nextjs: "Next.js",
    vite: "Vite",
    tailwind: "Tailwind CSS",
    gsap: "GSAP",
    ast: "AST",
    promise: "Promise",
};
export type Tag = keyof typeof labels;
export const tagKeys = Object.keys(labels) as Tag[];

export function tagsOf(posts: Post[]) {
    return tagKeys.filter((tag) => posts.some((post) => post.tags.includes(tag)));
}

export function relatedPosts(posts: Post[], current: Post) {
    return posts
        .filter((post) => post.id !== current.id)
        .map((post) => ({
            post,
            score: current.tags.filter((tag) => post.tags.includes(tag)).length,
        }))
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .map((item) => item.post);
}
