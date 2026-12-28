import { SITE } from "@/config/site";

export function GET() {
    const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`;

    return new Response(robots, {
        headers: {
            "Content-Type": "text/plain; charset=UTF-8",
        },
    });
}
