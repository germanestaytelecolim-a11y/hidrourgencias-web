import { siteConfig } from "@/lib/site-config";

const { siteUrl } = siteConfig;

export const businessReference = { "@id": `${siteUrl}/#organization` };

const localBusinessSchema = {
  ...businessReference,
  "@type": "LocalBusiness",
  name: siteConfig.name,
  slogan: "Urgencias sanitarias 24/7 con criterio técnico profesional",
  description:
    "Empresa técnica especializada en evacuación sanitaria, alcantarillado, desagüe, hidrojet, videoinspección sanitaria, mantención preventiva y recuperación higiénico-sanitaria en la Región de Valparaíso.",
  url: `${siteUrl}/`,
  image: `${siteUrl}/images/hero-urgencia.jpg`,
  logo: `${siteUrl}/images/logo-hidrourgencias.jpg`,
  telephone: siteConfig.phoneDisplay,
  areaServed: [
    "Viña del Mar",
    "Valparaíso",
    "Concón",
    "Quilpué",
    "Villa Alemana",
    "Puchuncaví",
    "Quintero",
    "Limache",
    "Quillota",
    "Placilla de Curauma",
  ],
  address: {
    "@type": "PostalAddress",
    addressRegion: "Región de Valparaíso",
    addressCountry: "CL",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  sameAs: siteConfig.social.map(({ href }) => href),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios sanitarios técnicos",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Destape de alcantarillado y desagües" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Destape con hidrojet" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mantención preventiva de alcantarillado" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Videoinspección sanitaria" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Motobombas para inundaciones" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Limpieza, higienización y sanitización" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Limpieza de domicilios y recuperación de espacios" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Limpieza de fachadas e hidrolavado de superficies" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Extracción de aguas en estanques y piscinas" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Asesoría en mantenimiento integral de redes sanitarias" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Análisis técnico de propiedad y redes sanitarias" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Urgencias sanitarias 24/7" } },
    ],
  },
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteConfig.name,
  publisher: businessReference,
  alternateName: "Hidrourgencias",
  url: `${siteUrl}/`,
  inLanguage: "es-CL",
};

export const siteStructuredDataJson = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [localBusinessSchema, websiteSchema],
}).replace(/</g, "\\u003c");
