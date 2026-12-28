import { SITE } from "@/config/site";
import type { Locale } from "@/i18n/types";
import { SKILLS } from "../_sections/Skills/skills";

export function AboutStructuredData({ locale }: { locale: Locale }) {
    const profileUrl = `${SITE.url}/${locale}`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        inLanguage: locale,
        mainEntity: {
            "@type": "Person",
            name: "NodalDOT",
            url: profileUrl,
            jobTitle: "Frontend Developer",
            sameAs: ["https://github.com/NodalDOT"],
            knowsAbout: SKILLS.map((skill) => skill.name),
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
