import schemaJson from "../../public/data/ceet-electronica.json";
import type { RadarSchema } from "@/core";
import type { RadarMaturityBand, Ring, Sector, Technology } from "@/types/radar";

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
export function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function polarToXY(cx: number, cy: number, r: number, angleDeg: number) {
  return {
    x: round4(cx + r * Math.cos(toRad(angleDeg))),
    y: round4(cy + r * Math.sin(toRad(angleDeg))),
  };
}

export const TRL_THRESHOLDS = [
  { min: 7, color: "#C62828", label: "TRL 7-9 (Alto)" },
  { min: 5, color: "#E65100", label: "TRL 5-6 (Medio)" },
  { min: 3, color: "#FDC300", label: "TRL 3-4 (Bajo)" },
  { min: 1, color: "#4FC3F7", label: "TRL 1-2 (Inicial)" },
];

export function getTrlColor(
  trl: number,
  thresholds = TRL_THRESHOLDS,
): string {
  const bucket = thresholds.find((t) => trl >= t.min);
  return bucket?.color ?? thresholds[thresholds.length - 1].color;
}

export function getTrlLabel(
  trl: number,
  thresholds = TRL_THRESHOLDS,
): string {
  const bucket = thresholds.find((t) => trl >= t.min);
  return bucket?.label ?? thresholds[thresholds.length - 1].label;
}

/** Name of the technological area of a sector, for the datasets that declare one. */
export function technologicalAreaOf(schema: RadarSchema, sectorId: string): string | undefined {
  const areas = schema.metadata?.areas as Record<string, { label: string }> | undefined;
  return areas?.[sectorId]?.label;
}

export function findTrlBand(trl: number, bands?: RadarMaturityBand[]) {
  return bands?.find(({ min, max }) => trl >= min && trl <= max);
}

// ═══════════════════════════════════════════════════════════════
// PER-AREA FACTORY
// ═══════════════════════════════════════════════════════════════

/** Builds the view model of one area's radar from its schema JSON. */
export function createRadarData(schema: RadarSchema) {
  const orderedRings = [...schema.rings].sort((a, b) => a.order - b.order);
  const ringOrder = orderedRings.map((r) => r.id);
  const sectorOrder = schema.sectors.map((s) => s.id);

  const rings: Ring[] = orderedRings.map((r) => ({
    id: r.id,
    label: r.label as string,
    radius: r.outerRadius,
    color: r.color,
    fillColor: r.fillColor,
    borderColor: r.borderColor,
    labelColor: r.labelColor,
    desc: (r.description as string) ?? "",
    trl: (r.maturityHint as string) ?? "",
    recommendedAction: (r.recommendedAction as string) ?? "",
  }));

  const sectors: Sector[] = schema.sectors.map((s) => ({
    id: s.id,
    label: s.label as string,
    shortLabel: (s.shortLabel as string) ?? (s.label as string),
    labelLines: s.labelLines as string[] | undefined,
    startAngle: s.startAngle ?? 0,
    color: s.color,
    bgLight: s.bgLight ?? "",
    bgDark: s.bgDark ?? "",
    icon: s.icon ?? "",
  }));

  const technologies: Technology[] = schema.items.map((item) => ({
    id: item.id,
    name: item.name as string,
    nameLines: item.nameLines as string[] | undefined,
    code: item.code ?? "",
    sector: sectorOrder.indexOf(item.sectorId),
    ring: ringOrder.indexOf(item.ringId),
    angleOff: item.angleOff,
    labelDy: item.labelDy,
    labelDx: item.labelDx,
    trl: item.maturity?.value ?? 0,
    desc: (item.description as string) ?? "",
    impact: (item.metadata?.impact as string) ?? "",
    horizon: (item.metadata?.horizon as string) ?? "",
    sublines: item.metadata?.sublines as string[] | undefined,
    tendencias: item.metadata?.tendencias as string | undefined,
    technologicalArea: technologicalAreaOf(schema, item.sectorId),
  }));

  const excluded =
    schema.excludedItems?.map((e) => ({
      code: e.code,
      name: e.name as string,
      sublines: e.sublines as string[] | undefined,
      justification: (e.justification as string) ?? "",
    })) ?? [];

  /** Angular width of each sector: the circle split evenly among the dataset's sectors. */
  const sectorAngle = 360 / schema.sectors.length;

  const layout = {
    viewBoxWidth: schema.layout?.viewBoxWidth ?? 1200,
    viewBoxHeight: schema.layout?.viewBoxHeight ?? 1060,
    centerX: schema.layout?.centerX ?? 600,
    centerY: schema.layout?.centerY ?? 520,
  };

  function getTechPosition(tech: Technology, cx: number, cy: number) {
    const angleDeg = sectors[tech.sector].startAngle + sectorAngle / 2 + tech.angleOff;
    const r =
      tech.ring === 0
        ? rings[0].radius * 0.55
        : (rings[tech.ring - 1].radius + rings[tech.ring].radius) / 2;
    return polarToXY(cx, cy, r, angleDeg);
  }

  return { schema, rings, sectors, technologies, excluded, sectorAngle, layout, getTechPosition };
}

export type RadarData = ReturnType<typeof createRadarData>;

/** Short curated label drawn on the radar (falls back to the full name). */
export function techShortLabel(tech: Pick<Technology, "name" | "nameLines">): string {
  return tech.nameLines?.join(" ") ?? tech.name;
}

// ═══════════════════════════════════════════════════════════════
// ELECTRONICA DATASET
// For the electronica area, its adapter, tests and stories only.
// Components read the current area through useArea() (@/areas/context).
// ═══════════════════════════════════════════════════════════════
export const electronicaRadar = createRadarData(schemaJson as unknown as RadarSchema);

export const {
  schema,
  rings: RINGS,
  sectors: SECTORS,
  technologies: TECHNOLOGIES,
  excluded: EXCLUDED_TECHNOLOGIES,
  sectorAngle: SECTOR_ANGLE,
  layout: RADAR_LAYOUT,
  getTechPosition,
} = electronicaRadar;
