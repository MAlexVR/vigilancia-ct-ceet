import Link from "next/link";
import { Footer } from "@/components/organisms/Footer";
import { Header } from "@/components/organisms/Header";
import type { AreaDefinition } from "@/areas/types";

export function AreaUnavailable({ area }: { area: AreaDefinition }) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header areaId={area.id} />
      <main className="flex-1 flex flex-col items-center justify-center text-center p-6 gap-4">
        <span className="w-14 h-2 rounded-full" style={{ backgroundColor: area.accent }} aria-hidden />
        <h2 className="text-2xl font-bold text-sena-blue">Vigilancia de {area.name} en preparación</h2>
        <p className="text-sm text-muted-foreground max-w-md">
          Estamos integrando el radar y el mapa de trayectoria de esta área. Pronto estará disponible.
        </p>
        <Link href="/" className="rounded-lg bg-sena-green px-4 py-2 text-sm font-medium text-white hover:bg-sena-green/90">
          Volver al inicio
        </Link>
      </main>
      <Footer />
    </div>
  );
}
