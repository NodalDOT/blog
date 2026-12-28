import { useTranslations } from "next-intl";
import { Icon } from "@/components/Icon";
import { PathAnimation } from "./PathAnimation";
import styles from "./Path.module.scss";

const ICON_MAP = {
    nda_company: <Icon name="layers" size={64} />,
    university: <Icon name="graduation-cap" size={64} />,
    self_study: <Icon name="code-2" size={64} />,
} as const;

type PathItemKey = keyof typeof ICON_MAP;

export function Path() {
    const t = useTranslations("AboutPage.Path");

    const itemKeys: PathItemKey[] = ["nda_company", "university", "self_study"];

    return (
        <PathAnimation>
            {" "}
            <h2 className={styles["about-path__title"]}>{t("title")}</h2>
            <div className={styles["about-path__list-wrapper"]}>
                <div data-path-progress className={styles["about-path__progress"]} />

                <div data-path-ball className={styles["about-path__ball"]} />

                <ol className={styles["about-path__list"]}>
                    {itemKeys.map((key) => {
                        return (
                            <li key={key} data-path-item className={styles["about-path__item"]}>
                                <div className={styles["about-path__card"]}>
                                    <div className={styles["about-path__after"]}>
                                        <h3>{t(`items.${key}.title`)}</h3>

                                        <span className={styles["about-path__date"]}>
                                            {t(`items.${key}.date`)}
                                        </span>

                                        <span className={styles["about-path__place"]}>
                                            {t(`items.${key}.place`)}
                                        </span>

                                        <p className={styles["about-path__description"]}>
                                            {t(`items.${key}.description`)}
                                        </p>
                                    </div>

                                    <div className={styles["about-path__before"]}>
                                        {ICON_MAP[key]}
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </div>
        </PathAnimation>
    );
}
