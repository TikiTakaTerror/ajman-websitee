"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/config/i18n";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Phone, MessageCircle, Star, ArrowRight, Wrench, Shield, Clock } from "lucide-react";

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative bg-gray-900 overflow-hidden text-white">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent" />

        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10 flex flex-col items-start gap-6 max-w-4xl">
          <span className="bg-rose-600/20 text-rose-400 border border-rose-500/30 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wider uppercase">
            Sharjah&apos;s Premium Auto Workshop
          </span>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight font-heading">
            {siteConfig.hero.headline}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed">
            {siteConfig.hero.subheadline}
          </p>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button
              href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`}
              size="lg"
              variant="whatsapp"
              icon={MessageCircle}
            >
              {t.whatsappUs}
            </Button>
            <Button href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`} size="lg" variant="primary" icon={Phone}>
              {t.callNow}
            </Button>
            <Button href="/contact" size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900" icon={ArrowRight}>
              {t.getQuote}
            </Button>
          </div>
        </div>
      </section>

      {/* 2. Trust/Value Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {siteConfig.highlights.map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600 mb-4">
                  {idx === 0 ? <Wrench className="w-6 h-6" /> : idx === 1 ? <Shield className="w-6 h-6" /> : idx === 2 ? <CheckCircle2 className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                </div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-main text-rose-600 font-semibold tracking-wider uppercase mb-2 block">{t.ourServices}</span>
              <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">Expert Services for All Cars</h2>
              <p className="text-gray-600 mt-4 text-lg">From minor maintenance to major overhauls, our certified mechanics handle your vehicle with precision and care.</p>
            </div>
            <Button href="/services" variant="outline" className="shrink-0">View All Services <ArrowRight className="w-4 h-4 ml-2" /></Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteConfig.services.slice(0, 6).map((service) => (
              <div key={service.id} className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 hover:bg-rose-600 hover:border-rose-600 transition-all duration-300 shadow-sm hover:shadow-xl">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-white mb-3 transition-colors">{service.title}</h3>
                <p className="text-gray-600 group-hover:text-rose-100 mb-6 transition-colors">{service.description}</p>
                <Link href="/services" className="inline-flex items-center text-rose-600 font-medium group-hover:text-white transition-colors">
                  Learn more <ArrowRight className="w-4 h-4 ml-2 rtl:rotate-180" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80')] bg-cover bg-center mask-image:linear-gradient(to_left,white,transparent)" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-xl">
            <span className="text-rose-500 font-semibold tracking-wider uppercase mb-2 block">{t.whyChooseUs}</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Drive with Confidence</h2>
            <p className="text-gray-300 mb-10 text-lg">We prioritize quality and transparency. Whether it's a routine check or a complex repair, you get honest advice and reliable workmanship.</p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {siteConfig.whyChooseUs.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-rose-500 shrink-0" />
                  <span className="text-gray-200 font-medium">{reason}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <Button href="/contact" size="lg" variant="primary">
                {t.getQuote}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Reviews Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-main text-rose-600 font-semibold tracking-wider uppercase mb-2 block">{t.reviews}</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">What Our Customers Say</h2>
            <p className="text-gray-600 mt-4 text-lg">Genuine feedback from drivers across the UAE who trusted us with their vehicles.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {siteConfig.reviews.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex gap-1 mb-4 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-gray-200"}`} />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{review.text}"</p>
                <p className="font-semibold text-gray-900">— {review.name}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button href={siteConfig.googleReviewLink} target="_blank" variant="outline" size="lg">
              {t.leaveReview} on Google Map
            </Button>
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900 mb-4">Inside Our Workshop</h2>
            <p className="text-gray-600 text-lg">State-of-the-art diagnostic tools, premium spare parts, and a clean professional environment.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="aspect-square bg-gray-100 rounded-2xl overflow-hidden group">
                {/* Placeholder Image using Unsplash Cars/Workshop context */}
                <img
                  src={`https://images.unsplash.com/photo-${[
                    "1503376712344-659a35eecb2d",
                    "1625047509168-a71c6d860e73",
                    "1486006920555-c54dc69f104d",
                    "1615906655593-cf28f411c53e",
                  ][item - 1]}?auto=format&fit=crop&w=600&q=80`}
                  alt={`Gallery Image ${item}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/reviews" variant="primary">View Full Gallery</Button>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-main text-rose-600 font-semibold tracking-wider uppercase mb-2 block">{t.faqs}</span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-gray-900">Got Questions?</h2>
          </div>
          <div className="grid gap-6">
            {siteConfig.faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-300 transition-colors">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Final CTA Strip */}
      <section className="bg-rose-600 py-16 text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Ready to fix your car?</h2>
          <p className="text-xl text-rose-100 mb-10 max-w-2xl mx-auto">Get a free quote or book your visit today. We are available on WhatsApp for fast response.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`} size="lg" variant="whatsapp" className="shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all" icon={MessageCircle}>
              {t.whatsappUs}
            </Button>
            <Button href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, '')}`} size="lg" variant="secondary" className="shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all" icon={Phone}>
              {t.callNow}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
