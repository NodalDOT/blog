"use client";

import { Link } from "@/shared/i18n/navigation";
import { Icon } from "@/components/Icon";
import styles from "./PostDetail.module.scss";

interface PostBackLinkProps {
    label: string;
}

export const PostBackLink = ({ label }: PostBackLinkProps) => {
    return (
        <Link href="/posts" className={styles["post-detail__back-link"]}>
            <Icon name="arrow-left" className={styles["post-detail__back-icon"]} />
            {label}
        </Link>
    );
};
