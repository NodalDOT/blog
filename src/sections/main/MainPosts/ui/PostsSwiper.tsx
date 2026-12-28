"use client";

import { Children, useState, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Pagination } from "swiper/modules";
import { useTranslations } from "next-intl";

import "swiper/css";
import "swiper/css/pagination";

import styles from "./MainPosts.module.scss";
import { BREAKPOINTS } from "@/config/breakpoints";
import Skeleton from "@/shared/ui/Skeleton";
import { classNames } from "@/lib/classNames";

export default function PostsSwiper({ children }: { children: ReactNode }) {
    const [isSwiperReady, setIsSwiperReady] = useState(false);
    const t = useTranslations("HomePage.MainPosts");
    const paginationClassName = styles["main-posts__slider-pagination"];

    return (
        <>
            {!isSwiperReady && <Skeleton />}
            <div
                className={classNames(
                    styles["main-posts__content"],
                    !isSwiperReady && styles["main-posts__content--hidden"]
                )}
            >
                <Swiper
                    onInit={(swiper) => {
                        setIsSwiperReady(true);
                        requestAnimationFrame(() => swiper.update());
                    }}
                    grabCursor
                    centeredSlides
                    initialSlide={Children.count(children) > 1 ? 1 : 0}
                    slidesPerView={3}
                    spaceBetween={24}
                    modules={[Pagination, A11y]}
                    a11y={{
                        containerMessage: t("carouselLabel"),
                        slideLabelMessage: t("slideLabel", {
                            index: "{{index}}",
                            slidesLength: "{{slidesLength}}",
                        }),
                        paginationBulletMessage: t("paginationLabel", { index: "{{index}}" }),
                    }}
                    className={styles["main-posts__slider"]}
                    pagination={{
                        clickable: true,
                        bulletElement: "button",
                        el: `.${paginationClassName}`,
                    }}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                            spaceBetween: 12,
                        },
                        [BREAKPOINTS.mobile]: {
                            slidesPerView: 2,
                            spaceBetween: 16,
                        },
                        [BREAKPOINTS.tablet]: {
                            slidesPerView: 3,
                            spaceBetween: 24,
                        },
                    }}
                >
                    {Children.map(children, (card) => (
                        <SwiperSlide className={styles["swiper-slide"]}>{card}</SwiperSlide>
                    ))}
                </Swiper>
                <div className={paginationClassName} aria-hidden={!isSwiperReady} />
            </div>
        </>
    );
}
