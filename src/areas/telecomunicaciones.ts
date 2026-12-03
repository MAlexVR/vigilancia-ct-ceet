import {
  buildTelecomTrajectory,
  telecomConfig,
  telecomRadar,
} from "@/lib/trajectory-data.telecomunicaciones";
import type { ReadyArea } from "./types";

export const telecomunicaciones: ReadyArea = {
  id: "telecomunicaciones",
  name: "Telecomunicaciones",
  accent: "#00304d",
  content: {
    horizon: "2026-2036",
    radar: telecomRadar,
    trajectory: {
      config: telecomConfig,
      build: buildTelecomTrajectory,
      fileName: "Mapa_Trayectoria_CEET_Telecomunicaciones",
    },
    radarFileName: "Radar_Tecnologico_CEET_Telecomunicaciones_2026-2036",
    authors: [
      {
        title: "Autor:",
        lines: [
          "Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM.",
          "Instructor G14 — Área de Telecomunicaciones",
        ],
      },
    ],
    texts: {
      metaTitle: "Vigilancia Tecnológica CEET — Radar y Mapa de Trayectoria | SENA",
      metaDescription:
        "Plataforma de vigilancia científico-tecnológica del área de Telecomunicaciones del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET — SENA). Integra el Radar Tecnológico (madurez y adopción de tecnologías) y el Mapa de Trayectoria Tecnológica (evolución de capacidades del centro en el tiempo), para el horizonte 2026-2036.",
      keywords: [
        "radar tecnológico",
        "telecomunicaciones",
        "vigilancia tecnológica",
        "5G",
        "6G",
        "IA",
        "SENA",
        "CEET",
        "GICS",
      ],
      headerSubtitle: "Radar y Mapa de Trayectoria · Telecomunicaciones · SENA",
      radarTitle: "Radar Tecnológico — Telecomunicaciones CEET 2026-2036",
      radarSource:
        "Fuente: Elaboración propia basada en ejercicio VCyT CEET-GICS (2026). Metodología tipo Gartner Technology Radar.",
      sidebarDescription:
        "Aplicación web interactiva de vigilancia científico-tecnológica para el área de telecomunicaciones del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET) — SENA.",
      mobileIntro: "Vigilancia científico-tecnológica — Telecomunicaciones CEET 2026-2036",
      helpDescription: "Conceptos clave de la Plataforma de Vigilancia Tecnológica CEET",
      helpTrajectoryScope: "evolución de capacidades del CEET en el tiempo",
      aboutIntro:
        "Plataforma de vigilancia científico-tecnológica del área de Telecomunicaciones del CEET — SENA. Integra el Radar Tecnológico (madurez y adopción de tecnologías) y el Mapa de Trayectoria Tecnológica (evolución de capacidades del centro en el tiempo), para el horizonte 2026-2036.",
      updated: "Diciembre 2026",
      trajectoryIntroTitle: "Mapa de Trayectoria Tecnológica del área de Telecomunicaciones",
      trajectoryIntroText:
        "Esta visualización proyecta en el tiempo (2026–2036) la evolución de las capacidades del área de Telecomunicaciones del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET). Es un producto del ejercicio de Vigilancia Científico-Tecnológica y de la prospectiva tecnológica del Centro: organiza, por direccionador estratégico y horizonte de adopción, las tecnologías, la infraestructura, el talento, los proyectos de I+D+i y las alianzas que el área requiere para anticipar el cambio tecnológico, cerrar brechas de formación y orientar las decisiones estratégicas hacia una oferta formativa pertinente y a la vanguardia del sector.",
    },
  },
};
