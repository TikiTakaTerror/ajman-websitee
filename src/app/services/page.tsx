"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/config/i18n";
import { Button } from "@/components/ui/Button";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function ServicesPage() {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header Banner */}
            <div className="bg-gray-900 border-b border-gray-800 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">{t.ourServices}</h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Comprehensive auto repair and maintenance services for all vehicle makes and models in the UAE.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {siteConfig.services.map((service) => (
                        <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 hover:shadow-xl hover:border-rose-500 transition-all duration-300 group flex flex-col h-full">
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-rose-600 transition-colors">{service.title}</h2>
                            <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{service.description}</p>

                            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                <Button
                                    href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi, I need a quote for ${service.title}.`)}`}
                                    variant="ghost"
                                    className="!px-0 text-rose-600 hover:bg-transparent hover:text-rose-700"
                                >
                                    Get Quote <ArrowRight className="w-4 h-4 ml-2 rtl:rotate-180" />
                                </Button>
                                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <MessageCircle className="w-5 h-5" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Embedded CTA */}
            <div className="container mx-auto px-4 mt-20">
                <div className="bg-rose-600 rounded-3xl p-10 md:p-16 text-center text-white shadow-lg overflow-hidden relative">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay" />
                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h3 className="text-3xl font-bold font-heading mb-4">Not sure what's wrong with your car?</h3>
                        <p className="text-rose-100 text-lg mb-8">Bring it in or send us a WhatsApp message. Our expert mechanics will diagnose the issue and give you a transparent estimate.</p>
                        <Button size="lg" variant="secondary" href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`} icon={MessageCircle}>
                            Chat with Mechanics
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
