import styles from "./MainHero.module.scss";
import Button from "@/components/Button";
import { classNames } from "@/shared/lib/classNames";
import { getTranslations } from "next-intl/server";
import ScrollButton from "@/components/ScrollButton";
import { Icon } from "@/components/Icon";
import Eye from "./Eye";
export const MainHero = async ({ locale }: { locale?: string }) => {
    const namespace = "HomePage.MainHero";
    const t = locale
        ? await getTranslations({ locale, namespace })
        : await getTranslations(namespace);

    return (
        <section className={classNames(styles["main-hero"], "section")}>
            <div className={styles["main-hero__content"]}>
                <div className={styles["main-hero__headline"]}>
                    <p className={styles["main-hero__greeting"]}>{t("greeting")}</p>
                    <h1 className={styles["main-hero__title"]}>{t("profession")}</h1>
                </div>
                <p>{t("description")}</p>
                <ScrollButton target="#main-posts">
                    <Button
                        rightIcon={<Icon name="arrow-down" />}
                        className={styles["main-hero__button"]}
                    >
                        {t("button")}
                    </Button>
                </ScrollButton>
            </div>
            <div className={styles["main-hero__eye"]} aria-hidden="true">
                <Eye />
            </div>
        </section>
    );
};
