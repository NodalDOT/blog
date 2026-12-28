import "@/styles/index.scss";
import { NextIntlClientProvider } from "next-intl";
import { NotFound } from "@/app/_components/NotFound/NotFound";
import enMessages from "@/i18n/locales/en.json";

export default function NotFoundRouter() {
    return (
        <html lang="en">
            <body>
                <NextIntlClientProvider locale="en" messages={{ NotFound: enMessages.NotFound }}>
                    <NotFound />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
