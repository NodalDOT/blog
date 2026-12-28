import "@/styles/index.scss";
import { NextIntlClientProvider } from "next-intl";
import { NotFound } from "@/app/_components/NotFound/NotFound";
import enMessages from "@/i18n/locales/en.json";

export default function NotFoundRouter() {
    return (
        <NextIntlClientProvider locale="en" messages={enMessages}>
            <NotFound />
        </NextIntlClientProvider>
    );
}
