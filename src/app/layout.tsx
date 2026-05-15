import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { getSiteContent } from "@/lib/site-content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { siteConfig } = await getSiteContent();

  return {
    metadataBase: new URL(siteConfig.seo_canonical || "https://kaputei.com"),
    title: siteConfig.seo_title,
    description: siteConfig.seo_description,
    openGraph: {
      title: siteConfig.seo_title,
      description: siteConfig.seo_description,
      url: siteConfig.seo_canonical,
      siteName: siteConfig.site_name,
      images: [{ url: siteConfig.seo_og_image.filename, width: 1200, height: 630 }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: siteConfig.seo_title,
      description: siteConfig.seo_description,
      images: [siteConfig.seo_og_image.filename],
    },
    alternates: { canonical: siteConfig.seo_canonical },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { siteConfig } = await getSiteContent();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-16 sm:pb-0">
        {children}
        <FloatingWhatsApp
          whatsappPhone={siteConfig.whatsapp_phone}
          whatsappGeneral={siteConfig.whatsapp_general}
        />
        <StickyMobileCTA config={siteConfig} />
      </body>
    </html>
  );
}
