import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Analytics from "@/components/analytics/Analytics";
import { OrganizationJsonLd, SoftwareApplicationJsonLd } from "@/components/seo/JsonLd";

// Шрифты лежат в ./fonts (латиница из github.com/google/fonts): сборка не ходит в Google Fonts —
// 08.12 ночная сборка другого сайта упала в загрузчике Google, когда тот отдал ссылку без расширения.
// Имена семейств «spectral» / «archivo» совпадают с "Spectral" / "Archivo" в стилях страниц
// (регистр в именах шрифтов не важен).
const spectral = localFont({
  src: [
    { path: "./fonts/Spectral-400-normal-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Spectral-500-normal-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Spectral-600-normal-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Spectral-700-normal-latin.woff2", weight: "700", style: "normal" },
    { path: "./fonts/Spectral-400-italic-latin.woff2", weight: "400", style: "italic" },
    { path: "./fonts/Spectral-500-italic-latin.woff2", weight: "500", style: "italic" },
    { path: "./fonts/Spectral-600-italic-latin.woff2", weight: "600", style: "italic" },
    { path: "./fonts/Spectral-700-italic-latin.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-spectral",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const archivo = localFont({
  src: [{ path: "./fonts/Archivo-normal-latin.woff2", weight: "400 800", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
});

const ibmPlexMono = localFont({
  src: [
    { path: "./fonts/IBMPlexMono-400-normal-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-500-normal-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexMono-600-normal-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/IBMPlexMono-700-normal-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const SITE_URL = "https://citypulse-beta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "CityPULSE · Civil Operating System for Resilient Cities",
    template: "%s · CityPulse",
  },
  description:
    "CityPULSE is an AI-powered civil operating system for resilient cities — infrastructure intelligence, a live digital twin, climate and environmental risk, and citizen 311 in one platform.",
  applicationName: "CityPULSE",
  keywords: [
    "civic infrastructure",
    "smart city platform",
    "digital twin",
    "311 reporting",
    "civil operating system",
    "infrastructure intelligence",
    "municipal software",
    "city operations",
    "climate risk",
    "asset management",
    "AI for government",
  ],
  authors: [{ name: "CityPULSE" }],
  creator: "CityPULSE",
  publisher: "CityPULSE",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "CityPULSE",
    title: "CityPULSE · Civil Operating System for Resilient Cities",
    description:
      "An AI-native operating system for cities: live digital twin, infrastructure intelligence, climate risk, and citizen 311 — in one platform.",
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "CityPULSE · Civil Operating System for Resilient Cities",
    description:
      "An AI-native operating system for cities: live digital twin, infrastructure intelligence, climate risk, and citizen 311.",
  },
  robots: {
    index: true,
    follow: true,
  },
  // Google Search Console — swap the placeholder for the real token later.
  verification: {
    google: "CITYPULSE_GSC_TOKEN",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spectral.variable} ${archivo.variable} ${ibmPlexMono.variable}`}>
        <OrganizationJsonLd />
        <SoftwareApplicationJsonLd />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
