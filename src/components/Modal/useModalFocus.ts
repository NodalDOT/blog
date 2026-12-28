import { useLayoutEffect, type RefObject } from "react";

const FOCUSABLE_SELECTOR =
    'a[href], button, textarea, input:not([type="hidden"]), select, video[controls], audio[controls], [tabindex]';

const getFocusableElements = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
        (element) =>
            element.tabIndex >= 0 &&
            !element.hasAttribute("data-modal-focus-guard") &&
            !element.matches(":disabled") &&
            !element.closest('[inert], [aria-hidden="true"]') &&
            element.getClientRects().length > 0 &&
            getComputedStyle(element).visibility === "visible"
    );

function focusBoundary(modal: HTMLElement, last: boolean) {
    const focusable = getFocusableElements(modal);
    const target = last ? focusable.at(-1) : focusable[0];
    (target ?? modal).focus({ preventScroll: true });
}

export function useModalFocus(open: boolean, modalRef: RefObject<HTMLDivElement | null>) {
    useLayoutEffect(() => {
        const modal = modalRef.current;
        if (!open || !modal) return;

        const previouslyFocused = document.activeElement;
        focusBoundary(modal, false);

        const containFocus = (event: FocusEvent) => {
            if (event.target instanceof Node && !modal.contains(event.target)) {
                focusBoundary(modal, false);
            }
        };
        document.addEventListener("focusin", containFocus);

        return () => {
            document.removeEventListener("focusin", containFocus);
            if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
                previouslyFocused.focus({ preventScroll: true });
            }
        };
    }, [open, modalRef]);

    return (last: boolean) => {
        if (modalRef.current) focusBoundary(modalRef.current, last);
    };
}
