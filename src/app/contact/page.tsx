"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/config/i18n";
import { Button } from "@/components/ui/Button";
import { MapPin, Phone, MessageCircle, Clock, Mail } from "lucide-react";

export default function ContactPage() {
    const { language } = useLanguage();
    const t = translations[language];

    // Simple form state (no backend connection yet)
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Real implementation would send to API or Formspree/EmailJS
    };

    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="container mx-auto px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold font-heading text-gray-900 mb-4">{t.contact}</h1>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Get in touch for appointments, quotes, or any inquiries. We're here to help.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Contact Details */}
                        <div className="lg:col-span-1 flex flex-col gap-8">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                                <h3 className="text-xl font-bold text-gray-900 mb-6">Contact Information</h3>
                                <ul className="flex flex-col gap-6">
                                    <li className="flex gap-4">
                                        <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center shrink-0">
                                            <MapPin className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-semibold text-gray-900 text-sm mb-1">Address</span>
                                            <span className="text-gray-600 text-sm leading-relaxed">{siteConfig.address}</span>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0">
                                            <Phone className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-semibold text-gray-900 text-sm mb-1">Phone</span>
                                            <a href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`} className="text-gray-600 text-sm hover:text-blue-600" dir="ltr">{siteConfig.phone}</a>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-12 h-12 bg-green-50 text-[#25D366] rounded-xl flex items-center justify-center shrink-0">
                                            <MessageCircle className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-semibold text-gray-900 text-sm mb-1">WhatsApp</span>
                                            <a href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`} className="text-gray-600 text-sm hover:text-[#25D366]" dir="ltr">{siteConfig.whatsapp}</a>
                                        </div>
                                    </li>
                                    <li className="flex gap-4">
                                        <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center shrink-0">
                                            <Clock className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <span className="block font-semibold text-gray-900 text-sm mb-1">Working Hours</span>
                                            <span className="text-gray-600 text-sm leading-relaxed">{siteConfig.workingHours}</span>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Form & Map */}
                        <div className="lg:col-span-2 flex flex-col gap-8">
                            {/* Request Form */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Request a Quote</h3>
                                {isSubmitted ? (
                                    <div className="bg-emerald-50 text-emerald-800 p-6 rounded-2xl text-center border border-emerald-100">
                                        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                        </div>
                                        <h4 className="font-bold text-lg mb-2">Request Sent Successfully!</h4>
                                        <p className="text-emerald-700">We will review your details and get back to you shortly.</p>
                                        <button
                                            onClick={() => setIsSubmitted(false)}
                                            className="mt-6 text-emerald-700 underline font-medium hover:text-emerald-900"
                                        >
                                            Send another request
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-semibold text-gray-700">Full Name</label>
                                                <input required type="text" placeholder="Ahmed Al-Farsi" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all" />
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-semibold text-gray-700">Phone Number</label>
                                                <input required type="tel" placeholder="+971 5X XXX XXXX" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-semibold text-gray-700">Car Make & Model</label>
                                            <input required type="text" placeholder="e.g., Toyota Camry 2020" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-semibold text-gray-700">Service Needed</label>
                                            <select required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all">
                                                <option value="">Select a service</option>
                                                {siteConfig.services.map(s => (
                                                    <option key={s.id} value={s.title}>{s.title}</option>
                                                ))}
                                                <option value="other">Other Inquiry</option>
                                            </select>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-semibold text-gray-700">Message / Issue Details</label>
                                            <textarea required rows={4} placeholder="Describe the issue or request..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all"></textarea>
                                        </div>
                                        <Button type="submit" size="lg" className="w-full md:w-auto md:ml-auto shadow-md">
                                            {t.sendRequest}
                                        </Button>
                                    </form>
                                )}
                            </div>

                            {/* Embed Map Placeholder */}
                            <div className="bg-gray-200 rounded-3xl overflow-hidden h-[400px] relative border border-gray-200 flex items-center justify-center group">
                                {/* Fallback pattern map visual */}
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #000 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                                <div className="relative z-10 text-center">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-rose-600 shadow-md mx-auto mb-4 group-hover:scale-110 transition-transform">
                                        <MapPin className="w-8 h-8" />
                                    </div>
                                    <h4 className="font-bold text-gray-900 text-xl mb-2">Our Location</h4>
                                    <p className="text-gray-600 mb-6 max-w-sm mx-auto">We are located in Sharjah. Use Google Maps for exact directions.</p>
                                    <Button href={siteConfig.mapLink} target="_blank" variant="secondary">
                                        Open in Google Maps
                                    </Button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
