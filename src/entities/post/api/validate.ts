import { statSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const text = z.string().trim().min(1);
const asset = text.refine(
    (value) =>
        value.startsWith("/") &&
        !value.includes("..") &&
        statSync(join(process.cwd(), "public", value), { throwIfNoEntry: false })?.isFile()
);
const slug = z.string().regex(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
const schema = z
    .strictObject({
        slug,
        title: text,
        subtitle: text,
        date: z.iso.date(),
        updated: z.iso.date().optional(),
        draft: z.boolean().default(false),
        featured: z.boolean().default(false),
        image: z.strictObject({ src: asset, alt: text, thumbnailSrc: asset.optional() }),
        videoUrl: asset,
        seo: z
            .strictObject({
                title: text.optional(),
                description: text.optional(),
                image: asset.optional(),
            })
            .optional(),
    })
    .refine((post) => !post.updated || post.updated >= post.date, { path: ["updated"] });

export type PostMetadata = z.infer<typeof schema>;
export function validatePost(data: unknown, file: string) {
    const result = schema.safeParse(data);
    if (!result.success)
        throw new Error(
            `${file}: invalid ${result.error.issues.map((issue) => issue.path.join(".") + " (" + issue.message + ")").join(", ")}`
        );
    return result.data;
}
