import { useEffect, useRef } from "react";

export function usePupilMotion() {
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
            if (cleanup) cleanup();
        };
    }, []);

    return containerRef;
}
