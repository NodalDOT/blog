const posts = "/posts";

export const ROUTES = {
    home: "/",
    about: "/about",
    posts,
    tag: (tag: string) => "/tags/" + tag,
    post: (slug: string) => `${posts}/${slug}`,
} as const;
