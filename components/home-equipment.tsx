import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { equipment } from "@/lib/home-equipment";
import { previewStaticOnly } from "@/lib/preview-safety";

export function HomeEquipment() {
  const showDeclaredSpecifications = previewStaticOnly();
  return (
    <section id="especialidad-sanitaria" className="home-section home-arsenal" aria-labelledby="home-equipment-title">
      <div className="home-section-heading home-arsenal-intro">
        <h2 id="home-equipment-title">Equipamiento para cada problema sanitario</h2>
        <p>Un desagüe obstruido, un colector saturado y un subterráneo inundado necesitan equipos distintos. Elegimos la herramienta según el acceso, la condición de la red y el tipo de falla.</p>
      </div>
      <ul className="home-arsenal-grid">
        {equipment.map((item) => {
          const specifications = showDeclaredSpecifications && item.specifications;
          const heading = <h3><Link href={item.href}>{item.name} <ArrowUpRight size={16} aria-hidden="true" /></Link></h3>;
          return (
            <li key={item.name}>
              <article className="home-arsenal-card">
                <figure>
                  <div className="home-arsenal-photo">
                    <Image
                      src={item.photo.src}
                      alt={item.photo.alt}
                      width={item.photo.width}
                      height={item.photo.height}
                      sizes="(max-width: 599px) 90vw, (max-width: 959px) 44vw, 360px"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <small>Ilustración referencial</small>
                    {heading}
                  </figcaption>
                </figure>
                <div className="home-arsenal-copy">
                  <p><strong>{specifications || item.benefit}</strong></p>
                  <p>{item.description}</p>
                  {specifications && <div className="home-arsenal-specifications">
                    <p>Configuración operativa declarada por Hidrourgencias para su unidad adaptada. No corresponde a las especificaciones originales de fábrica.</p>
                  </div>}
                </div>
              </article>
            </li>
          );
        })}
      </ul>
      <p className="home-arsenal-evidence">
        La herramienta se define en terreno. Las marcas identifican los equipos utilizados en el trabajo.
        <Link href="/casos-de-exito">Ver intervenciones documentadas <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </p>
    </section>
  );
}
