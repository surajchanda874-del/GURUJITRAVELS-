import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_BRAND } from "@/lib/catalog-defaults";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://gurujitravels.vercel.app";

export const viewport: Viewport = {
  themeColor: "#0b1f3a",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "GURUJI TRAVELS | Darjeeling, Sikkim, Nepal & Bhutan Tour Packages",
    template: "%s | GURUJI TRAVELS",
  },
  description:
    "GURUJI TRAVELS — Your Journey, Our Responsibility. Customized Darjeeling, Sikkim, Nepal & Bhutan tours from NJP Station Road, Siliguri. Call +91 9382914589 / +91 9932055203 or email rajchanda537@gmail.com.",
  keywords: [
    "Guruji Travels",
    "Siliguri travel agency",
    "NJP Station Road tour operator",
    "Darjeeling tour packages",
    "Sikkim tour packages",
    "North Sikkim tour",
    "Gangtok Tsomgo Lake tour",
    "Pelling tour",
    "Nepal tour packages",
    "Kathmandu Pokhara tour",
    "Bhutan tour packages",
    "Thimphu Paro Punakha tour",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE_BRAND.name,
    title: "GURUJI TRAVELS | Darjeeling | Sikkim | Nepal | Bhutan",
    description:
      "YOUR JOURNEY, OUR RESPONSIBILITY. Trusted Himalayan tour planning from NJP Station Road, Siliguri, West Bengal.",
    images: [
      {
        url: "/images/hero-himalayas.jpg",
        width: 1200,
        height: 675,
        alt: "Kanchenjunga dawn over Darjeeling tea gardens — GURUJI TRAVELS",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GURUJI TRAVELS | Darjeeling, Sikkim, Nepal & Bhutan Tours",
    description:
      "YOUR JOURNEY, OUR RESPONSIBILITY. Customized tours from NJP Station Road, Siliguri.",
    images: ["/images/hero-himalayas.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_BRAND.name,
    slogan: SITE_BRAND.tagline,
    description:
      "Tour and travel agency in Siliguri specializing in Darjeeling, Sikkim, Nepal, and Bhutan journeys.",
    telephone: [SITE_BRAND.phoneDisplay, SITE_BRAND.secondaryPhoneDisplay],
    email: SITE_BRAND.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "NJP Station Road",
      addressLocality: "Siliguri",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    areaServed: ["Darjeeling", "Sikkim", "Nepal", "Bhutan", "Siliguri"],
  };

  return (
    <html lang="en" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-white text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
