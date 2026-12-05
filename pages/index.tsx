import { siteStructuredDataJson } from "@/lib/site-structured-data";
import Head from "next/head";
import type { GetServerSideProps } from "next";

import { selectHomeCaseCards } from "@/components/CasosReales";
import HomePageContent, { type HomePageCmsContent } from "@/components/HomePageContent";
import { GoogleAdsConversionTracking } from "@/components/google-ads-conversion-tracking";
import { ServiceTermsSection } from "@/components/service-terms";
import { SiteHeader } from "@/components/site-header";
import { getAllCaseStudies } from "@/lib/case-studies";
import { getPublicBlogPosts } from "@/lib/admin/public-blog-posts";
import { getPublicWorkCasesForPath } from "@/lib/admin/public-work-cases";
import {
  getCmsFeaturedServices,
  getCmsHomeSettings,
  getCmsVideoEntries,
} from "@/lib/cms-content";
import { SiteFooter } from "@/components/site-footer";
import { navigationCoverage } from "@/lib/navigation";
import { getAllSeoRoutes } from "@/lib/seo-territorial";
import { homeServices } from "@/lib/home-services";

const siteUrl = "https://hidrourgencias.cl";
const ogImage = "/images/hero-urgencia.jpg";

type HomePageProps = {
  cmsContent: HomePageCmsContent;
};

const homeGuideSlugs = new Set([
  "que-revisar-alcantarillado-antes-comprar-propiedad",
  "vicios-ocultos-sanitarios-alcantarillado-desagues",
  "videoinspeccion-sanitaria-antes-invertir-propiedad",
]);

export const getServerSideProps: GetServerSideProps<HomePageProps> = async () => {
  const adminCases = await getPublicWorkCasesForPath("/", 3);
  const blogPosts = (await getPublicBlogPosts())
    .filter((post, index) => index < 3 || homeGuideSlugs.has(post.slug))
    .map(({ slug, title }) => ({ slug, title }));

  return {
    props: {
      cmsContent: {
        homeSettings: getCmsHomeSettings(),
        coverage: {
          areas: navigationCoverage,
          routes: getAllSeoRoutes().filter(route => homeServices.some(service => service.seoSlug === route.service.slug)).map(route => ({
            href: `/${route.slug}`, service: route.service.slug, commune: route.comuna.landingPath.slice(1), sector: route.sector,
          })),
        },
        featuredServices: getCmsFeaturedServices(),
        videos: getCmsVideoEntries(),
        cases: selectHomeCaseCards(getAllCaseStudies(), adminCases),
        blogPosts,
      },
    },
  };
};

export default function HomePage({ cmsContent }: HomePageProps) {

  return (
    <>
      <Head>
        <title>Destape de Alcantarillado 24/7 | Hidrourgencias</title>
        <meta
          name="description"
          content="Destape de alcantarillado, hidrojet y mantención preventiva en la Región de Valparaíso. Atención de urgencias 24/7 para hogares, edificios y empresas."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="application-name" content="Hidrourgencias" />
        <meta name="apple-mobile-web-app-title" content="Hidrourgencias" />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href={`${siteUrl}/`} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {process.env.NEXT_PUBLIC_PREVIEW_SAFETY === "1" ? <meta name="format-detection" content="telephone=no" /> : <>
          <link rel="preconnect" href="https://www.googletagmanager.com" />
          <link rel="preconnect" href="https://www.google-analytics.com" />
        </>}
        <link rel="preload" as="image" href="/images/logo-hidrourgencias.avif" type="image/avif" />
        <meta property="og:title" content="Hidrourgencias SpA | Urgencias sanitarias y destape técnico 24/7" />
        <meta
          property="og:description"
          content="Diagnóstico, máquina eléctrica, hidrojet y videoinspección para edificios, comunidades y empresas de la Región de Valparaíso."
        />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:site_name" content="Hidrourgencias SpA" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="es_CL" />
        <meta property="og:image" content={`${siteUrl}${ogImage}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hidrourgencias SpA" />
        <meta
          name="twitter:description"
          content="Destape de alcantarillado y desagües con hidrojet, RIDGID y diagnóstico técnico profesional."
        />
        <meta name="twitter:image" content={`${siteUrl}${ogImage}`} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: siteStructuredDataJson }} />
      </Head>
      <SiteHeader home />
      <HomePageContent cmsContent={cmsContent} />
      <ServiceTermsSection />
      <SiteFooter home />
      <GoogleAdsConversionTracking />
    </>
  );
}
