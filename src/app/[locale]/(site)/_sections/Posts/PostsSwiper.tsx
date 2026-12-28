"use client";

import { Children, type ReactNode } from "react";
import { Swiper, SwiperSlide, type SwiperProps } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";
import { BREAKPOINTS } from "@/config/breakpoints";

import "swiper/css";
import "swiper/css/pagination";
import styles from "./Posts.module.scss";

export default function PostsSwiper({
    a11y,
    children,
}: {
    a11y: NonNullable<SwiperProps["a11y"]>;
    children: ReactNode;
}) {
    return (
        <Swiper
            grabCursor
            initialSlide={0}
            modules={[Pagination, A11y]}
            a11y={a11y}
            className={styles["main-posts__slider"]}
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
            <div slot="container-end" className={styles["main-posts__slider-pagination"]} />
        </Swiper>
    );
}
