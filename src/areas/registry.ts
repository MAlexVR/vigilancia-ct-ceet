import { electricidad } from "./electricidad";
import { electronica } from "./electronica";
import { telecomunicaciones } from "./telecomunicaciones";
import { teleinformatica } from "./teleinformatica";
import type { AreaDefinition, ReadyArea } from "./types";

export const AREAS: readonly AreaDefinition[] = [
  electricidad,
  electronica,
  telecomunicaciones,
  teleinformatica,
];

export function getArea(id: string): AreaDefinition | undefined {
  return AREAS.find((area) => area.id === id);
}

export function isReady(area: AreaDefinition): area is ReadyArea {
  return area.content !== undefined;
}
