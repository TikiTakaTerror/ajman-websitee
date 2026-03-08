"use client";

import React from "react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

export function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="flex gap-2 items-center">
            {(['en', 'ar', 'ur', 'hi'] as Language[]).map((lang) => (
                <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`text-sm uppercase font-semibold transition-colors ${language === lang ? "text-rose-600 border-b-2 border-rose-600" : "text-gray-500 hover:text-gray-900"
                        }`}
                >
                    {lang}
                </button>
            ))}
        </div>
    );
}
