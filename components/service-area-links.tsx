import Link from "next/link";

const linksByPage = new Map([
  ["/destape-alcantarillado-vina-del-mar", [
    { href: "/destape-alcantarillado-miraflores-vina-del-mar", label: "Destape de alcantarillado en Miraflores, Viña del Mar" },
  ]],
  ["/destape-alcantarillado-valparaiso", [
    { href: "/destape-alcantarillado-cerro-florida-valparaiso", label: "Destape de alcantarillado en Cerro Florida, Valparaíso" },
  ]],
  ["/servicios/destape-verticales", [
    { href: "/destape-verticales-renaca-vina-del-mar", label: "Destape de bajadas sanitarias en Reñaca, Viña del Mar" },
    { href: "/destape-verticales-costa-de-montemar-concon", label: "Destape de bajadas sanitarias en Costa de Montemar, Concón" },
  ]],
  ["/servicios/destape-edificios", [
    { href: "/destape-edificios-miraflores-vina-del-mar", label: "Destape para edificios en Miraflores, Viña del Mar" },
    { href: "/destape-edificios-lomas-de-montemar-concon", label: "Destape para edificios en Lomas de Montemar, Concón" },
  ]],
  ["/servicios/hidrojet", [
    { href: "/hidrojet-forestal-vina-del-mar", label: "Servicio de hidrojet en Forestal, Viña del Mar" },
  ]],
  ["/servicios/mantencion-preventiva-redes", [
    { href: "/mantencion-preventiva-redes-cerro-concepcion-valparaiso", label: "Mantención preventiva de redes en Cerro Concepción, Valparaíso" },
  ]],
]);

export function ServiceAreaLinks({ pagePath }: { pagePath: string }) {
  const links = linksByPage.get(pagePath);
  if (!links) return null;

  return (
    <div className="mt-6">
      <h3 className="text-base font-bold text-slate-950">Detalles del servicio por sector</h3>
      <ul className="mt-2 space-y-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} prefetch={false} className="text-sm font-semibold text-sky-700 underline underline-offset-2 hover:text-sky-900">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
