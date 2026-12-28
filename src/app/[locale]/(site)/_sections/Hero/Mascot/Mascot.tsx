"use client";

import { usePupilMotion } from "./usePupilMotion";
import styles from "./Mascot.module.scss";

const eyelashTypes = ["type-1", "type-2", "type-3"];

export default function Mascot() {
    const containerRef = usePupilMotion();

    return (
        <div className={styles["eye"]} ref={containerRef}>
            <div className={styles["eye__wrapper"]}>
                <div className={styles["eye__lashes"]}>
                    {eyelashTypes.map((type) => (
                        <div
                            key={type}
                            className={`${styles["eye__eyelash"]} ${styles[`eye__eyelash--${type}`]}`}
                        />
                    ))}
                </div>

                <div className={styles["eye__sclera"]}>
                    <div className={styles["eye__pupil"]} />
                </div>
            </div>
        </div>
    );
}
