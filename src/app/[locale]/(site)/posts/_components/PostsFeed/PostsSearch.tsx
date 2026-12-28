import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import styles from "./PostsFeed.module.scss";

interface PostsSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export function PostsSearch({ value, onChange }: PostsSearchProps) {
    const t = useTranslations("Search");
    return (
        <label className={styles["posts-feed__search"]}>
            <span className={styles["posts-feed__label"]}>{t("label")}</span>
            <span className={styles["posts-feed__icon"]}>
                <Icon name="search" />
            </span>
            <input
                type="search"
                name="search"
                placeholder={t("placeholder")}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                autoComplete="off"
            />
        </label>
    );
}
