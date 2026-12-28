import Image from "next/image";
import { useTranslations } from "next-intl";
import { SKILLS } from "./skills";
import { SkillsAnimation } from "./SkillsAnimation";
import styles from "./Skills.module.scss";
export function Skills() {
    const t = useTranslations("AboutPage.Skills");
    return (
        <SkillsAnimation title={t("title")} hint={t("hint")}>
            {SKILLS.map((skill) => (
                <li key={skill.name}>
                    <a
                        href={skill.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles["about-skill__item"]}
                        data-skill={skill.name}
                    >
                        <span className={styles["about-skill__icon"]}>
                            <Image src={skill.icon} alt="" width={32} height={32} />
                        </span>
                        <span className={styles["about-skill__name"]}>{skill.name}</span>
                    </a>
                </li>
            ))}
        </SkillsAnimation>
    );
}
