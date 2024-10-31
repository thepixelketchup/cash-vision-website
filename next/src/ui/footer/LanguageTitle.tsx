"use client"

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageTitle() {
    const { language } = useLanguage();

    return (
        <p className="xl:text-md text-left text-[12px] font-bold lg:text-sm">
            {language === "en"
                ? <span>Tax & Mortgage<br />Advisors</span>
                : <span>Belasting- &<br />Hypotheekadviseurs</span>}
        </p>
    );
}
