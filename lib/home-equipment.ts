import rights from "@/lib/equipment-photo-rights.json";

function approvedPhoto(equipment: string) {
  const photo = rights.approved.find((entry) => entry.equipment === equipment);
  if (!photo) throw new Error("Falta una ilustración aprobada para " + equipment);
  return photo;
}

type Equipment = {
  name: string;
  benefit: string;
  description: string;
  href: string;
  photo: (typeof rights.approved)[number];
  specifications?: string;
};

export const equipment: readonly Equipment[] = [
  {
    name: "RIDGID K-50",
    benefit: "Destapes de redes interiores",
    description: "Desobstrucción mecánica de desagües y tuberías interiores con accesorios seleccionados según el tipo de obstrucción.",
    href: "/servicios/destape-artefactos-sanitarios",
    photo: approvedPhoto("RIDGID K-50"),
  },
  {
    name: "RIDGID K-1500A",
    benefit: "Potencia para obstrucciones complejas",
    description: "Intervención de colectores y redes de alcantarillado de alta exigencia, con equipamiento seccional profesional.",
    href: "/servicios/destape-horizontales",
    photo: approvedPhoto("RIDGID K-1500A"),
  },
  {
    name: "Hidrojet RIDGID KJ-3100 adaptada",
    benefit: "Limpieza hidrodinámica especializada",
    description: "Tecnología de limpieza hidrodinámica especializada para remover acumulaciones de grasa, sedimentos y obstrucciones en redes sanitarias.",
    href: "/servicios/hidrojet",
    photo: approvedPhoto("Hidrojet RIDGID KJ-3100 adaptada"),
    specifications: rights.equipmentReferences[0].adaptedSpecification,
  },
  {
    name: "Aspiradora industrial RIDGID",
    benefit: "Recuperación de espacios afectados",
    description: "Extracción localizada de líquidos y residuos compatibles con el equipo, como apoyo en la recuperación y limpieza de sectores afectados.",
    href: "/servicios/mantencion-preventiva-redes",
    photo: approvedPhoto("Aspiradora industrial RIDGID"),
  },
  {
    name: "Milwaukee M12 Drain Snake",
    benefit: "Precisión en espacios reducidos",
    description: "Desobstrucción localizada de artefactos y desagües interiores mediante una herramienta compacta e inalámbrica.",
    href: "/servicios/destape-artefactos-sanitarios",
    photo: approvedPhoto("Milwaukee M12 Drain Snake"),
  },
  {
    name: "RIDGID K-60",
    benefit: "Versatilidad en redes sanitarias",
    description: "Intervención mecánica de obstrucciones en redes sanitarias de acceso complejo, con espirales y cabezales adecuados.",
    href: "/servicios/destape-verticales",
    photo: approvedPhoto("RIDGID K-60"),
  },
];

export const equipmentNames = equipment.map(({ name }) => name);
