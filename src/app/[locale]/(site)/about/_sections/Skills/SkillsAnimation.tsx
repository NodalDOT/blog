"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import gsap from "gsap";

import { useGSAP } from "@/lib/gsap/react";
import { classNames } from "@/lib/classNames";
import { createPupilMotion, type PupilMotion } from "@/lib/pupilMotion";

import styles from "./Skills.module.scss";

const FULL_LOOK_DISTANCE = 320;
const SQUINT_RATIO = 0.88;

export function SkillsAnimation({
    title,
    hint,
    children,
}: {
    title: string;
    hint: string;
    children: ReactNode;
}) {
    const sectionRef = useRef<HTMLElement>(null);
    const scleraRef = useRef<HTMLDivElement>(null);
    const pupilRef = useRef<HTMLDivElement>(null);
    const motionRef = useRef<PupilMotion | null>(null);
    const activeSkillRef = useRef<string | null>(null);
    const [activeSkill, setActiveSkill] = useState<string | null>(null);

    useGSAP(
        () => {
            const media = gsap.matchMedia();

            media.add("(prefers-reduced-motion: no-preference)", () => {
                const section = sectionRef.current;
                const sclera = scleraRef.current;
                const pupil = pupilRef.current;
                if (!section || !sclera || !pupil) return;

                const motion = createPupilMotion({
                    pupil,
                    sclera,
                    squintRatio: SQUINT_RATIO,
                    isSquinting: () => activeSkillRef.current !== null,
                });
                motionRef.current = motion;
                let frame = 0;

                const handleMove = (event: PointerEvent) => {
                    if (event.pointerType !== "mouse" || frame) return;
                    frame = requestAnimationFrame(() => {
                        frame = 0;
                        motion.lookAtScreenPoint(event.clientX, event.clientY, FULL_LOOK_DISTANCE);
                    });
                };
                const handleLeave = () => {
                    cancelAnimationFrame(frame);
                    frame = 0;
                    motion.lookAt(0, 0, { stiffness: 14 });
                };

                section.addEventListener("pointermove", handleMove, { passive: true });
                section.addEventListener("pointerleave", handleLeave);

                return () => {
                    cancelAnimationFrame(frame);
                    section.removeEventListener("pointermove", handleMove);
                    section.removeEventListener("pointerleave", handleLeave);
                    motion.destroy();
                    motionRef.current = null;
                };
            });

            return () => media.revert();
        },
        { scope: sectionRef }
    );

    useEffect(() => {
        activeSkillRef.current = activeSkill;
        motionRef.current?.refit();
    }, [activeSkill]);

    const selected = useRef<HTMLElement | null>(null);
    const clearSkill = () => {
        selected.current?.removeAttribute("data-active");
        selected.current = null;
        setActiveSkill(null);
    };
    const handleSkillEnter = (target: EventTarget) => {
        const element =
            target instanceof Element ? target.closest<HTMLElement>("[data-skill]") : null;
        const name = element?.dataset["skill"];
        if (!element || !name || selected.current === element) return;
        selected.current?.removeAttribute("data-active");
        selected.current = element;
        element.dataset["active"] = "true";

        setActiveSkill(name);
        const rect = element.getBoundingClientRect();
        motionRef.current?.lookAtScreenPoint(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2,
            FULL_LOOK_DISTANCE
        );
    };

    return (
        <section ref={sectionRef} className={classNames(styles["about-skill"], "section")}>
            <h2>{title}</h2>

            <div className={styles["about-skill__stage"]}>
                <div
                    className={classNames(
                        styles["about-skill__eye"],
                        activeSkill && styles["about-skill__eye--focused"]
                    )}
                    aria-hidden="true"
                >
                    <div className={styles["about-skill__face"]}>
                        <div className={styles["about-skill__lashes"]}>
                            <span />
                            <span />
                            <span />
                        </div>

                        <div ref={scleraRef} className={styles["about-skill__sclera"]}>
                            <div ref={pupilRef} className={styles["about-skill__pupil"]} />
                        </div>
                    </div>

                    <p className={styles["about-skill__caption"]}>
                        <span
                            key={activeSkill ?? ""}
                            className={styles["about-skill__caption-text"]}
                        >
                            {activeSkill ?? hint}
                        </span>
                    </p>
                </div>

                <ul
                    className={styles["about-skill__grid"]}
                    onFocus={(event) => handleSkillEnter(event.target)}
                    onBlur={clearSkill}
                    onPointerOver={(event) => handleSkillEnter(event.target)}
                    onPointerLeave={(event) => {
                        if (event.pointerType === "mouse") clearSkill();
                    }}
                >
                    {children}
                </ul>
            </div>
        </section>
    );
}
