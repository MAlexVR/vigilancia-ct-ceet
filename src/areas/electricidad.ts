import {
  buildElectricidadTrajectory,
  electricidadConfig,
  electricidadRadar,
} from "@/lib/trajectory-data.electricidad";
import type { ReadyArea } from "./types";

export const electricidad: ReadyArea = {
  id: "electricidad",
  name: "Electricidad",
  accent: "#FDC300",
  content: {
    horizon: "2026-2036",
    radar: electricidadRadar,
    trajectory: {
      config: electricidadConfig,
      build: buildElectricidadTrajectory,
      fileName: "Mapa_Trayectoria_CEET_Electricidad",
    },
    radarFileName: "Radar_Tecnologico_CEET_Electricidad_2026-2036",
    authors: [
      {
        title: "Autora:",
        lines: [
          "Ing. Luz Mayerly Amaya Romero",
          "Instructora — Área de Electricidad",
        ],
      },
      {
        title: "Coautor:",
        lines: [
          "Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM.",
          "Instructor G14 — Área de Telecomunicaciones",
        ],
      },
    ],
    texts: {
      metaTitle: "Vigilancia Tecnológica CEET — Electricidad: Radar y Mapa de Trayectoria | SENA",
      metaDescription:
        "Plataforma de vigilancia científico-tecnológica del área de Electricidad del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET — SENA). Integra el Radar Tecnológico (madurez y adopción de tecnologías) y el Mapa de Trayectoria Tecnológica (evolución de capacidades del centro en el tiempo), para el horizonte 2026-2036.",
      keywords: [
        "radar tecnológico",
        "mapa de trayectoria tecnológica",
        "electricidad",
        "vigilancia tecnológica",
        "prospectiva tecnológica",
        "energías renovables",
        "redes eléctricas",
        "microrredes",
        "SENA",
        "CEET",
        "GICS",
      ],
      headerSubtitle: "Electricidad · Radar y Mapa de Trayectoria · SENA · 2026-2036",
      radarTitle: "Radar Tecnológico — Electricidad CEET 2026-2036",
      radarSource:
        "Fuente: Elaboración propia basada en ejercicio VCyT CEET-GICS (2026). Metodología tipo Gartner Technology Radar.",
      sidebarDescription:
        "Aplicación web interactiva de vigilancia científico-tecnológica para el área de electricidad del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET) — SENA.",
      mobileIntro: "Vigilancia científico-tecnológica — Electricidad CEET 2026-2036",
      helpDescription: "Conceptos clave de la Plataforma de Vigilancia Tecnológica CEET",
      helpTrajectoryScope: "evolución de capacidades del área de Electricidad del CEET en el tiempo",
      aboutIntro:
        "Plataforma de vigilancia científico-tecnológica del área de Electricidad del CEET — SENA. Integra el Radar Tecnológico (madurez y adopción de tecnologías) y el Mapa de Trayectoria Tecnológica (evolución de capacidades del centro en el tiempo), para el horizonte 2026-2036.",
      updated: "Mayo 2026",
      trajectoryIntroTitle: "Mapa de Trayectoria Tecnológica del área de Electricidad",
      trajectoryIntroText:
        "Esta visualización proyecta en el tiempo (2026–2036) la evolución de las capacidades del área de Electricidad del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET). Es un producto del ejercicio de Vigilancia Científico-Tecnológica y de la prospectiva tecnológica del Centro: organiza, por direccionador estratégico y horizonte de adopción, las tecnologías, la infraestructura, el talento, los proyectos de I+D+i y las alianzas que el área requiere para anticipar el cambio tecnológico, cerrar brechas de formación y orientar las decisiones estratégicas hacia una oferta formativa pertinente y a la vanguardia del sector.",
    },
  },
};
