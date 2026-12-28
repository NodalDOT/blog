const posts = "/posts";

export const ROUTES = {
    home: "/",
    about: "/about",
    posts,
    post: (slug: string) => `${posts}/${slug}`,
} as const;
