import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const briefs: Record<string, [string, string, string, string]> = {
  "destape-alcantarillado": ["¿El agua retorna por más de un desagüe?", "Indica qué artefactos están afectados y si hay una cámara accesible. Así podemos orientar el diagnóstico del ramal o colector.", "/servicios/destape-camaras-inspeccion", "Ver inspección de cámaras"],
  "motobombas-extraccion-aguas": ["Extracción en cámaras y subterráneos", "Indica el origen del agua, profundidad y acceso. El equipo y el manejo de la descarga dependen de las condiciones del lugar.", "/servicios/limpieza-higienizacion-sanitizacion", "Consultar higienización posterior"],
  "extraccion-aguas-estanques-piscinas": ["Coordina el vaciado antes de intervenir", "Indica el tamaño del estanque o piscina, acceso disponible y destino autorizado de descarga. Si se trata de aguas servidas, consulta el servicio de emergencia.", "/servicios/motobombas-extraccion-aguas", "Ver extracción en emergencias sanitarias"],
  "limpieza-higienizacion-sanitizacion": ["Recuperación después de un rebalse", "Una vez controlado el origen, evaluamos superficies, residuos y accesos para definir retiro, limpieza e higienización.", "/servicios/motobombas-extraccion-aguas", "Ver extracción de aguas acumuladas"],
  "limpieza-fachadas-hidrolavado-superficies": ["Hidrolavado según material y acceso", "Indica superficie, altura y tipo de suciedad. La presión y el tratamiento se definen según el material y las condiciones del lugar.", "/servicios/limpieza-higienizacion-sanitizacion", "Ver limpieza e higienización"],
  "mantencion-preventiva-redes": ["Planifica la intervención por tramos", "Para edificios y condominios conviene identificar cámaras accesibles, bajadas con fallas recurrentes y horarios de menor uso de la red.", "/servicios/hidrojet", "Ver lavado de redes con hidrojet"],
  "destape-alcantarillado-vina-del-mar": ["Rebalses en viviendas y edificios de Viña del Mar", "Indica el sector y si el retorno afecta a un departamento, varios pisos o una cámara común. Esa información orienta la revisión.", "/servicios/destape-verticales", "Ver destape de bajadas sanitarias"],
  "destape-alcantarillado-valparaiso": ["Coordina el acceso a la red en Valparaíso", "Indica el sector, cómo se ingresa al punto afectado y si existe una cámara accesible. Así se prepara el equipo adecuado para el lugar.", "/servicios/destape-camaras-inspeccion", "Ver revisión de cámaras"],
  "destape-alcantarillado-quilpue": ["Obstrucciones recurrentes en Quilpué", "Si el problema volvió tras un destape, indica cuándo ocurrió y qué desagües fallan. Una videoinspección puede ayudar a determinar la causa si el acceso lo permite.", "/servicios/destape-camaras-inspeccion", "Ver diagnóstico con cámara"],
  "destape-alcantarillado-quillota": ["Destape y mantención programada en Quillota", "Para coordinaciones de condominios y empresas, indica qué tramos comparten la descarga y qué cámaras están disponibles para revisión.", "/servicios/mantencion-preventiva-redes", "Ver mantención de redes"],
  "destape-alcantarillado-villa-alemana": ["Retorno de aguas servidas en Villa Alemana", "Indica si el agua se acumula en un patio, una cámara o un recinto interior. Según el alcance, puede ser necesaria la extracción además del destape.", "/servicios/motobombas-extraccion-aguas", "Ver extracción de aguas acumuladas"],
  "destape-alcantarillado-recreo-vina-del-mar": ["Atención en Recreo y Viña del Mar", "Indica si la obstrucción afecta una vivienda o una red compartida y si existe una cámara accesible.", "/destape-alcantarillado-vina-del-mar", "Ver cobertura en Viña del Mar"],
  "que-hacer-rebalse-alcantarillado-vivienda-edificio": ["Si el rebalse ya está en curso", "Indica qué recintos están afectados y si continúa el retorno de aguas.", "/servicios/motobombas-extraccion-aguas", "Ver extracción de aguas servidas"],
  "por-que-se-tapa-el-alcantarillado": ["Si el problema reaparece", "Describe cuántos puntos fallan y con qué frecuencia para orientar el diagnóstico.", "/servicios/destape-alcantarillado", "Ver servicio de destape de redes"],
  "motobombas-extraccion-aguas-uso-correcto": ["Cuando necesitas coordinar la extracción", "Identifica el punto de acumulación, su profundidad y el acceso disponible.", "/servicios/motobombas-extraccion-aguas", "Ver extracción con motobombas"],
  "raices-en-tuberias-alcantarillado": ["Ubica el tramo antes de intervenir", "Un diagnóstico visual puede ayudar a identificar el ingreso de raíces, si el acceso y la condición de la tubería lo permiten.", "/servicios/destape-camaras-inspeccion", "Ver inspección de redes"],
  "limpieza-superficies-con-hidrolavado-beneficios": ["Evalúa la superficie antes del hidrolavado", "El material y su estado determinan qué presión y tratamiento conviene utilizar.", "/servicios/limpieza-fachadas-hidrolavado-superficies", "Ver servicio de hidrolavado"],
};

export function CommercialBrief({ slug }: { slug: string }) {
  const brief = briefs[slug];
  if (!brief) return null;
  const [title, text, href, label] = brief;
  return (
    <aside className="commercial-brief" aria-labelledby="commercial-brief-title">
      <div>
        <h2 id="commercial-brief-title">{title}</h2>
        <p>{text}</p>
      </div>
      <Link href={href}>{label} <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </aside>
  );
}
