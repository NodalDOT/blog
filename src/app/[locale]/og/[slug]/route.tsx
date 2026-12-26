import { getPost, getPostSlugs } from "@/entities/post/api/getPost";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOCALES } from "@/shared/i18n/types";
export const dynamic = "force-static";
export function generateStaticParams() {
    return LOCALES.flatMap((locale) => getPostSlugs(locale).map((slug) => ({ locale, slug })));
}
export async function GET(
    _request: Request,
    { params }: { params: Promise<{ locale: string; slug: string }> }
) {
    const { locale, slug } = await params;
    const article = await getPost(locale, slug);
    if (!article) return new Response(null, { status: 404 });
    const { post } = article;
    const fonts = await Promise.all(
        ["latin", "cyrillic"].map(async (subset) => ({
            name: subset,
            data: await readFile(
                join(
                    process.cwd(),
                    "node_modules/@fontsource/montserrat/files",
                    `montserrat-${subset}-700-normal.woff`
                )
            ),
        }))
    );
    const title = post.title;
    return new ImageResponse(
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                width: "100%",
                height: "100%",
                background: "#151515",
                color: "#fafafa",
                padding: 72,
                fontFamily: "latin, cyrillic",
            }}
        >
            <div style={{ display: "flex", fontSize: 38 }}>NodalDOT • {locale.toUpperCase()}</div>
            <div
                style={{ display: "flex", fontSize: title.length > 75 ? 52 : 64, lineHeight: 1.13 }}
            >
                {title}
            </div>
            <div style={{ display: "flex", color: "#c0c0c0", fontSize: 30 }}>{post.subtitle}</div>
        </div>,
        { width: 1200, height: 630, fonts }
    );
}
