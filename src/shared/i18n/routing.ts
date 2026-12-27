import { LOCALES } from "./types";
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
    locales: LOCALES,
    defaultLocale: "en",
    alternateLinks: false,
});
