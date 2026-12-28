"use client";

import { useLocale } from "next-intl";
import Button from "@/components/Button";

export default function SiteError({ reset }: { reset: () => void }) {
    const ru = useLocale() === "ru";
    return (
        <main className="container section" role="alert">
            <h1>{ru ? "Не удалось загрузить страницу" : "Could not load the page"}</h1>
            <Button onClick={reset}>{ru ? "Попробовать снова" : "Try again"}</Button>
        </main>
    );
}
