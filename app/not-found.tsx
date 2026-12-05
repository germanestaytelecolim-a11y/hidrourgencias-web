import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: null,
};

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <p className="mt-4">La dirección solicitada no está disponible.</p>
      <Link className="mt-6 inline-block underline" href="/">
        Volver al inicio
      </Link>
    </main>
  );
}
