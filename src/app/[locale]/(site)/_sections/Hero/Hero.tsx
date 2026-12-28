import styles from "./Hero.module.scss";
import { getTranslations } from "next-intl/server";
import Button from "@/components/Button";
import { Icon } from "@/components/Icon";
import Mascot from "./Mascot/Mascot";

export async function Hero() {
    const t = await getTranslations("HomePage.Hero");

    return (
        <section className={`${styles["main-hero"]} section`}>
            <div className={styles["main-hero__content"]}>
                <div className={styles["main-hero__headline"]}>
                    <p className={styles["main-hero__greeting"]}>{t("greeting")}</p>
                    <h1 className={styles["main-hero__title"]}>{t("profession")}</h1>
                </div>
                <p>{t("description")}</p>
                <Button
                    href="#main-posts"
                    rightIcon={<Icon name="arrow-down" />}
                    className={styles["main-hero__button"]}
                >
                    {t("button")}
                </Button>
            </div>
            <div className={styles["main-hero__eye"]} aria-hidden="true">
                <Mascot />
            </div>
        </section>
    );
}
