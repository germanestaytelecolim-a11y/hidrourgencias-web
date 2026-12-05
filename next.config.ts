import type { NextConfig } from "next";
import { isVercelPreview, previewPostgresOptions, previewSafetyEnabled, previewStaticOnly } from "./lib/preview-safety";
import { mantaguaCanonicalPaths, resolveTerritorialPath, territorialCanonicalPaths } from "./lib/territorial-canonical";

// Critical redirect map:
// - hostRedirect canonicalizes www to the apex domain.
// - legacyLandingRedirects normalize old service/landing URLs to final 200 pages.
// - legacyServiceRedirects catch old /servicios/* slugs that are not rendered.
// - encodedAccentRedirects normalize accented legacy URLs to ASCII canonicals.
const legacyLandingRedirects = [
  {
    source: "/servicios/hidrourgencias",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-vina-del-mar",
    permanent: true,
  },
  {
    source: "/servicios/servicios-destape-alcantarillado",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-vina-del-mar",
    permanent: true,
  },
  {
    source: "/destape-de-alcantarillado-vina-del-mar",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-vina-del-mar",
    permanent: true,
  },
  {
    source: "/destape-de-alcantarillado-valparaiso",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-valparaiso",
    permanent: true,
  },
  {
    source: "/hidrojet-en-concon",
    destination: "https://hidrourgencias.cl/hidrojet-concon",
    permanent: true,
  },
  {
    source: "/mantencion-de-desagues-quilpue",
    destination: "https://hidrourgencias.cl/mantencion-desagues-quilpue",
    permanent: true,
  },
  {
    source: "/urgencias-sanitarias-villa-alemana-24-7",
    destination: "https://hidrourgencias.cl/urgencias-sanitarias-villa-alemana",
    permanent: true,
  },
  {
    source: "/destape-desagues-vina-del-mar",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-vina-del-mar",
    permanent: true,
  },
  {
    source: "/destape-desagues-valparaiso",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-valparaiso",
    permanent: true,
  },
];

const legacyServiceRedirects = [
  {
    source: "/servicios/mantenimiento-redes-alcantarillado-hidrojet",
    destination: "https://hidrourgencias.cl/servicios/mantencion-preventiva-redes",
    permanent: true,
  },
  {
    source: "/servicios/nuestro-equipo-experto-en-destapes",
    destination: "https://hidrourgencias.cl/servicios/destape-alcantarillado",
    permanent: true,
  },
  {
    source: "/servicios/destape-alcantarillados/nuestro-equipo-experto-en-destapes",
    destination: "https://hidrourgencias.cl/servicios/destape-alcantarillado",
    permanent: true,
  },
  {
    source: "/nuestro-equipo-experto-en-destapes",
    destination: "https://hidrourgencias.cl/servicios/destape-alcantarillado",
    permanent: true,
  },
  {
    source: "/servicios/destape-desagues",
    destination: "https://hidrourgencias.cl/servicios/destape-artefactos-sanitarios",
    permanent: true,
  },
  {
    source: "/servicios/destape-camaras-alcantarillado",
    destination: "https://hidrourgencias.cl/servicios/destape-camaras-inspeccion",
    permanent: true,
  },
  {
    source: "/servicios/reparacion-tuberias",
    destination: "https://hidrourgencias.cl/servicios/reparacion-tuberias-hdpe",
    permanent: true,
  },
  {
    source: "/servicios/motobombas",
    destination: "https://hidrourgencias.cl/servicios/motobombas-extraccion-aguas",
    permanent: true,
  },
  {
    source: "/servicios/videoinspeccion",
    destination: "https://hidrourgencias.cl/servicios/destape-camaras-inspeccion",
    permanent: true,
  },
  {
    source: "/servicios/mantencion-preventiva",
    destination: "https://hidrourgencias.cl/servicios/mantencion-preventiva-redes",
    permanent: true,
  },
  {
    source: "/blog/mantencion-preventiva",
    destination: "https://hidrourgencias.cl/blog/mantencion-preventiva-clave-redes-sanitarias",
    permanent: true,
  },
];

const encodedAccentRedirects = [
  {
    source: "/destape-alcantarillado-vi%C3%B1a-del-mar",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-vina-del-mar",
    permanent: true,
  },
  {
    source: "/zona/re%C3%B1aca-vina-del-mar",
    destination: "https://hidrourgencias.cl/zona/renaca-vina-del-mar",
    permanent: true,
  },
  {
    source: "/zona/g%C3%B3mez-carre%C3%B1o-vina-del-mar",
    destination: "https://hidrourgencias.cl/zona/gomez-carreno-vina-del-mar",
    permanent: true,
  },
  {
    source: "/zona/pe%C3%B1ablanca-villa-alemana",
    destination: "https://hidrourgencias.cl/zona/penablanca-villa-alemana",
    permanent: true,
  },
];

const legacyZoneRedirects = [
  {
    source: "/zona/maitencillo-puchuncavi",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-maitencillo-puchuncavi",
    permanent: true,
  },
  {
    source: "/zona/casablanca",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-casablanca",
    permanent: true,
  },
  {
    source: "/zona/centro-concon",
    destination: "https://hidrourgencias.cl/zona/concon-centro",
    permanent: true,
  },
  {
    source: "/zona/costa-de-montemar-concon",
    destination: "https://hidrourgencias.cl/zona/bosques-de-montemar-concon",
    permanent: true,
  },
  {
    source: "/zona/belloto-quilpue",
    destination: "https://hidrourgencias.cl/zona/belloto-sur-quilpue",
    permanent: true,
  },
  {
    source: "/zona/olmo-concon",
    destination: "https://hidrourgencias.cl/destape-alcantarillado-colmo-concon",
    permanent: true,
  },
];

const hostRedirect = {
  source: "/:path*",
  has: [
    {
      type: "host",
      value: "www.hidrourgencias.cl",
    },
  ],
  destination: "https://hidrourgencias.cl/:path*",
  permanent: true,
};

const longTermCacheHeader = {
  key: "Cache-Control",
  value: "public, max-age=31536000, immutable",
};

const adminNoStoreHeader = {
  key: "Cache-Control",
  value: "no-store, max-age=0",
};

const staticPreview = previewStaticOnly();
const preview = previewSafetyEnabled() || staticPreview;
if (preview) {
  if (!isVercelPreview()) throw new Error("El build aislado requiere el entorno Vercel Preview.");
  if (!staticPreview && (process.env.POSTGRES_URL || process.env.DATABASE_URL)) previewPostgresOptions(process.env);
}

const nextConfig: NextConfig = {
  ...(preview ? { env: {
    NEXT_PUBLIC_PREVIEW_SAFETY: "1",
    ...(staticPreview ? { NEXT_PUBLIC_PREVIEW_STATIC_ONLY: "1" } : {}),
  } } : {}),
  poweredByHeader: false,
  compress: true,
  skipProxyUrlNormalize: true,
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    remotePatterns: preview ? [] : [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
    ],
    deviceSizes: [360, 414, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    qualities: [60, 75, 85],
  },
  async headers() {
    return [
      ...(preview ? [{
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          {
            key: "Content-Security-Policy",
            value: "script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data: blob:; frame-src 'none'; form-action 'self'; object-src 'none'; base-uri 'self'",
          },
        ],
      }] : []),
      {
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600",
          },
        ],
      },
      {
        source: "/:path*\\.(jpg|jpeg|png|webp|avif|gif|svg|ico|pdf|woff|woff2)",
        headers: [longTermCacheHeader],
      },
      {
        source: "/_next/static/:path*",
        headers: [longTermCacheHeader],
      },
      {
        source: "/admin",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/admin/:path*",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/auth",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/auth/:path*",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/login",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/logout",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/media",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/media/:path*",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/password",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/work-cases",
        headers: [adminNoStoreHeader],
      },
      {
        source: "/api/admin/work-cases/:path*",
        headers: [adminNoStoreHeader],
      },
    ];
  },
  async redirects() {
    return [
      ...legacyLandingRedirects,
      ...legacyServiceRedirects,
      ...[...encodedAccentRedirects, ...legacyZoneRedirects].map(({ source, destination, permanent }) => {
        const url = new URL(destination);
        const finalPath = resolveTerritorialPath(url.pathname);
        return source.startsWith("/zona/")
          ? { source, destination: `${url.origin}${finalPath}`, statusCode: 301 }
          : { source, destination, permanent };
      }),
      ...Object.entries({ ...territorialCanonicalPaths, ...mantaguaCanonicalPaths }).map(([source, destination]) => ({
        source,
        destination: `https://hidrourgencias.cl${destination}`,
        statusCode: 301,
      })),
      hostRedirect,
    ];
  },
  async rewrites() {
    return [];
  },
};

export default nextConfig;
