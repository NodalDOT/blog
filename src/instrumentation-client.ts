export function onRouterTransitionStart(url: string) {
    if (new URL(url, location.href).pathname !== location.pathname) {
        window.dispatchEvent(new Event("blog:navigation-start"));
    }
}
