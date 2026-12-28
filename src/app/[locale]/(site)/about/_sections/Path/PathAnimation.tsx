"use client";

import { type ReactNode, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { assertDefined } from "@/lib/assert";
import { classNames } from "@/lib/classNames";
import { debounce } from "@/lib/debounce";
import { initGsap } from "@/lib/gsap/init";
import styles from "./Path.module.scss";

initGsap();

export function PathAnimation({ children }: { children: ReactNode }) {
    const containerRef = useRef<HTMLElement>(null);
    useGSAP(
        () => {
            const media = gsap.matchMedia();

            media.add("(prefers-reduced-motion: no-preference)", () => {
                const root = containerRef.current;
                if (!root) return;
                const items = root.querySelectorAll<HTMLLIElement>("[data-path-item]");
                const ball = root.querySelector<HTMLElement>("[data-path-ball]");
                const progress = root.querySelector<HTMLElement>("[data-path-progress]");

                if (!items.length || !ball || !progress) return;

                const ballOffset = ball.offsetHeight / 2;

                gsap.set(ball, { force3D: true });
                gsap.set(progress, { force3D: true });

                const ballSetY = gsap.quickSetter(ball, "y", "px");
                const progressSetY = gsap.quickSetter(progress, "y", "px");
                const progressSetScaleY = gsap.quickSetter(progress, "scaleY");

                let startY = 0;
                let endY = 0;
                let distance = 0;

                const getItemCenter = (item: HTMLElement) => item.offsetTop + item.offsetHeight / 2;

                const calculatePositions = () => {
                    startY = getItemCenter(assertDefined(items[0], "First path item is required"));
                    endY = getItemCenter(
                        assertDefined(items[items.length - 1], "Last path item is required")
                    );
                    distance = endY - startY;

                    gsap.set(progress, { y: startY, height: distance, scaleY: 0 });
                };

                calculatePositions();

                const debouncedResizeHandler = debounce(() => {
                    calculatePositions();
                    ScrollTrigger.refresh();
                }, 300);
                window.addEventListener("resize", debouncedResizeHandler);

                let lastVisible: boolean | null = null;
                let lastActiveIndex = -1;

                const trigger = ScrollTrigger.create({
                    trigger: assertDefined(items[0], "First path item is required"),
                    start: "top center",
                    endTrigger: assertDefined(
                        items[items.length - 1],
                        "Last path item is required"
                    ),
                    end: "center center",
                    scrub: 0.5,

                    onUpdate: (self) => {
                        const p = self.progress;

                        const isVisible = p > 0 && p < 1;

                        if (isVisible !== lastVisible) {
                            const visibleClass = assertDefined(
                                styles["is-visible"],
                                "Visible class is required"
                            );
                            ball.classList.toggle(visibleClass, isVisible);
                            progress.classList.toggle(visibleClass, isVisible);
                            lastVisible = isVisible;
                        }

                        ballSetY(startY + distance * p - ballOffset);
                        progressSetY(startY);
                        progressSetScaleY(p);

                        const activeIndex = Math.round(p * (items.length - 1));

                        if (activeIndex !== lastActiveIndex) {
                            const activeClass = assertDefined(
                                styles["is-active"],
                                "Active class is required"
                            );
                            const previousItem = items[lastActiveIndex];
                            if (lastActiveIndex >= 0 && previousItem) {
                                previousItem.classList.remove(activeClass);
                            }
                            const activeItem = items[activeIndex];
                            if (activeItem) {
                                activeItem.classList.add(activeClass);
                            }
                            lastActiveIndex = activeIndex;
                        }
                    },
                });

                return () => {
                    trigger.kill();
                    window.removeEventListener("resize", debouncedResizeHandler);
                    debouncedResizeHandler.cancel();
                    items.forEach((item) => item.classList.remove(styles["is-active"] ?? ""));
                    ball.classList.remove(styles["is-visible"] ?? "");
                    progress.classList.remove(styles["is-visible"] ?? "");
                };
            });

            return () => media.revert();
        },
        { scope: containerRef }
    );

    return (
        <section ref={containerRef} className={classNames(styles["about-path"], "section")}>
            {children}
        </section>
    );
}
