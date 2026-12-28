let revealTimer: number;
let resetTimer: number;

export function onRouterTransitionStart(url: string) {
    window.clearTimeout(revealTimer);
    window.clearTimeout(resetTimer);

    const indicator = document.getElementById("route-loading");
    if (!indicator) return;

    const current = indicator.dataset["pathname"];
    if (new URL(url, location.href).pathname === current) {
        indicator.ariaHidden = "true";
        return;
    }

    revealTimer = window.setTimeout(() => {
        if (indicator.dataset["pathname"] !== current) return;
        indicator.ariaHidden = "false";
        // A cancelled navigation can leave the original pathname mounted.
        resetTimer = window.setTimeout(() => {
            indicator.ariaHidden = "true";
        }, 30000);
    }, 100);
}
