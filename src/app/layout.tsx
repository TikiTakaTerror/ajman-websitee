import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    template: `%s | ${siteConfig.garageName}`,
    default: `${siteConfig.garageName} | Professional Auto Repair in Sharjah`,
  },
  description: siteConfig.slogan,
  keywords: ["car repair sharjah", "auto workshop uae", "spare parts", "mechanic in sharjah"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The language and direction are managed by the LanguageProvider on the client side,
    // so we set defaults here to avoid hydration warnings on LTR load
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className={`${outfit.variable} ${inter.variable} antialiased font-sans flex flex-col min-h-screen text-gray-800 bg-white`}>
        <LanguageProvider>
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}
