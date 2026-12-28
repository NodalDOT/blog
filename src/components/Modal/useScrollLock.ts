import { useLayoutEffect, type RefObject } from "react";

export function useScrollLock(open: boolean, modalRef: RefObject<HTMLDivElement | null>) {
    useLayoutEffect(() => {
        if (!open) return;

        const { overflow, paddingRight } = document.body.style;
        const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
        const currentPadding = Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;

        modalRef.current?.parentElement?.style.setProperty(
            "--modal-scrollbar-width",
            `${scrollBarWidth}px`
        );
        document.body.style.overflow = "hidden";
        document.body.style.paddingRight = `${currentPadding + scrollBarWidth}px`;

        return () => {
            document.body.style.overflow = overflow;
            document.body.style.paddingRight = paddingRight;
        };
    }, [open, modalRef]);
}
