import styles from "./Footer.module.scss";
import ScrollButton from "@/components/ScrollButton";
import Link from "@/components/Link";
import Button from "@/components/Button";
import { Icon } from "@/components/Icon";
import { EMAIL } from "@/shared/config/urls";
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
                <ScrollButton>
                    <Button
                        leftIcon={<Icon name="arrow-up" />}
                        ariaLabel={t("scrollToTop")}
                        className={styles["footer__scroll-button"]}
                    />
                </ScrollButton>
            </div>
        </footer>
    );
}
