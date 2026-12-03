import { describe, expect, it } from "vitest";
import { telecomunicaciones } from "./telecomunicaciones";

const SOURCE_RINGS = [
  ["adopt", "ADOPTAR", 110, "TRL 7-9"],
  ["trial", "PROBAR", 210, "TRL 5-7"],
  ["assess", "EVALUAR", 305, "TRL 3-5"],
  ["monitor", "MONITOREAR", 400, "TRL 1-3"],
];

const SOURCE_DRIVERS = [
  ["D1", "Inteligencia Nativa y Redes Autónomas"],
  ["D2", "Conectividad Extrema y Convergente"],
  ["D3", "Arquitectura de Red Desagregada y Plataformas"],
  ["D4", "Monetización de Capacidades de Red"],
  ["D5", "Seguridad, Resiliencia y Sostenibilidad"],
];

const SOURCE_LINES = [
  ["L04", "Machine Learning / Deep Learning para Optimización", 0, 0, 8, "Corto (1-2 años)"],
  ["L02", "Redes Autónomas / Zero-Touch (Niveles L0-L5)", 0, 1, 6, "Medio (2-4 años)"],
  ["L01", "IA Generativa / LLM para Telecomunicaciones", 0, 1, 4, "Medio (2-4 años)"],
  ["L03", "Gemelo Digital de Red (Network Digital Twin)", 0, 2, 3, "Medio (3-5 años)"],
  ["L05", "Sensado Integrado y Comunicaciones (ISAC)", 0, 3, 2, "Largo (5-10 años)"],
  ["L06", "5G-Advanced (3GPP Releases 18-19)", 1, 0, 8, "Corto (1-2 años)"],
  ["L09", "Acceso Fijo Inalámbrico (FWA)", 1, 0, 7, "Corto (1-2 años)"],
  ["L10", "Redes Ópticas Avanzadas (F5G/F6G)", 1, 1, 6, "Medio (2-4 años)"],
  ["L08", "Redes No Terrestres (NTN) / Constelaciones LEO", 1, 1, 5, "Medio (2-4 años)"],
  ["L07", "Tecnologías Habilitadoras 6G (THz, RIS, MIMO Extremo)", 1, 3, 2, "Largo (2030+)"],
  ["L12", "SDN/NFV y Redes Cloud-Native", 2, 0, 8, "Corto (1-2 años)"],
  ["L11", "Open RAN / Desagregación de la RAN", 2, 1, 6, "Medio (2-4 años)"],
  ["L13", "Edge Computing / MEC (Multi-Access Edge Computing)", 2, 1, 5, "Medio (2-3 años)"],
  ["L14", "Network Slicing End-to-End", 2, 2, 4, "Medio (3-5 años)"],
  ["L15", "Convergencia Red-Cómputo (Computing-Network Convergence)", 2, 3, 2, "Largo (5-8 años)"],
  ["L17", "Transformación Techco / Servicios B2B", 3, 1, 6, "Medio (2-4 años)"],
  ["L16", "APIs de Red / Network-as-a-Service (NaaS)", 3, 2, 4, "Medio (3-5 años)"],
  ["L19", "Inclusión Digital y Conectividad Universal", 3, 1, 5, "Continuo"],
  ["L20", "Comunicaciones Inmersivas (XR/Holográfico)", 3, 3, 2, "Largo (5-10 años)"],
  ["L21", "Ciberseguridad de Redes de Próxima Generación", 4, 1, 6, "Corto (1-2 años)"],
  ["L23", "Redes Verdes / Eficiencia Energética", 4, 1, 4, "Medio (3-5 años)"],
  ["L22", "Criptografía Post-Cuántica (PQC)", 4, 2, 3, "Medio (3-5 años)"],
  ["L25", "Gobernanza de Datos / IA Responsable", 4, 2, 2, "Medio (2-5 años)"],
  ["L24", "Blockchain para Telecomunicaciones", 4, 3, 2, "Largo (5-8 años)"],
];

const SOURCE_TRAJECTORY_IDS = [
  "tech-L04", "tech-L02", "tech-L01", "tech-L03", "tech-L05",
  "tech-L06", "tech-L09", "tech-L10", "tech-L08", "tech-L07",
  "tech-L12", "tech-L11", "tech-L13", "tech-L14", "tech-L15",
  "tech-L17", "tech-L16", "tech-L19", "tech-L20", "tech-L21",
  "tech-L23", "tech-L22", "tech-L25", "tech-L24",
  "d1-l2-lab-aiops",
  "d1-l3-capacitacion-ia-ml",
  "d1-l3-python-ml-transversal",
  "d1-l3-proyecto-aiops-sennova",
  "d1-l3-actualizacion-curricular-gestion-redes",
  "d1-l4-nokia",
  "d1-l4-ericsson",
  "d1-l4-virginia-tech",
  "d1-l4-huawei",
  "d3-l2-lab-sdn-nfv",
  "d3-l2-lab-open-ran",
  "d3-l2-kit-sdr",
  "d3-l3-actualizacion-curricular-impl-redes",
  "d3-l3-proyecto-sdn-nfv-open-ran",
  "d3-l3-capacitacion-sdn-onf",
  "d3-l3-formacion-edge-mec",
  "d3-l3-formacion-network-slicing",
  "d3-l4-o-ran-alliance",
  "d3-l4-red-hat",
  "d3-l4-universidad-oulu",
  "d3-l4-u-andes",
  "d2-l2-lab-radiocomunicaciones-sdr",
  "d2-l2-lab-fibra-optica",
  "d2-l2-modulo-ntn-leo-conceptual",
  "d2-l3-capacitacion-5g-nokia-qualcomm",
  "d2-l3-actualizacion-curricular-gestion-redes-5g",
  "d2-l3-proyecto-5g-nr-sdr",
  "d2-l3-actualizacion-curricular-fwa",
  "d2-l4-qualcomm",
  "d2-l4-mintIC",
  "d2-l4-operadores-colombianos",
  "d2-l4-universidad-oulu",
  "d4-l2-entorno-desarrollo-apis",
  "d4-l3-formacion-transversal-python-apis",
  "d4-l3-proyecto-api-naas-semillero",
  "d4-l4-gsma",
  "d4-l4-ccit",
  "d4-l4-operadores-d4",
  "d5-l2-kit-ciberseguridad",
  "d5-l2-lab-ciberseguridad-avanzado",
  "d5-l2-entorno-pqc-gobernanza",
  "d5-l3-nuevo-programa-ciberseguridad",
  "d5-l3-capacitacion-ciberseguridad",
  "d5-l3-proyecto-cursos-ciberseguridad",
  "d5-l3-proyecto-gics-redes-verdes",
  "d5-l4-cisco",
  "d5-l4-fortinet",
  "d5-l4-palo-alto",
];

describe("telecomunicaciones source parity", () => {
  it("preserves every source ring and its TRL range", () => {
    expect(
      telecomunicaciones.content.radar.rings.map((ring) => [ring.id, ring.label, ring.radius, ring.trl]),
    ).toEqual(SOURCE_RINGS);
  });

  it("preserves every source driver", () => {
    expect(telecomunicaciones.content.radar.sectors.map((sector) => [sector.id, sector.label])).toEqual(
      SOURCE_DRIVERS,
    );
    expect(telecomunicaciones.content.trajectory.config.drivers.map((driver) => driver.key)).toEqual(
      SOURCE_DRIVERS.map(([id]) => id),
    );
  });

  it("preserves every radar line, ring, driver, TRL and per-line horizon", () => {
    expect(
      telecomunicaciones.content.radar.technologies.map((line) => [
        line.code,
        line.name,
        line.sector,
        line.ring,
        line.trl,
        line.horizon,
      ]),
    ).toEqual(SOURCE_LINES);
  });

  it("preserves the excluded source line", () => {
    expect(telecomunicaciones.content.radar.excluded).toEqual([
      {
        code: "L18",
        name: "Consolidación Sectorial (M&A)",
        sublines: [
          "SL18a. M&A global: fusiones y adquisiciones entre operadores",
          "SL18b. Regulación de concentración: políticas antimonopolio en telecomunicaciones",
        ],
        justification:
          "ESTABLE. Tema regulatorio y empresarial, no tecnológico. Olas de consolidación en Europa (Vodafone/Three UK) y Latam. No genera patentes. No requiere formación técnica específica en el CEET. IMPLICACIÓN CEET: No aplica para formación técnica.",
      },
    ]);
  });

  it("preserves every trajectory item", () => {
    const items = telecomunicaciones.content.trajectory.build().items;
    expect(items.map((item) => item.id)).toEqual(SOURCE_TRAJECTORY_IDS);
    expect(new Set(items.map((item) => item.id)).size).toBe(SOURCE_TRAJECTORY_IDS.length);
  });

  it("keeps the source horizon and titles", () => {
    expect(telecomunicaciones.content.horizon).toBe("2026-2036");
    expect(telecomunicaciones.content.texts.radarTitle).toBe(
      "Radar Tecnológico — Telecomunicaciones CEET 2026-2036",
    );
    expect(telecomunicaciones.content.radar.schema.title).toBe(
      "Radar Tecnológico — Telecomunicaciones CEET 2026-2036",
    );
  });
});
