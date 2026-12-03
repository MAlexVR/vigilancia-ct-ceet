import { describe, expect, it } from "vitest";
import { electricidad } from "./electricidad";

describe("Electricidad recommended actions", () => {
  it("keeps the source app's four actions verbatim", () => {
    expect(electricidad.content.radar.rings.map((ring) => ring.recommendedAction)).toEqual([
      "Implementación inmediata: actualización curricular, adquisición de equipos y capacitación a instructores prioritaria.",
      "Programa piloto: desarrollar laboratorios de práctica, incluir en certificaciones y formar instructores.",
      "Fase de investigación: incorporar en contenidos teóricos, monitorear evolución y establecer alianzas académicas.",
      "Vigilancia activa: seguimiento semestral, participar en eventos y documentar avances del ecosistema.",
    ]);
  });
});

const SOURCE_RINGS = [
  ["adopt", "ADOPTAR", 110, "TRL 7-9"],
  ["trial", "PROBAR", 210, "TRL 7-8"],
  ["assess", "EVALUAR", 305, "TRL 6-7"],
  ["monitor", "MONITOREAR", 400, "TRL 1-3"],
];

const SOURCE_DRIVERS = [
  ["D1", "Transición Energética Hacia Sistemas Sostenibles"],
  ["D2", "Automatización de Redes Hacia la Transición Digital"],
  ["D3", "Flexibilidad de Red con Nuevos Modelos Operativos"],
  ["D4", "Electrificación Digital Descentralizada con Gobernanza de Datos"],
  ["D5", "Ecosistema Normativo"],
];

const SOURCE_LINES = [
  ["L01", "Microrredes Inteligentes (Microgrids)", 0, 1, 8, "Corto (1-3 años)"],
  ["L02", "Sistemas de Almacenamiento de Energía (BESS)", 0, 0, 9, "Corto (1-3 años)"],
  ["L03", "Integración de Recursos Energéticos Distribuidos (DER)", 0, 1, 8, "Corto-mediano (2025-2030)"],
  ["L04", "Generación de Energía Comunitaria", 0, 1, 7, "Medio (2-5 años)"],
  ["L05", "Sistemas Híbridos de Generación", 0, 1, 8, "Corto (1-3 años)"],
  ["L06", "Infraestructura de Medición Avanzada (AMI)", 1, 0, 9, "Corto (1-3 años)"],
  ["L07", "Sistemas SCADA y DMS Avanzados", 1, 0, 9, "Corto (1-3 años)"],
  ["L08", "Automatización y Autocuración (Self-healing)", 1, 1, 8, "Corto-mediano (2-5 años)"],
  ["L09", "Gemelos Digitales (Digital Twins)", 1, 2, 6, "Medio (2-5 años)"],
  ["L10", "Plantas de Energía Virtuales (VPP)", 2, 1, 8, "Corto (1-3 años)"],
  ["L11", "Sistemas de Gestión de Recursos Distribuidos (DERMS)", 2, 1, 8, "Corto (1-3 años)"],
  ["L12", "Programas de Respuesta a la Demanda (Demand Response)", 2, 0, 9, "Corto (1-3 años)"],
  ["L13", "Tecnologías Vehículo-a-Red (V2G / V2X)", 3, 1, 7, "Corto-mediano (2025-2030)"],
  ["L14", "Infraestructura de Carga Inteligente", 3, 1, 8, "Corto (1-3 años)"],
  ["L15", "Sistemas de Gestión de Energía en Edificios (BEMS)", 3, 1, 8, "Corto (1-3 años)"],
  ["L16", "Domótica y Hogares Inteligentes", 3, 0, 9, "Corto (1-3 años)"],
  ["L17", "Monitoreo No Intrusivo de Cargas (NILM)", 3, 1, 8, "Corto (1-3 años)"],
  ["L18", "Gobernanza y Privacidad de Datos", 4, 2, 7, "Medio (2-5 años)"],
];

const SOURCE_TRAJECTORY_IDS = [
  ...Array.from({ length: 18 }, (_, index) => `tech-L${String(index + 1).padStart(2, "0")}`),
  "d1-l2-microrred-solar-bess",
  "d1-l2-kit-fv-on-grid-bess",
  "d1-l3-capacitacion-fv-bess",
  "d1-l3-proyecto-microrred-sennova",
  "d1-l3-actualizacion-gestion-energia-der",
  "d1-l3-capacitacion-microrredes-schneider",
  "d1-l3-formacion-h2-geotermia",
  "d1-l3-proteccion-adaptativa-microrredes",
  "d1-l3-energia-comunitaria-cooperativas",
  "d1-l4-schneider-electric",
  "d1-l4-fronius-sma-huawei",
  "d1-l4-sel-university",
  "d1-l4-unal",
  "d2-l2-kit-ami-medidores",
  "d2-l2-laboratorio-iec61850",
  "d2-l2-plataforma-scada-dms",
  "d2-l3-capacitacion-ami-dlms",
  "d2-l3-actualizacion-electricidad-industrial",
  "d2-l3-actualizacion-redes-aereas-iot",
  "d2-l3-proyecto-iec61850-sennova",
  "d2-l4-enel-colombia",
  "d2-l4-xm",
  "d2-l4-abb-ability",
  "d3-l2-kit-iot-sensorizacion-red",
  "d3-l2-servidor-openadr",
  "d3-l3-actualizacion-supervision-redes",
  "d3-l3-proyecto-vpp-sennova",
  "d3-l3-modulo-dr-agregacion-der",
  "d3-l3-mercados-transactiva-p2p",
  "d3-l3-coordinacion-tso-dso",
  "d3-l4-unal-paas",
  "d3-l4-xm-mercados",
  "d3-l4-openadr-alliance",
  "d4-l2-laboratorio-simulacion-ml",
  "d4-l2-licencias-digsilent-powerfactory",
  "d4-l2-cargador-ac-nivel2-ocpp",
  "d4-l3-curso-analitica-gemelo-digital",
  "d4-l3-modulo-mantenimiento-predictivo",
  "d4-l3-capacitacion-bems-ia",
  "d4-l3-domotica-hogares-inteligentes",
  "d4-l3-nilm-monitoreo-cargas",
  "d4-l4-uis-gisel",
  "d4-l4-siemens-energy",
  "d4-l4-unal-ia-aplicada",
  "d5-l2-laboratorio-ciberseguridad-ot",
  "d5-l2-modulo-gobernanza-datos-energeticos",
  "d5-l3-proyecto-gobernanza-ciberseguridad-ot",
  "d5-l3-capacitacion-ciberseguridad-ot",
  "d5-l3-capacitacion-gobernanza-datos",
  "d5-l3-interoperabilidad-estandares",
  "d5-l3-regulacion-basada-desempeno",
  "d5-l3-precios-dinamicos-mrv",
  "d5-l4-cidet",
  "d5-l4-unal-regulatorio",
  "d5-l4-cigre-colombia",
  "d5-l4-ieee-pes-colombia",
];

describe("electricidad source parity", () => {
  it("preserves every source ring and its TRL range", () => {
    expect(
      electricidad.content.radar.rings.map((ring) => [ring.id, ring.label, ring.radius, ring.trl]),
    ).toEqual(SOURCE_RINGS);
  });

  it("preserves every source driver", () => {
    expect(electricidad.content.radar.sectors.map((sector) => [sector.id, sector.label])).toEqual(
      SOURCE_DRIVERS,
    );
    expect(electricidad.content.trajectory.config.drivers.map((driver) => driver.key)).toEqual(
      SOURCE_DRIVERS.map(([id]) => id),
    );
  });

  it("preserves every radar line, ring, driver, TRL and per-line horizon", () => {
    expect(
      electricidad.content.radar.technologies.map((line) => [
        line.code,
        line.name,
        line.sector,
        line.ring,
        line.trl,
        line.horizon,
      ]),
    ).toEqual(SOURCE_LINES);
  });

  it("preserves every trajectory item", () => {
    const items = electricidad.content.trajectory.build().items;
    expect(items.map((item) => item.id)).toEqual(SOURCE_TRAJECTORY_IDS);
    expect(new Set(items.map((item) => item.id)).size).toBe(SOURCE_TRAJECTORY_IDS.length);
  });

  it("uses the corrected horizon in titles without changing line horizons", () => {
    expect(electricidad.content.horizon).toBe("2026-2036");
    expect(electricidad.content.texts.radarTitle).toContain("2026-2036");
    expect(electricidad.content.texts.headerSubtitle).toContain("2026-2036");
    expect(electricidad.content.radar.schema.title).toContain("2026-2036");
    expect(electricidad.content.radar.technologies.some((line) => line.horizon.includes("2025-2030"))).toBe(true);
  });
});
