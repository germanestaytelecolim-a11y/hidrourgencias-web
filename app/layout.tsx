import { siteStructuredDataJson } from "@/lib/site-structured-data";
import type { Metadata } from "next";
import { Manrope, Rajdhani } from "next/font/google";

import { EmergencyAlertModalGate } from "@/components/EmergencyAlertModalGate";
import { GoogleAdsConversionTracking } from "@/components/google-ads-conversion-tracking";
import { ServiceTermsSection } from "@/components/service-terms";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { createWhatsAppUrl } from "@/lib/site-config";
import { themeInitScript, themeToggleScript } from "@/lib/theme-scripts";

import { defaultOpenGraph, ogImage } from "./shared-metadata";
import "./globals.css";
import "@/styles/commercial-entry.css";

const siteUrl = "https://hidrourgencias.cl";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-rajdhani",
  display: "swap",
});

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_PREVIEW_SAFETY === "1" ? { formatDetection: { telephone: false } } : {}),
  metadataBase: new URL(siteUrl),
  applicationName: "Hidrourgencias",
  icons: { icon: [{ url: "/favicon.ico?v=hu-final-20261128", sizes: "any" }, { url: "/favicon-96.png?v=hu-final-20261128", type: "image/png", sizes: "96x96" }], apple: "/apple-touch-icon.png?v=hu-final-20261128" },
  title: {
    default: "Hidrourgencias SpA | Destape de alcantarillado, hidrojet y urgencias sanitarias",
    template: "%s | Hidrourgencias SpA",
  },
  description:
    "Empresa técnica especializada en destape de alcantarillado y desagües, hidrojet 4000 PSI, videoinspección sanitaria, sanitización, higienización y mantención preventiva en la Región de Valparaíso.",
  keywords: [
    "destape de alcantarillado",
    "destape de desagües",
    "hidrojet",
    "urgencias sanitarias",
    "mantención de alcantarillado",
    "sanitización",
    "motobombas para inundaciones",
    "videoinspección sanitaria",
    "higienización técnica",
    "Viña del Mar",
    "Valparaíso",
    "Concón",
    "Quilpué",
    "Villa Alemana",
    "Región de Valparaíso",
  ],
  openGraph: defaultOpenGraph,
  twitter: {
    card: "summary_large_image",
    title: "Hidrourgencias SpA | Urgencias sanitarias 24/7",
    description: "Destape técnico, hidrojet, videoinspección sanitaria y mantención preventiva en Región de Valparaíso.",
    images: [ogImage],
  },
  appleWebApp: {
    title: "Hidrourgencias",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const floatingMessage = createWhatsAppUrl(
    "Hola, necesito atención inmediata por urgencia sanitaria en la Región de Valparaíso.",
  );

  return (
    <html lang="es-CL" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {process.env.NEXT_PUBLIC_PREVIEW_SAFETY !== "1" && <>
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://www.google-analytics.com" />
        </>}
      </head>
      <body className={`${manrope.variable} ${rajdhani.variable} bg-white text-slate-900 antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteStructuredDataJson }} />
        <SiteHeader />
        {children}
        <ServiceTermsSection />
        <SiteFooter />
        <div className="hu-floating-whatsapp fixed z-50 w-auto max-w-[calc(100vw-2rem)] sm:w-[17rem]">
          <a
            href={floatingMessage}
            target="_blank"
            rel="noopener noreferrer"
            className="hu-floating-whatsapp__link hu-cta-primary inline-flex h-12 items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-300"
            aria-label="Abrir WhatsApp de urgencias sanitarias"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
            <span className="hu-floating-whatsapp__label">WhatsApp 24/7</span>
          </a>
        </div>
        <GoogleAdsConversionTracking />
        <EmergencyAlertModalGate />
        <script dangerouslySetInnerHTML={{ __html: themeToggleScript }} />
      </body>
    </html>
  );
}
