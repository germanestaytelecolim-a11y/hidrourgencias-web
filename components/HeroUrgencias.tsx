import { ArrowDown, MapPin, MessageCircle } from "lucide-react";
import { StaticPicture } from "@/components/static-picture";
import { openCommercialEntry } from "@/lib/commercial-entry";
import type { CmsHomeSettings } from "@/lib/cms-content";

export function HeroUrgencias({ settings }: { settings?: CmsHomeSettings }) {
  const approvedImage = "/images/commercial/servicio-aprobado-768.webp";
  const image = settings?.heroImage?.trim() || approvedImage;
  const alt = settings?.heroImageAlt?.trim() || "Imagen comercial ilustrativa de atención sanitaria Hidrourgencias";
  const usesApprovedImage = image === approvedImage;

  return (
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-inner">
        <div className="home-hero-copy">
          <p className="home-hero-region"><MapPin size={16} aria-hidden="true" /> Región de Valparaíso</p>
          <h1 id="home-title">{settings?.heroTitle || "Destape de alcantarillado y urgencias sanitarias 24/7"}</h1>
          <p className="home-hero-description">
            Especialistas en destapes y redes sanitarias. Atendemos rebalses y obstrucciones, diagnosticamos fallas y programamos mantenciones para viviendas, edificios y empresas.
          </p>
          {settings?.heroSubtitle && <p className="home-slogan">{settings.heroSubtitle}</p>}
          <div className="home-actions">
            <button type="button" className="home-button" onClick={() => openCommercialEntry("urgent")}>
              <MessageCircle size={20} aria-hidden="true" /> Tengo una urgencia
            </button>
            <button type="button" className="home-button home-button--light" onClick={() => openCommercialEntry("quote")}>
              SOLICITAR COTIZACIÓN
            </button>
            <a href="#mantencion-b2b" className="home-button home-button--light">
              Mantención para edificios <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>
          <a href="#especialidad-sanitaria" className="home-hero-note">Conoce cómo intervenimos <ArrowDown size={15} aria-hidden="true" /></a>
        </div>
        <figure className="home-hero-photo">
          <StaticPicture
            src={image}
            responsiveSrcSet={usesApprovedImage ? "/images/commercial/servicio-aprobado-480.webp 480w, /images/commercial/servicio-aprobado-768.webp 768w, /images/commercial/servicio-aprobado-1254.webp 1254w" : undefined}
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 80vw, calc(100vw - 32px)"
            pictureClassName="home-approved-picture"
            alt={alt}
            onError={({ currentTarget }) => {
              if (currentTarget.getAttribute("src") === approvedImage) return;
              currentTarget.closest("picture")?.querySelectorAll("source").forEach((source) => source.remove());
              currentTarget.removeAttribute("srcset");
              currentTarget.src = approvedImage;
              currentTarget.alt = "Imagen comercial ilustrativa de atención sanitaria Hidrourgencias";
            }}
            width={usesApprovedImage ? 1254 : 899}
            height={usesApprovedImage ? 1254 : 1599}
            className="home-hero-image"
            loading="eager"
            fetchPriority="high"
          />
          <figcaption>Hidrourgencias SpA{usesApprovedImage ? " · Imagen comercial ilustrativa" : ""}</figcaption>
        </figure>
      </div>
    </section>
  );
}
