"use client";

import { useEffect, useRef } from "react";
import style from "./Eye.module.scss";

const eyelashTypes = ["type-1", "type-2", "type-3"];

export default function Eye() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        let cancelled = false;
        let cleanup: (() => void) | undefined;

        void import("./animateEye")
            .then(({ animateEye }) => {
                if (!cancelled) cleanup = animateEye(container);
            })
            .catch((error: unknown) => {
                if (!cancelled) console.error("Failed to initialize eye animation", error);
            });

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, []);

    return (
        <div className={style["eye"]} ref={containerRef}>
            <div className={style["eye__wrapper"]}>
                <div className={style["eye__lashes"]}>
                    {eyelashTypes.map((type) => (
                        <div
                            key={type}
                            className={`${style["eye__eyelash"]} ${style[`eye__eyelash--${type}`]}`}
                        />
                    ))}
                </div>

                <div className={style["eye__sclera"]}>
                    <div className={style["eye__pupil"]} />
                </div>
            </div>
        </div>
    );
}
