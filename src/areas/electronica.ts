import { electronicaRadar } from "@/lib/radar-data";
import {
  electronicaConfig,
  buildElectronicaTrajectory,
} from "@/lib/trajectory-data.electronica";
import type { ReadyArea } from "./types";

export const electronica: ReadyArea = {
  id: "electronica",
  name: "Electrónica",
  accent: "#39a900",
  content: {
    horizon: "2026-2036",
    radar: electronicaRadar,
    trajectory: {
      config: electronicaConfig,
      build: buildElectronicaTrajectory,
      fileName: "Mapa_Trayectoria_CEET_Electronica",
    },
    radarFileName: "Radar_Tecnologico_CEET_Electronica_2026-2036",
    authors: [
      {
        title: "Autores:",
        lines: [
          "Ing. Óscar Andrés Pulido Casallas",
          "Ing. Diana Cristina Limas Ramirez",
          "Instructores — Área de Electrónica",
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
      metaTitle: "Radar Tecnológico — Electrónica CEET | SENA",
      metaDescription:
        "Radar interactivo de vigilancia científico-tecnológica del área de electrónica del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET) — SENA 2026-2036.",
      keywords: ["radar tecnológico", "electrónica", "vigilancia tecnológica", "IIoT", "microelectrónica", "IA", "SENA", "CEET", "GICS"],
      headerSubtitle: "Radar y Mapa de Trayectoria · Electrónica · SENA",
      radarTitle: "Radar Tecnológico — Electrónica CEET 2026-2036",
      radarSource:
        "Fuente: Elaboración propia basada en ejercicio VCyT CEET-GICS (2026). Metodología tipo Gartner Technology Radar.",
      sidebarDescription:
        "Aplicación web interactiva de vigilancia científico-tecnológica para el área de electrónica del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET) — SENA.",
      mobileIntro: "Vigilancia científico-tecnológica — Electrónica CEET 2026-2036",
      helpDescription: "Conceptos clave del Radar Tecnológico de Electrónica",
      helpTrajectoryScope: "evolución de capacidades del área de Electrónica del CEET en el tiempo",
      aboutIntro:
        "Herramienta web de vigilancia científico-tecnológica y prospectiva del área de electrónica. Visualiza la madurez y adopción de tecnologías clave para el horizonte 2026-2036, organizadas por nivel TRL y direccionadores estratégicos.",
      updated: "Diciembre 2026",
      trajectoryIntroTitle: "Mapa de Trayectoria Tecnológica del área de Electrónica",
      trajectoryIntroText: "Esta visualización proyecta en el tiempo (2026–2036) la evolución de las capacidades del área de Electrónica del Centro de Electricidad, Electrónica y Telecomunicaciones (CEET). Es un producto del ejercicio de Vigilancia Científico-Tecnológica y de la prospectiva tecnológica del Centro: organiza, por direccionador estratégico y horizonte de adopción, las tecnologías, la infraestructura, el talento, los proyectos de I+D+i y las alianzas que el área requiere para anticipar el cambio tecnológico, cerrar brechas de formación y orientar las decisiones estratégicas hacia una oferta formativa pertinente y a la vanguardia del sector.",
    },
  },
};
