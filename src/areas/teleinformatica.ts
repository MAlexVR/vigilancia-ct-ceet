import schemaJson from "../../public/data/ceet-teleinformatica.json";
import type { RadarSchema } from "@/core";
import { createRadarData } from "@/lib/radar-data";
import { buildTeleinformaticaTrajectory, teleinformaticaConfig } from "@/lib/trajectory-data.teleinformatica";
import type { ReadyArea } from "./types";

const radar = createRadarData(schemaJson as unknown as RadarSchema);
const horizon = "2026-2036";

export const teleinformatica: ReadyArea = {
  id: "teleinformatica",
  name: "Teleinformática",
  accent: "#71277a",
  content: {
    horizon,
    radar,
    radarMaturityBands: schemaJson.scales[0].buckets.map((bucket, index) => ({
      min: bucket.rangeStart,
      max: bucket.rangeEnd,
      label: bucket.label,
      title: ["Investigación básica", "Desarrollo aplicado", "Despliegue industrial"][index],
      color: bucket.color,
    })),
    trajectory: {
      config: teleinformaticaConfig,
      build: buildTeleinformaticaTrajectory,
      fileName: "Mapa_Trayectoria_CEET_Teleinformatica",
    },
    radarFileName: `Radar_Tecnologico_CEET_Teleinformatica_${horizon}`,
    authors: [
      {
        title: "Autores — Software y Producción de Contenidos Digitales:",
        lines: [
          "Ing. Víctor Claudio Vladimir Cortés Arévalo. Esp., Mg.",
          "Instructor G20 — Área de Teleinformática.",
          "Arquitectura de Software · Vigilancia Tecnológica · Prospectiva Tecnológica · Diseño y elaboración del Radar Tecnológico.",
          "Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM.",
          "Instructor G14 — Área de Telecomunicaciones",
          "Desarrollador Frontend · Diseño UX/UI (Arquitectura Base)",
        ],
      },
      {
        title: "Autor — Producción de Contenidos Digitales:",
        lines: [
          "Jhon Fernando Suárez Suárez. Esp., Mg.",
          "Instructor G20 — Área de Teleinformática.",
          "Vigilancia Tecnológica · Prospectiva Tecnológica · Diseño y elaboración del Radar Tecnológico.",
        ],
      },
    ],
    texts: {
      metaTitle: "Radar Tecnológico — Teleinformática CEET | SENA",
      metaDescription: `Radar interactivo de vigilancia científico-tecnológica de Teleinformática (Software y Producción de Contenidos Digitales) del CEET — SENA ${horizon}.`,
      keywords: ["radar tecnológico", "teleinformática", "software", "contenidos digitales", "vigilancia tecnológica", "SENA", "CEET"],
      headerSubtitle: "Radar y Mapa de Trayectoria · Teleinformática · SENA",
      radarTitle: schemaJson.title,
      radarSource: `Fuente: ${schemaJson.attribution}`,
      sidebarDescription: "Aplicación web interactiva de vigilancia científico-tecnológica de Teleinformática (Software y Producción de Contenidos Digitales) del CEET — SENA.",
      mobileIntro: `Vigilancia científico-tecnológica — Teleinformática CEET ${horizon}`,
      helpDescription: "Conceptos clave del Radar Tecnológico de Teleinformática",
      helpTrajectoryScope: "evolución de capacidades del área de Teleinformática del CEET en el tiempo",
      aboutIntro: `Herramienta web de vigilancia científico-tecnológica y prospectiva de Teleinformática. Visualiza la madurez y adopción de tecnologías clave para el horizonte ${horizon}, organizadas por nivel TRL y direccionadores estratégicos.`,
      updated: "Diciembre 2026",
      trajectoryIntroTitle: "Mapa de Trayectoria Tecnológica del área de Teleinformática",
      trajectoryIntroText: "El mapa proyecta las capacidades de Software y Producción de Contenidos Digitales del CEET para el periodo 2026–2036.",
    },
  },
};
