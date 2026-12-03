"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RadarChart } from "@/components/organisms/RadarChart";
import { RadarProvider } from "@/components/radar/RadarProvider";
import { AreaProvider } from "@/areas/context";
import { electronica } from "@/areas/electronica";
import { getArea, isReady } from "@/areas/registry";
import type { Technology } from "@/types/radar";

function EmbedContent() {
  const searchParams = useSearchParams();

  const requested = getArea(searchParams.get("area") ?? "");
  const area = requested && isReady(requested) ? requested : electronica;
  const { radar } = area.content;
  const schemaParam = searchParams.get("schema") || `ceet-${area.id}`;
  const theme = searchParams.get("theme") || "sena";
  const locale = searchParams.get("locale") || "es";
  const filtersParam = searchParams.get("filters");
  const sizeParam = searchParams.get("size") || "800x600";

  const [w, h] = sizeParam.split("x").map((n) => parseInt(n, 10));
  const width = Number.isFinite(w) ? w : 800;
  const height = Number.isFinite(h) ? h : 600;

  const activeSectors = new Set<number>(radar.sectors.map((_, i) => i));
  const activeRings = new Set<number>(radar.rings.map((_, i) => i));

  if (filtersParam) {
    const parts = filtersParam.split(";");
    for (const part of parts) {
      const [key, values] = part.split(":");
      if (key === "sectors" && values) {
        activeSectors.clear();
        values.split(",").forEach((v) => {
          const idx = parseInt(v.replace("D", ""), 10) - 1;
          if (idx >= 0 && idx < radar.sectors.length) activeSectors.add(idx);
        });
      }
      if (key === "rings" && values) {
        activeRings.clear();
        values.split(",").forEach((v) => {
          const map: Record<string, number> = { adopt: 0, trial: 1, assess: 2, monitor: 3 };
          if (v in map) activeRings.add(map[v]);
        });
      }
    }
  }

  const filteredTechs = radar.technologies.filter(
    (t) => activeSectors.has(t.sector) && activeRings.has(t.ring),
  );

  const [selectedTech, setSelectedTech] = useState<Technology | null>(null);
  const [hoveredTech, setHoveredTech] = useState<Technology | null>(null);

  return (
    <AreaProvider areaId={area.id}>
      <RadarProvider schema={radar.schema}>
        <div
          className="bg-white"
          style={{ width, height }}
          data-theme={theme}
          data-locale={locale}
          data-schema={schemaParam}
        >
          <RadarChart
            filteredTechs={filteredTechs}
            selectedTech={selectedTech}
            hoveredTech={hoveredTech}
            activeSectors={activeSectors}
            activeRings={activeRings}
            onSelect={setSelectedTech}
            onHover={setHoveredTech}
          />
        </div>
      </RadarProvider>
    </AreaProvider>
  );
}

export default function EmbedPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          Cargando radar...
        </div>
      }
    >
      <EmbedContent />
    </Suspense>
  );
}
