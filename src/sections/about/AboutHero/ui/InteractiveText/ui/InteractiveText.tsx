import { ROUTES } from "@/config/routes";
import React, { type FC } from "react";
import styles from "./InteractiveText.module.scss";
import Button from "@/components/Button";
import { useTranslations } from "next-intl";

const FillWord = ({ children }: { children: React.ReactNode }) => (
    <span className={styles["interactive-text__fill-word"]}>{children}</span>
);

export const InteractiveText: FC = () => {
    const t = useTranslations("AboutPage.interactiveText");

    return (
        <div className={styles["interactive-text"]}>
            <h1>{t("title")}</h1>

            <p className={styles["interactive-text__paragraph"]}>
                {t.rich("paragraph1", {
                    dev: (chunks) => <FillWord>{chunks}</FillWord>,
                    perf: (chunks) => <FillWord>{chunks}</FillWord>,
                    access: (chunks) => <FillWord>{chunks}</FillWord>,
                })}
            </p>

            <p className={styles["interactive-text__paragraph"]}>
                {t.rich("paragraph2", {
                    types: (chunks) => <FillWord>{chunks}</FillWord>,
                    architecture: (chunks) => <FillWord>{chunks}</FillWord>,
                    pixel: (chunks) => <FillWord>{chunks}</FillWord>,
                })}
            </p>

            <div className={styles["interactive-text__actions"]}>
                <Button href={ROUTES.posts}>{t("button")}</Button>
            </div>
        </div>
    );
};

export default InteractiveText;
