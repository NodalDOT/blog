export interface Post {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    image: { src: string; alt: string; thumbnailSrc?: string };
    videoUrl: string;

    date: string;
    updated?: string;
}
