"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/config/i18n";
import { MapPin, Phone, MessageCircle, Mail, Facebook, Instagram } from "lucide-react";

export function Footer() {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <footer className="bg-gray-900 border-t border-gray-800 pt-16 pb-8 text-gray-300">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Col */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4 text-white">
                            <div className="w-8 h-8 bg-rose-600 rounded flex items-center justify-center font-bold text-lg">
                                {siteConfig.logoText.charAt(0)}
                            </div>
                            <span className="font-bold text-xl tracking-tight">
                                {siteConfig.logoText}
                            </span>
                        </Link>
                        <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                            {siteConfig.slogan}
                        </p>
                        <div className="flex items-center gap-4">
                            <a href={siteConfig.facebook} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href={siteConfig.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">{t.ourServices}</h3>
                        <ul className="flex flex-col gap-3">
                            {siteConfig.services.slice(0, 5).map((service) => (
                                <li key={service.id}>
                                    <Link href="/services" className="hover:text-rose-500 transition-colors">
                                        {service.title}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link href="/services" className="text-rose-500 hover:text-rose-400 transition-colors underline decoration-rose-500/30 underline-offset-4">
                                    View all
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Useful Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">Links</h3>
                        <ul className="flex flex-col gap-3">
                            <li>
                                <Link href="/" className="hover:text-rose-500 transition-colors">{t.home}</Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-rose-500 transition-colors">{t.services}</Link>
                            </li>
                            <li>
                                <Link href="/reviews" className="hover:text-rose-500 transition-colors">{t.reviews}</Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-rose-500 transition-colors">{t.contact}</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Col */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-6">{t.contact}</h3>
                        <ul className="flex flex-col gap-4">
                            <li className="flex gap-3">
                                <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                                <span className="text-sm">{siteConfig.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-rose-500 shrink-0" />
                                <a href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`} className="text-sm hover:text-rose-500 transition-colors" dir="ltr">
                                    {siteConfig.phone}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
                                <a href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`} className="text-sm hover:text-[#25D366] transition-colors" dir="ltr">
                                    {siteConfig.whatsapp}
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-rose-500 shrink-0" />
                                <a href={`mailto:${siteConfig.email}`} className="text-sm hover:text-rose-500 transition-colors">
                                    {siteConfig.email}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 text-sm text-center text-gray-400 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p>© {new Date().getFullYear()} {siteConfig.garageName}. All rights reserved.</p>
                    <p>Designed for excellence in automotive care.</p>
                </div>
            </div>
        </footer>
    );
}
