import styles from "./Footer.module.scss";
import Button from "@/components/Button";
import Link from "@/components/Link";
import { Icon } from "@/components/Icon";
import { EMAIL } from "@/config/contacts";
import { getTranslations } from "next-intl/server";

export async function Footer() {
    const t = await getTranslations("Footer");

    return (
        <footer className={styles["footer"]}>
            <span className={styles["footer__meta"]}>
                © {new Date().getFullYear()} {t("author")}
            </span>
            <span className={styles["footer__meta"]}>
                <Link href={`mailto:${EMAIL}`} label={EMAIL} />
            </span>

            <div className={styles["footer__scroll"]}>
                <Button
                    href="#top"
                    iconOnly
                    variant="secondary"
                    aria-label={t("scrollToTop")}
                    className={styles["footer__scroll-button"]}
                >
                    <Icon name="arrow-up" />
                </Button>
            </div>
        </footer>
    );
}
