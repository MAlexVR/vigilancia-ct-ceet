"use client";

import { AreaProvider } from "@/areas/context";
import type { AreaId } from "@/areas/types";
import { RadarTemplate } from "@/components/templates/RadarTemplate";

export function AreaRadar({ areaId }: { areaId: AreaId }) {
  return (
    <AreaProvider key={areaId} areaId={areaId}>
      <RadarTemplate />
    </AreaProvider>
  );
}
