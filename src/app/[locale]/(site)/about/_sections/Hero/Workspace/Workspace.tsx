"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { assertDefined } from "@/lib/assert";
import type { animateWorkspace } from "./animations";
import { classNames } from "@/lib/classNames";
import styles from "./Workspace.module.scss";

export function Workspace({ source, highlighted }: { source: string; highlighted: string }) {
    const t = useTranslations("AboutPage.Workspace");
    const eyeClipId = useId();
    const [lightOn, setLightOn] = useState(false);

    const sceneRef = useRef<ReturnType<typeof animateWorkspace> | null>(null);
    const codeRef = useRef<HTMLElement>(null);
    const pupilRef = useRef<SVGGElement>(null);
    const lidRef = useRef<SVGRectElement>(null);

    useEffect(() => {
        const code = assertDefined(codeRef.current, "Workspace code element is required");
        const lid = assertDefined(lidRef.current, "Workspace eyelid is required");
        const pupil = assertDefined(pupilRef.current, "Workspace pupil is required");

        const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
        let disposed = false;
        function stop() {
            if (sceneRef.current) {
                sceneRef.current.dispose();
                sceneRef.current = null;
            }
        }

        const update = async () => {
            if (!motion.matches) {
                stop();
                return;
            }

            const animations = await import("./animations").catch(() => null);
            if (animations && motion.matches && !disposed && sceneRef.current === null) {
                sceneRef.current = animations.animateWorkspace(code, lid, pupil);
            }
        };

        void update();
        motion.addEventListener("change", update);
        return () => {
            disposed = true;
            motion.removeEventListener("change", update);
            stop();
        };
    }, [highlighted]);

    return (
        <div className={classNames(styles["workspace"], lightOn && styles["workspace--light-on"])}>
            <div className={styles["workspace__monitor-group"]}>
                <div
                    className={styles["workspace__light-beam"]}
                    style={{ opacity: lightOn ? 1 : 0 }}
                />

                <button
                    type="button"
                    className={styles["workspace__screen-bar"]}
                    aria-label={t("toggleLight")}
                    aria-pressed={lightOn}
                    onClick={() => setLightOn((v) => !v)}
                />

                <div className={styles["workspace__monitor-frame"]}>
                    <div className={styles["workspace__screen"]}>
                        <button
                            type="button"
                            className={styles["workspace__screen-action"]}
                            aria-label={t("replayCode")}
                            onClick={() => {
                                if (sceneRef.current) sceneRef.current.replay();
                            }}
                        />
                        <div className={styles["workspace__code-container"]} aria-hidden="true">
                            <pre className={styles["workspace__code-sizer"]} aria-hidden="true">
                                {source}
                            </pre>

                            <pre className={styles["workspace__code-typed"]}>
                                <code
                                    ref={codeRef}
                                    dangerouslySetInnerHTML={{ __html: highlighted }}
                                />
                            </pre>
                        </div>

                        <div className={styles["workspace__eye-widget"]} aria-hidden="true">
                            <svg viewBox="0 0 100 100">
                                <defs>
                                    <clipPath id={eyeClipId}>
                                        <rect ref={lidRef} x={-5} y={0} width={110} height={100} />
                                    </clipPath>
                                </defs>

                                <g clipPath={`url(#${eyeClipId})`}>
                                    <circle
                                        cx="50"
                                        cy="50"
                                        r="45"
                                        className={styles["workspace__eye-ball"]}
                                    />

                                    <g ref={pupilRef}>
                                        <circle
                                            cx="50"
                                            cy="50"
                                            r="22"
                                            className={styles["workspace__pupil"]}
                                        />
                                    </g>
                                </g>
                            </svg>
                        </div>
                    </div>
                </div>

                <div className={styles["workspace__stand-neck"]} />
                <div className={styles["workspace__stand-base"]} />
            </div>

            <div className={styles["workspace__mug-container"]}>
                <div className={styles["workspace__mug"]}>
                    <div className={styles["workspace__mug-handle"]} />
                </div>
            </div>

            <div className={styles["workspace__desk"]} />
        </div>
    );
}
