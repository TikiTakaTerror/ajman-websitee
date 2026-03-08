"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/config/i18n";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Header() {
    const { language, dir } = useLanguage();
    const t = translations[language];
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { href: "/", label: t.home },
        { href: "/services", label: t.services },
        { href: "/reviews", label: t.reviews },
        { href: "/contact", label: t.contact },
    ];

    return (
        <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-rose-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                        {siteConfig.logoText.charAt(0)}
                    </div>
                    <span className="font-bold text-xl tracking-tight text-gray-900">
                        {siteConfig.logoText}
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-8">
                    <ul className="flex items-center gap-6">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-gray-600 hover:text-rose-600 font-medium transition-colors"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-4 border-l border-gray-200 pl-4" dir="ltr">
                        <LanguageSwitcher />
                        <Button
                            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`}
                            variant="whatsapp"
                            size="sm"
                            icon={MessageCircle}
                        >
                            {t.whatsappUs}
                        </Button>
                    </div>
                </nav>

                {/* Mobile Menu Toggle */}
                <div className="flex items-center gap-4 md:hidden">
                    <LanguageSwitcher />
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="text-gray-600 hover:text-gray-900"
                    >
                        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0">
                    <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                        <ul className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block text-lg font-medium text-gray-900"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
                            <Button
                                href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`}
                                variant="whatsapp"
                                fullWidth
                                icon={MessageCircle}
                            >
                                {t.whatsappUs}
                            </Button>
                            <Button
                                href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`}
                                variant="primary"
                                fullWidth
                                icon={Phone}
                            >
                                {t.callNow}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
