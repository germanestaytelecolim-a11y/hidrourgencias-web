import type { Metadata } from "next";

import { siteConfig } from "@/lib/site-config";

export const ogImage = "/images/hero-urgencia.jpg";

export const defaultOpenGraph = {
  title: "Hidrourgencias SpA | Soluciones técnicas reales para urgencias sanitarias",
  description:
    "Respuesta técnica 24/7 para alcantarillado y desagües en edificios, comunidades, empresas y locales comerciales.",
  url: siteConfig.siteUrl,
  siteName: "Hidrourgencias SpA",
  locale: "es_CL",
  type: "website",
  images: [{ url: ogImage, width: 1200, height: 630, alt: "Hidrourgencias en operación técnica" }],
} satisfies Metadata["openGraph"];
