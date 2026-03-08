"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/config/i18n";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function ReviewsPage() {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            <div className="bg-gray-900 border-b border-gray-800 text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Customer {t.reviews} & Gallery</h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        See our work in action and read what our satisfied customers have to say about their experience.
                    </p>
                </div>
            </div>

            {/* Reviews List */}
            <div className="container mx-auto px-4 py-16">
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                    <div>
                        <span className="text-rose-600 font-semibold tracking-wider uppercase mb-2 block">{t.reviews}</span>
                        <h2 className="text-3xl font-bold font-heading text-gray-900">Rated 4.8/5 by UAE Drivers</h2>
                    </div>
                    <Button href={siteConfig.googleReviewLink} target="_blank" variant="outline">{t.leaveReview}</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {siteConfig.reviews.map((review, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
                            <div className="flex gap-1 mb-4 text-amber-400">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-gray-200"}`} />
                                ))}
                            </div>
                            <p className="text-gray-700 leading-relaxed mb-6 italic">"{review.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                                    {review.name.charAt(0)}
                                </div>
                                <span className="font-semibold text-gray-900">{review.name}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Gallery Section */}
            <div className="container mx-auto px-4 pt-8">
                <div className="mb-12">
                    <span className="text-rose-600 font-semibold tracking-wider uppercase mb-2 block">Our Workshop</span>
                    <h2 className="text-3xl font-bold font-heading text-gray-900">Gallery</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {[
                        "1503376712344-659a35eecb2d",
                        "1625047509168-a71c6d860e73",
                        "1486006920555-c54dc69f104d",
                        "1615906655593-cf28f411c53e",
                        "1517524008697-84bbe3c3fd98",
                        "1492144534655-ae79c964c9d7",
                        "1619642751034-765dfdf7c58e",
                        "1486006920555-c54dc69f104d",
                    ].map((imgId, idx) => (
                        <div key={idx} className="aspect-square bg-gray-200 rounded-xl overflow-hidden group">
                            <img
                                src={`https://images.unsplash.com/photo-${imgId}?auto=format&fit=crop&w=600&q=80`}
                                alt={`Workshop image ${idx + 1}`}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
