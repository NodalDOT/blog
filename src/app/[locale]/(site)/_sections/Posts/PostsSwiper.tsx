"use client";

import { Children, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation, Pagination } from "swiper/modules";
import type { A11yOptions } from "swiper/types";
import Button from "@/components/Button";
import { Icon } from "@/components/Icon";
import { BREAKPOINTS } from "@/config/breakpoints";

import "swiper/css";
import "swiper/css/pagination";
import styles from "./Posts.module.scss";

export default function PostsSwiper({
    a11y,
    children,
}: {
    a11y: A11yOptions & Required<Pick<A11yOptions, "prevSlideMessage" | "nextSlideMessage">>;
    children: ReactNode;
}) {
    return (
        <div className={styles["main-posts__carousel"]}>
            <div className={styles["main-posts__track"]}>
                <Swiper
                    grabCursor
                    initialSlide={0}
                    modules={[Pagination, Navigation, A11y]}
                    a11y={a11y}
                    className={styles["main-posts__slider"]}
                    navigation={{
                        addIcons: false,
                        prevEl: `.${styles["main-posts__previous"]}`,
                        nextEl: `.${styles["main-posts__next"]}`,
                    }}
                    pagination={{
                        clickable: true,
                        bulletElement: "button",
                        el: `.${styles["main-posts__slider-pagination"]}`,
                    }}
                    breakpoints={{
                        0: { slidesPerView: 1, spaceBetween: 12 },
                        [BREAKPOINTS.mobile]: { slidesPerView: 2, spaceBetween: 16 },
                        [BREAKPOINTS.tablet]: { slidesPerView: 3, spaceBetween: 24 },
                    }}
                >
                    {Children.map(children, (card) => (
                        <SwiperSlide className={styles["swiper-slide"]}>{card}</SwiperSlide>
                    ))}
                </Swiper>
                <Button
                    iconOnly
                    variant="secondary"
                    type="button"
                    aria-label={a11y.prevSlideMessage}
                    className={`${styles["main-posts__control"]} ${styles["main-posts__previous"]}`}
                >
                    <Icon name="arrow-left" />
                </Button>
                <Button
                    iconOnly
                    variant="secondary"
                    type="button"
                    aria-label={a11y.nextSlideMessage}
                    className={`${styles["main-posts__control"]} ${styles["main-posts__next"]}`}
                >
                    <Icon name="arrow-left" />
                </Button>
            </div>
            <div className={styles["main-posts__slider-pagination"]} />
        </div>
    );
}
