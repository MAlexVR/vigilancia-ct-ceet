import type { RadarData } from "@/lib/radar-data";
import type { TrajectoryConfig, TrajectoryDataset } from "@/lib/trajectory";
import type { RadarMaturityBand } from "@/types/radar";

export type AreaId = "electricidad" | "electronica" | "telecomunicaciones" | "teleinformatica";

/** One block of the About modal, e.g. "Autores:" followed by its lines, verbatim. */
export interface AuthorGroup {
  title: string;
  lines: string[];
}

export interface AreaTexts {
  /** Browser tab title and description. */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  headerSubtitle: string;
  /** Title and source drawn inside the radar SVG. */
  radarTitle: string;
  radarSource: string;
  sidebarDescription: string;
  mobileIntro: string;
  helpDescription: string;
  /** Bold phrase of the help modal's trajectory section. */
  helpTrajectoryScope: string;
  aboutIntro: string;
  updated: string;
  trajectoryIntroTitle: string;
  trajectoryIntroText: string;
}

export interface AreaContent {
  /** e.g. "2026-2036" */
  horizon: string;
  radar: RadarData;
  radarMaturityBands?: RadarMaturityBand[];
  trajectory: {
    config: TrajectoryConfig;
    build: () => TrajectoryDataset;
    /** PDF file name without extension. */
    fileName: string;
  };
  /** PNG/PDF file name of the radar, without extension. */
  radarFileName: string;
  authors: AuthorGroup[];
  texts: AreaTexts;
}

export interface AreaDefinition {
  id: AreaId;
  /** Display name. */
  name: string;
  accent: string;
  /** Absent while the area has no data: the route shows "en preparación". */
  content?: AreaContent;
}

export type ReadyArea = AreaDefinition & { content: AreaContent };
