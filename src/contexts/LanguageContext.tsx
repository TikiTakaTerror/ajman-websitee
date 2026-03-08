"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Language = "en" | "ar" | "ur" | "hi";

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    dir: "ltr" | "rtl";
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("en");
    const [dir, setDir] = useState<"ltr" | "rtl">("ltr");

    useEffect(() => {
        // Check initial language preference from localStorage or browser
        const storedLang = localStorage.getItem("garage-lang") as Language;
        if (storedLang && ["en", "ar", "ur", "hi"].includes(storedLang)) {
            setLanguage(storedLang);
        }
    }, []);

    useEffect(() => {
        // Update direction based on language
        const newDir = language === "ar" || language === "ur" ? "rtl" : "ltr";
        setDir(newDir);
        document.documentElement.dir = newDir;
        document.documentElement.lang = language;
        localStorage.setItem("garage-lang", language);
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, dir }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
}
