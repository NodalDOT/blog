import { Link } from "@/i18n/navigation";
import { ROUTES } from "@/config/routes";
import { labels, type Tag } from "./tags";
import styles from "./TagLinks.module.scss";
import { useTranslations } from "next-intl";

export function TagLinks({
    tags,
    active,
    archive = false,
}: {
    tags: Tag[];
    active?: Tag | undefined;
    archive?: boolean;
}) {
    const t = useTranslations("PostsFeed");
    if (!tags.length) return null;
    return (
        <nav aria-label={t("tags")} className={styles["tags"]}>
            {archive && (
                <Link href={ROUTES.posts} aria-current={!active ? "page" : undefined}>
                    {t("all")}
                </Link>
            )}
            {tags.map((tag) => (
                <Link
                    key={tag}
                    href={ROUTES.tag(tag)}
                    aria-current={active === tag ? "page" : undefined}
                >
                    <span aria-hidden="true">#</span>
                    {labels[tag]}
                </Link>
            ))}
        </nav>
    );
}
