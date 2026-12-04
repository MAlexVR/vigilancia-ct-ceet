import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { validateSchema } from "@/core/validation";
import { teleinformatica } from "./teleinformatica";

const sources = resolve("../vigilancia-teleinformatica");
function readSource(area: string, file: string) {
  return JSON.parse(readFileSync(resolve(
    sources, `plan-tecnologico-teleinformatica-${area}/src/config/radars/${file}.json`,
  ), "utf8"));
}

// The only authorized differences from the sources: AI models and assistants are described as concepts.
const CONCEPTS: [string, string][] = [
  ["Large Language Models (LLMs) de propósito general (GPT-5, Claude 4, Gemini 2, Llama 4)", "Large Language Models (LLMs) de propósito general"],
  ["Small Language Models (SLMs) para edge/on-device (Phi-3, Gemma, Mistral 7B)", "Small Language Models (SLMs) para edge/on-device"],
  ["Domain-Specific Language Models (finanzas: BloombergGPT; salud: Med-PaLM 2; legal: Harvey)", "Domain-Specific Language Models (finanzas, salud, legal)"],
  ["Modelos multimodales (texto–imagen–audio–video): Sora, Veo, GPT-4o", "Modelos multimodales (texto–imagen–audio–video)"],
  ["Conversational Analytics / NL-to-SQL: Microsoft Copilot, Tableau AI, Gemini en Looker", "Conversational Analytics / NL-to-SQL: asistentes analíticos integrados en plataformas de BI"],
  ["AI pair programming: GitHub Copilot, Cursor, Windsurf, Codeium", "AI pair programming: asistentes de programación con IA en el entorno de desarrollo"],
  ["Agent-mode coding: GitHub Copilot Agent Mode (feb-2025), Devin (Cognition)", "Agent-mode coding: agentes de programación autónomos"],
  ["Code LLMs especializados: Code Llama, DeepSeek-Coder, StarCoder", "Code LLMs especializados en generación de código"],
  ["Claude 4 Opus alcanza ~72% (2025) vs. ~2% de GPT-4 (2023)", "los modelos líderes alcanzan ~72% (2025) vs. ~2% en 2023"],
  ["(arXiv:2107.03374, base de Codex, 2500+ citas)", "(arXiv:2107.03374, 2500+ citas)"],
  ["Stack: VS Code + Copilot, Cursor, revisión de PR asistida.", "Stack: editor de código con asistentes de IA y revisión de PR asistida."],
  ["AI SecOps y agentes de ciberseguridad autónomos (Microsoft Security Copilot, CrowdStrike Charlotte AI)", "AI SecOps y agentes de ciberseguridad autónomos"],
];
const asConcepts = (text: string) => CONCEPTS.reduce((value, [from, to]) => value.replaceAll(from, to), text);

describe.skipIf(!existsSync(sources))("Teleinformática source parity", () => {
  it("consolidates both radars without changing drivers, line content, phases or TRL", () => {
    const { schema, sectorAngle } = teleinformatica.content.radar;
    expect(validateSchema(schema).valid).toBe(true);
    const software = readSource("software", "database");
    const digital = readSource("contenidos-dig", "database");
    const phases: Record<string, string> = {
      ADOPTAR: "adopt", PROBAR: "trial", EVALUAR: "assess", MONITOREAR: "monitor",
    };

    expect(sectorAngle).toBe(60);
    expect(schema.sectors.map(({ id, label, startAngle }) => [id, label, startAngle])).toEqual(
      [...software.direccionadores, ...digital.direccionadores].map((driver, index) => [
        `D${index + 1}`, driver.nombre, -120 + 60 * index,
      ]),
    );
    expect(schema.sectors[5].color).toBe("#6D4C41");
    expect(schema.rings.map(({ id, label, outerRadius }) => [id, label, outerRadius])).toEqual(
      software.anillos.map((ring: { id: string; nombre: string }, index: number) => [
        phases[ring.id], ring.nombre, 160 + 80 * index,
      ]),
    );
    expect(schema.items).toHaveLength(31);
    expect(new Set(schema.items.map(({ id }) => id)).size).toBe(31);

    for (const [index, line] of [...software.lineas, ...digital.lineas].entries()) {
      const code = `L${String(index + 1).padStart(2, "0")}`;
      const sublineIds: string[] = line.sublineas.map((sub: { id: string }) => sub.id);
      const item = schema.items[index];
      expect(item).toMatchObject({
        code,
        sectorId: index < 25 ? line.direccionador_id : "D6",
        name: line.nombre,
        ringId: phases[line.fase_adopcion],
        maturity: { scaleId: "trl", value: line.trl_valor },
        metadata: {
          trlRange: line.trl_rango,
          sublines: line.sublineas.map((sub: { nombre: string }) => asConcepts(sub.nombre)),
          sublineIds: sublineIds.map((id) => `S${code}${id.slice(-1)}`),
          tendencias: asConcepts(line.tendencias_evidencia),
          ...(index < 25 ? {} : {
            originalCode: line.id,
            originalDriver: line.direccionador_id,
            originalSublineIds: sublineIds,
            originalAreaId: line.area_id,
          }),
        },
      });
    }
  });
});

describe.skipIf(!existsSync(sources))("Teleinformática roadmap parity", () => {
  it("imports every roadmap item, counting identical D6 records once", () => {
    const { config, build } = teleinformatica.content.trajectory;
    const software = readSource("software", "mapa-trayectoria-tec-teleinformatica-software");
    const digital = readSource("contenidos-dig", "mapa-trayectoria-tec-contenidos-digitales");
    const layerKeys = ["L1", "L2", "L3", "L4"];
    const horizonKeys = ["ahora", "corto", "medio1", "medio2", "largo"];
    const { items } = build();
    type SourceItem = { capa: string; horizonte: string; title: string; trl: string | null; madurez: string | null };
    const project = (item: SourceItem) => ({
      layer: layerKeys[software.capas.findIndex((layer: { id: string }) => layer.id === item.capa)],
      horizon: horizonKeys[software.horizontes.findIndex((bucket: { id: string }) => bucket.id === item.horizonte)],
      title: item.title,
      trl: item.trl,
      maturity: item.madurez,
    });

    expect(items).toHaveLength(116);
    expect(new Set(items.map(({ id }) => id)).size).toBe(items.length);
    expect(config.drivers.map(({ key, label }) => [key, label])).toEqual(
      software.direccionadores.map((driver: { code: string; name: string }) => [driver.code, driver.name]),
    );
    expect(config.layers.map(({ key, label, color }) => ({ id: key, label, color }))).toEqual(
      software.capas.map((layer: { label: string; color: string }, i: number) => ({ ...layer, id: layerKeys[i] })),
    );
    expect(config.horizonBuckets.map(({ key, label, color }) => ({ id: key, label, color }))).toEqual(
      software.horizontes.map((bucket: { label: string; color: string }, i: number) => ({ ...bucket, id: horizonKeys[i] })),
    );
    for (const driver of software.direccionadores) {
      const records = items.filter((item) => item.driver === driver.code).map((item) => ({
        layer: item.layer, horizon: item.horizon, title: item.title,
        trl: item.metric?.value ?? null,
        maturity: item.maturity ?? null,
      }));
      expect(records).toEqual(driver.items.map(project));
      if (driver.code === "D6") {
        expect(records.map((item) => JSON.stringify(item)).sort()).toEqual(
          digital.direccionadores[0].items.map(project).map((item: unknown) => JSON.stringify(item)).sort(),
        );
      }
    }
  });

  it("preserves the map reference material and the separate radar TRL bands", () => {
    const { radar, trajectory, radarMaturityBands } = teleinformatica.content;
    const software = readSource("software", "mapa-trayectoria-tec-teleinformatica-software");
    const digital = readSource("contenidos-dig", "mapa-trayectoria-tec-contenidos-digitales");
    const { references } = trajectory.build();

    expect(references?.notes).toEqual([...new Set([...software.notas, ...digital.notas])]);
    expect(references?.glossary.map(({ term, definition }) => JSON.stringify([term, definition])).sort()).toEqual(
      [...new Set([...software.glosario, ...digital.glosario].map(({ sigla, definicion }) => JSON.stringify([sigla, definicion])))].sort(),
    );
    expect(references?.sources).toEqual(
      [...software.fuentes, ...digital.fuentes].filter((source, index, all) =>
        all.findIndex((other) => other.text === source.text && other.url === source.url) === index),
    );
    expect(trajectory.config.maturityLegend).toEqual(software.madurez);
    expect(trajectory.config.maturityLegend).toEqual(digital.madurez);
    expect(radarMaturityBands?.map(({ min, max, color }) => [min, max, color])).toEqual([
      [1, 3, "#4FC3F7"], [4, 6, "#FFB74D"], [7, 9, "#66BB6A"],
    ]);
    expect(radar.rings.map(({ trl }) => trl)).toEqual(["TRL 8-9", "TRL 6-8", "TRL 5-7", "TRL 3-6"]);
  });
});
