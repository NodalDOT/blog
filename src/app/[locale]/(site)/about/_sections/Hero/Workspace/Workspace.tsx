"use client";

import { useId, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { useTranslations } from "next-intl";

import { classNames } from "@/lib/classNames";
import { initGsap } from "@/lib/gsap/init";
import styles from "./Workspace.module.scss";

initGsap();

export function Workspace({ source, highlighted }: { source: string; highlighted: string }) {
    const t = useTranslations("AboutPage.Workspace");
    const eyeClipId = useId();
    const [lightOn, setLightOn] = useState(false);

    const wrapperRef = useRef<HTMLDivElement>(null);
    const codeRef = useRef<HTMLElement>(null);
    const pupilRef = useRef<SVGGElement>(null);
    const lidRef = useRef<SVGRectElement>(null);

    const rafRef = useRef<number | null>(null);
    const blinkTweenRef = useRef<gsap.core.Tween | null>(null);
    const blinkDelayRef = useRef<gsap.core.Tween | null>(null);
    const pupilTweenRef = useRef<gsap.core.Tween | null>(null);

    const typeWriter = () => {
        if (!codeRef.current) return;

        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
        const code = codeRef.current;
        code.innerHTML = highlighted;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Keep Prism's token spans and reveal only their text.
        const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
        const tokens: { node: Node; text: string }[] = [];
        while (walker.nextNode()) {
            const node = walker.currentNode;
            tokens.push({ node, text: node.textContent ?? "" });
            node.textContent = "";
        }
        let index = 0;
        let length = 0;
        const addChar = () => {
            const token = tokens[index];
            if (!token) return;
            token.node.textContent = token.text.slice(0, ++length);
            if (length >= token.text.length) {
                index++;
                length = 0;
            }
            rafRef.current = index < tokens.length ? requestAnimationFrame(addChar) : null;
        };
        addChar();
    };

    const handleScreenClick = () => {
        typeWriter();
        blinkDelayRef.current?.kill();
        blinkTweenRef.current?.duration(0.3).restart();
    };

    useGSAP(
        () => {
            const media = gsap.matchMedia();

            media.add("(prefers-reduced-motion: reduce)", () => {
                typeWriter();
                gsap.set(lidRef.current, { attr: { y: 0, height: 100 } });
                gsap.set(pupilRef.current, { x: 0, y: 0 });
            });

            media.add("(prefers-reduced-motion: no-preference)", () => {
                typeWriter();

                if (!lidRef.current || !pupilRef.current) return;

                blinkTweenRef.current = gsap.fromTo(
                    lidRef.current,
                    { attr: { y: 0, height: 100 } },
                    {
                        attr: { y: 100, height: 0 },
                        duration: 0.8,
                        ease: "power2.inOut",
                        yoyo: true,
                        repeat: 1,
                        onComplete: () => {
                            blinkDelayRef.current = gsap.delayedCall(
                                gsap.utils.random(2, 4),
                                () => {
                                    blinkTweenRef.current?.duration(0.8).restart();
                                }
                            );
                        },
                    }
                );
                const movePupil = () => {
                    pupilTweenRef.current = gsap.to(pupilRef.current, {
                        x: gsap.utils.random(-10, 10),
                        y: gsap.utils.random(-10, 10),
                        duration: gsap.utils.random(1, 2),
                        ease: "power1.inOut",
                        onComplete: movePupil,
                    });
                };

                movePupil();

                return () => {
                    if (rafRef.current !== null) {
                        cancelAnimationFrame(rafRef.current);
                    }

                    blinkTweenRef.current?.kill();
                    blinkDelayRef.current?.kill();
                    blinkTweenRef.current = null;
                    pupilTweenRef.current?.kill();
                    gsap.killTweensOf(lidRef.current);
                    gsap.killTweensOf(pupilRef.current);
                };
            });

            return () => media.revert();
        },
        { scope: wrapperRef }
    );

    return (
        <div
            ref={wrapperRef}
            className={classNames(styles["workspace"], lightOn && styles["workspace--light-on"])}
        >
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
                            onClick={handleScreenClick}
                        />
                        <div className={styles["workspace__code-container"]} aria-hidden="true">
                            <pre className={styles["workspace__code-sizer"]} aria-hidden="true">
                                {source}
                            </pre>

                            <pre className={styles["workspace__code-typed"]}>
                                {/* Highlighted by typeWriter; avoid Prism's automatic DOM mutations. */}
                                <code ref={codeRef} />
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
