import type { Tag } from "./tags";
export interface Post {
    id: string;
    tags: Tag[];
    slug: string;
    title: string;
    subtitle: string;
    image: { src: string; alt: string; thumbnailSrc?: string };
    videoUrl: string;

    date: string;
    updated?: string;
}
