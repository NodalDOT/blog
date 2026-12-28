import { ROUTES } from "@/config/routes";

type NavItem = { href: string; labelKey: string };

export function getNavigationsLinks(): NavItem[] {
    return [
        { href: ROUTES.home, labelKey: "Nav.home" },
        { href: ROUTES.about, labelKey: "Nav.about" },
        { href: ROUTES.posts, labelKey: "Nav.posts" },
    ];
}

export const NAV_LINKS_KEYS = ["Nav.home", "Nav.about", "Nav.posts"] as const;
