import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { getSiteSettings } from "@/lib/db";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EnquiryModalProvider } from "@/components/EnquiryModal";
import { SiteChrome } from "@/components/SiteChrome";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.powerplaypfs.in"),
  title: {
    default: "POWERPLAY | Property & Facility Management Services in Bengaluru",
    template: "%s",
  },
  description:
    "POWERPLAY provides integrated facility management, engineering, housekeeping, property maintenance, painting and protective coating solutions in Bengaluru.",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icons/icon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icons/icon-180x180.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "POWERPLAY Property and Facility Solutions",
    title: "POWERPLAY Property and Facility Solutions",
    description: "Integrated Facility Management. Reliable Operations. Lasting Property Value.",
    images: [{ url: "/images/og-powerplay.jpg", width: 1200, height: 630, alt: "POWERPLAY Property and Facility Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "POWERPLAY Property and Facility Solutions",
    description: "Integrated Facility Management. Reliable Operations. Lasting Property Value.",
    images: ["/images/og-powerplay.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    url: settings.domain,
    logo: `${settings.domain}${settings.logoUrl || "/images/brand/powerplay-logo.png"}`,
    slogan: settings.tagline,
    email: settings.email,
    telephone: settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${settings.addressLine1} ${settings.addressLine2}`.trim(),
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560109",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={orgSchema} />
        <EnquiryModalProvider>
          <Header settings={settings} />
          <main id="main-content">{children}</main>
          <Footer settings={settings} />
          <SiteChrome settings={settings} />
        </EnquiryModalProvider>
      </body>
    </html>
  );
}
