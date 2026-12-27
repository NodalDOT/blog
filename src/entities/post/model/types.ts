import type { PostMetadata } from "../api/validate";
export type { PostMetadata };
export type Post = PostMetadata & { id: string; minutes: number };
