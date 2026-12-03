# Vigilancia Científico-Tecnológica CEET (`vigilancia-ct-ceet`)

![Versión](https://img.shields.io/badge/versión-2.0.0-39A900?style=flat-square)
![SENA CEET](https://img.shields.io/badge/SENA-CEET-00324D?style=flat-square)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?style=flat-square&logo=vitest)
[![CI](https://github.com/MAlexVR/vigilancia-ct-ceet/actions/workflows/ci.yml/badge.svg)](https://github.com/MAlexVR/vigilancia-ct-ceet/actions/workflows/ci.yml)
[![Sitio](https://img.shields.io/badge/sitio-vigilancia--ct--ceet.vercel.app-black?style=flat-square&logo=vercel)](https://vigilancia-ct-ceet.vercel.app/)

Plataforma web unificada de vigilancia científico-tecnológica y prospectiva del **Centro de Electricidad, Electrónica y Telecomunicaciones (CEET)** del **Servicio Nacional de Aprendizaje (SENA)**, Regional Distrito Capital (Bogotá D.C., Colombia), desarrollada en el marco del Grupo de Investigación, Innovación y Producción Académica (**GICS**).

## Propósito

`vigilancia-ct-ceet` consolida en una única aplicación web las vigilancias de las cuatro áreas tecnológicas del CEET —**Electricidad**, **Electrónica**, **Telecomunicaciones** y **Teleinformática** (unificando Software y Contenidos Digitales)— sobre la base arquitectónica, visual y funcional del radar de Electrónica.

La plataforma apoya la planeación curricular, la prospectiva tecnológica y la toma de decisiones institucionales mediante dos herramientas complementarias por área:

1. **Radar Tecnológico:** visualización SVG interactiva de la madurez (escala TRL 1–9) y la fase de adopción de las líneas tecnológicas estratégicas.
2. **Mapa de Trayectoria Tecnológica:** matriz temporal por direccionador estratégico que proyecta la evolución de capacidades del centro en cuatro capas (**Tecnologías**, **Infraestructura**, **Talento & I+D+i** y **Alianzas**) a través de cinco horizontes.

## Áreas integradas

La aplicación unificada ofrece un selector estético de área desde la página principal y conserva la identidad institucional (encabezado, pie de página, favicon y modales). La página de inicio reúne la autoría global del proyecto, mientras que la vista de cada área presenta únicamente a sus autores y coautores correspondientes.

| Área | Slug de ruta | Horizonte | Direccionadores | Líneas en radar | Sublíneas / Exclusiones | Ítems en trayectoria |
| --- | --- | --- | --- | --- | --- | --- |
| **Electricidad** | `electricidad` | 2026–2036 | 5 (D1–D5) | 18 (L01–L18) | — | 74 |
| **Electrónica** | `electronica` | 2026–2036 | 4 (D1–D4) | 26 (L01–L26) | — | 79 |
| **Telecomunicaciones** | `telecomunicaciones` | 2026–2036 | 5 (D1–D5) | 24 graficadas (L01–L25) | 1 excluida (L18) | 72 |
| **Teleinformática** | `teleinformatica` | 2026–2036 | 6 (D1–D6) | 31 (L01–L31) | 124 sublíneas | 116 |

### 1. Electricidad (`2026–2036`)

En la integración se unifica el título del radar al horizonte **2026–2036** y sus datos pasan a consumirse desde el esquema JSON compartido (`public/data/ceet-electricidad.json`).

- **Direccionadores y líneas (5 direccionadores, 18 líneas L01–L18):**
  - **D1:** Transición Energética Hacia Sistemas Sostenibles (L01–L05 · 5 líneas)
  - **D2:** Automatización de Redes Hacia la Transición Digital (L06–L09 · 4 líneas)
  - **D3:** Flexibilidad de Red con Nuevos Modelos Operativos (L10–L12 · 3 líneas)
  - **D4:** Electrificación Digital Descentralizada con Gobernanza de Datos (L13–L17 · 5 líneas)
  - **D5:** Ecosistema Normativo (L18 · 1 línea)
- **Distribución por anillos:** 5 Adoptar, 11 Probar, 2 Evaluar, 0 Monitorear.
- **Mapa de Trayectoria (`src/lib/trajectory-data.electricidad.ts`):** 74 ítems (18 en L1, 12 en L2, 27 en L3, 17 en L4; D1: 18, D2: 14, D3: 13, D4: 16, D5: 13).
- **Autoría:**
  - **Autora:** Ing. Luz Mayerly Amaya Romero — Instructora — Área de Electricidad
  - **Coautor:** Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM. — Instructor G14 — Área de Telecomunicaciones

### 2. Electrónica (`2026–2036`)

Constituye la arquitectura de referencia de la plataforma integrada (`public/data/ceet-electronica.json`).

- **Direccionadores y líneas (4 direccionadores, 26 líneas L01–L26):**
  - **D1:** Diseño de dispositivos y sistemas electrónicos (L01–L08 · 8 líneas)
  - **D2:** Electrónica aplicada de alta confiabilidad (L09–L14 · 6 líneas)
  - **D3:** Automatización industrial avanzada, inteligente y sostenible (L15–L21 · 7 líneas)
  - **D4:** Electrónica de consumo masivo (L22–L26 · 5 líneas)
- **Distribución por anillos:** 11 Adoptar, 10 Probar, 4 Evaluar, 1 Monitorear.
- **Mapa de Trayectoria (`src/lib/trajectory-data.electronica.ts`):** 79 ítems (26 en L1, 20 en L2, 18 en L3, 15 en L4; D1: 21, D2: 15, D3: 28, D4: 15).
- **Autoría:**
  - **Autores:** Ing. Óscar Andrés Pulido Casallas; Ing. Diana Cristina Limas Ramirez — Instructores — Área de Electrónica
  - **Coautor:** Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM. — Instructor G14 — Área de Telecomunicaciones

### 3. Telecomunicaciones (`2026–2036`)

En la integración su horizonte se actualiza a **2026–2036** (`public/data/ceet-telecom.json`).

- **Direccionadores y líneas (5 direccionadores, 25 líneas identificadas L01–L25; 24 graficadas y 1 excluida — L18):**
  - **D1:** Inteligencia Nativa y Redes Autónomas (5 líneas)
  - **D2:** Conectividad Extrema y Convergente (5 líneas)
  - **D3:** Arquitectura de Red Desagregada y Plataformas (5 líneas)
  - **D4:** Monetización de Capacidades de Red (4 líneas)
  - **D5:** Seguridad, Resiliencia y Sostenibilidad (5 líneas)
- **Distribución por anillos:** 4 Adoptar, 10 Probar, 5 Evaluar, 5 Monitorear.
- **Mapa de Trayectoria (`src/lib/trajectory-data.telecomunicaciones.ts`):** 72 ítems (24 en L1, 11 en L2, 19 en L3, 18 en L4; D1: 14, D2: 16, D3: 17, D4: 10, D5: 15).
- **Autoría:**
  - **Autor:** Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM. — Instructor G14 — Área de Telecomunicaciones

### 4. Teleinformática (`2026–2036` — Software y Contenidos Digitales consolidados)

Consolida en un único radar y mapa de trayectoria (`public/data/ceet-teleinformatica.json`) los módulos previos de **Software** (D1–D5, líneas L01–L25, 100 sublíneas) y **Contenidos Digitales** (reasignado como **D6** con color `#6D4C41` para evitar colisión con D4, líneas **L26–L31** y sublíneas `SL26a–SL31d`, conservando los códigos originales `L01–L06` e IDs previos en metadatos sin alterar nombres, anillos, TRL ni textos de sublíneas).

- **Direccionadores y líneas (6 direccionadores, 31 líneas L01–L31, 124 sublíneas):**
  - **D1:** Aceleración de la Inteligencia Artificial (Superciclo IA) (L01–L05 · 5 líneas)
  - **D2:** Dato como Infraestructura Estratégica (L06–L10 · 5 líneas)
  - **D3:** Ingeniería de Software Aumentada por IA (L11–L15 · 5 líneas)
  - **D4:** Convergencia Ciberfísica y Aumento Humano (L16–L20 · 5 líneas)
  - **D5:** Confianza Digital, Soberanía y Gobernanza (L21–L25 · 5 líneas)
  - **D6:** Experiencias Inmersivas y Espaciales — área Realidad Extendida (XR) y Metaversos (L26–L31 · 6 líneas)
- **Distribución por anillos:** 6 Adoptar (5 Software + 1 Contenidos Digitales), 17 Probar (12 + 5), 6 Evaluar (6 + 0), 2 Monitorear (2 + 0).
- **Mapa de Trayectoria (`src/lib/trajectory-data.teleinformatica.ts`):** 116 ítems (39 en L1, 7 en L2, 30 en L3, 40 en L4; D1: 19, D2: 20, D3: 17, D4: 16, D5: 16, D6: 28). Los 28 ítems de D6 se importan una sola vez (evitando duplicación entre Software y Contenidos Digitales) y los datos adicionales del mapa (leyenda de madurez, notas, glosario y fuentes) se conservan como información opcional del área en `TrajectoryReferences`.
- **Autoría (según registro en modales de Software y Contenidos Digitales, listados como Autores):**
  - **Software:**
    - Ing. Víctor Claudio Vladimir Cortés Arévalo. Esp., Mg. — Instructor G20 — Área de Teleinformática (Arquitectura de Software · Vigilancia Tecnológica · Prospectiva Tecnológica · Diseño y elaboración del Radar Tecnológico)
    - Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM. — Instructor G14 — Área de Telecomunicaciones (Desarrollador Frontend · Diseño UX/UI (Arquitectura Base))
  - **Contenidos Digitales:**
    - Jhon Fernando Suárez Suárez. Esp., Mg. — Instructor G20 — Área de Teleinformática (Vigilancia Tecnológica · Prospectiva Tecnológica · Diseño y elaboración del Radar Tecnológico)
    - Ing. Víctor Claudio Vladimir Cortés Arévalo. Esp., Mg. — Instructor G20 — Área de Teleinformática (Arquitectura de Software · Vigilancia Tecnológica · Prospectiva Tecnológica · Diseño y elaboración del Radar Tecnológico)
    - Ing. Mauricio Alexander Vargas Rodríguez, MSc., MBA Esp. PM. — Instructor G14 — Área de Telecomunicaciones (Desarrollador Frontend · Diseño UX/UI (Arquitectura Base))

## Stack

Next.js 16.5 · React 19.3 · TypeScript 6 · Tailwind CSS 4.3 · Zod 4 · Vitest 5 · Playwright 1.65 · Storybook 11 · Node.js 24 (integración continua).

## Proyectos de origen

La aplicación integra las vigilancias publicadas en estos repositorios:

| Área | Repositorio |
|---|---|
| Electricidad | [![vigilancia-electricidad](https://img.shields.io/badge/repo-vigilancia--electricidad-FDC300?style=flat-square&logo=github)](https://github.com/MAlexVR/vigilancia-electricidad) |
| Electrónica | [![vigilancia-electronica](https://img.shields.io/badge/repo-vigilancia--electronica-14532D?style=flat-square&logo=github)](https://github.com/MAlexVR/vigilancia-electronica) |
| Telecomunicaciones | [![vigilancia-telecomunicaciones](https://img.shields.io/badge/repo-vigilancia--telecomunicaciones-00324D?style=flat-square&logo=github)](https://github.com/MAlexVR/vigilancia-telecomunicaciones) |
| Teleinformática (Software) | [![plan-tecnologico-teleinformatica-software](https://img.shields.io/badge/repo-plan--tecnologico--teleinformatica--software-71277A?style=flat-square&logo=github)](https://github.com/Software-Factory-SENA/plan-tecnologico-teleinformatica-software) |
| Teleinformática (Contenidos Digitales) | [![plan-tecnologico-teleinformatica-contenidos-dig](https://img.shields.io/badge/repo-plan--tecnologico--teleinformatica--contenidos--dig-71277A?style=flat-square&logo=github)](https://github.com/Software-Factory-SENA/plan-tecnologico-teleinformatica-contenidos-dig) |

## Rutas de la aplicación

- `/` — Página principal (`src/app/page.tsx`): presenta en qué consiste la vigilancia científico-tecnológica, el Radar Tecnológico y el Mapa de Trayectoria Tecnológica (a partir de la presentación institucional del ejercicio), junto con el selector estético de área (`AreaSelector`) y el modal consolidado con todos los autores (`AllAuthorsModal`).
- `/<area>` — Vista dedicada por área (`src/app/[area]/page.tsx`): acepta `electricidad`, `electronica`, `telecomunicaciones` y `teleinformatica`. Muestra el radar interactivo, la tabla de nomenclaturas, el detalle de cada tecnología y los modales del área (Ayuda, Acerca de con los autores/coautores del área y Mapa de Trayectoria Tecnológica). Si el parámetro no corresponde a un área registrada, se renderiza `AreaUnavailable`.
- `/embed?area=<area>` — Vista embebible para iframes (`src/app/embed/page.tsx`), parametrizada por el query param `area` y compatible con radares de cuatro a seis direccionadores.

## Características comunes

- **Identidad institucional unificada:** paleta SENA (`#39A900`, `#00324D`, `#F2F2F2`, `#333333`, `#FDC300`, `#50E5F9`), `Header` con escudo de semilleros, `Footer` CEET + GICS y `favicon.ico` único.
- **Visualización SVG interactiva del radar:** geometría pura (`src/core/geometry.ts`), zoom y paneo con ratón y gestos táctiles (`src/hooks/useZoomPan.ts`, `ZoomControls`), filtros dinámicos por direccionador y anillo (`FilterSidebar`, `MobileFilters`), leyenda (`RadarLegend`), panel de detalle (`TechDetail`) y tabla de nomenclaturas (`NomenclatureTable`).
- **Motor genérico del Mapa de Trayectoria:** componente data-agnóstico (`src/lib/trajectory/` y `src/components/trajectory/`) organizado en 4 capas × 5 horizontes (`ahora`, `corto`, `medio1`, `medio2`, `largo`), con selección por direccionador, detalle lateral (`TrajectoryDetail`), leyenda (`TrajectoryLegend`) y referencias opcionales del área (`TrajectoryReferences`).
- **Modales:** `AboutModal` (específico por área), `AllAuthorsModal` (en la página principal), `HelpModal` y `TrajectoryModal`.
- **Exportación:** generación de PNG y PDF (A4 horizontal) desde el radar y exportación a PDF del mapa de trayectoria (`src/core/export.ts`).
- **Arquitectura modular, i18n y accesibilidad:** núcleo tipado con validación Zod y store Zustand por instancia (`src/core/`), soporte de internacionalización (`I18nProvider`, `src/i18n.ts`, `src/i18n/request.ts`), interfaz adaptable entre escritorio (`RadarTemplate`) y móvil (`MobileLayout`), y suite de pruebas con Vitest y Playwright.

## Estructura del proyecto

```text
public/
└── data/
    ├── ceet-electricidad.json
    ├── ceet-electronica.json
    ├── ceet-telecom.json
    └── ceet-teleinformatica.json
src/
├── app/
│   ├── [area]/page.tsx
│   ├── embed/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── areas/
│   ├── context.tsx
│   ├── electricidad.ts
│   ├── electronica.ts
│   ├── registry.ts
│   ├── telecomunicaciones.ts
│   ├── teleinformatica.ts
│   └── types.ts
├── components/
│   ├── area/
│   │   ├── AreaRadar.tsx
│   │   ├── AreaSelector.tsx
│   │   └── AreaUnavailable.tsx
│   ├── home/
│   │   ├── AllAuthorsModal.tsx
│   │   └── HomeView.tsx
│   ├── molecules/
│   │   ├── AboutModal.tsx
│   │   ├── FilterSidebar.tsx
│   │   ├── HelpModal.tsx
│   │   ├── MobileFilters.tsx
│   │   ├── TrajectoryModal.tsx
│   │   └── ZoomControls.tsx
│   ├── organisms/
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── NomenclatureTable.tsx
│   │   ├── RadarChart.tsx
│   │   ├── RadarLegend.tsx
│   │   └── TechDetail.tsx
│   ├── providers/
│   │   └── I18nProvider.tsx
│   ├── radar/
│   │   ├── RadarComposed.tsx
│   │   └── RadarProvider.tsx
│   ├── templates/
│   │   ├── MobileLayout.tsx
│   │   └── RadarTemplate.tsx
│   └── trajectory/
│       ├── index.ts
│       ├── TrajectoryDetail.tsx
│       ├── TrajectoryLane.tsx
│       ├── TrajectoryLegend.tsx
│       ├── TrajectoryMap.tsx
│       ├── TrajectoryNode.tsx
│       ├── TrajectoryProvider.tsx
│       └── TrajectoryReferences.tsx
├── content/
│   └── home.ts
├── core/
│   ├── errors.ts
│   ├── events.ts
│   ├── export.ts
│   ├── filters.ts
│   ├── geometry.ts
│   ├── hooks.ts
│   ├── index.ts
│   ├── store.tsx
│   ├── types.ts
│   ├── validation.ts
│   ├── maturity/
│   │   └── index.ts
│   └── migrations/
│       └── index.ts
├── hooks/
│   └── useZoomPan.ts
├── i18n/
│   └── request.ts
├── i18n.ts
├── lib/
│   ├── i18n.ts
│   ├── radar-data.ts
│   ├── utils.ts
│   ├── version.ts
│   ├── trajectory/
│   │   ├── config.ts
│   │   ├── index.ts
│   │   ├── layout.ts
│   │   └── types.ts
│   ├── trajectory-data.electricidad.ts
│   ├── trajectory-data.electronica.ts
│   ├── trajectory-data.telecomunicaciones.ts
│   └── trajectory-data.teleinformatica.ts
├── test/
│   └── setup.ts
└── types/
    └── radar.ts
```

Adicionalmente, se incluyen `scripts/` (utilidades de datos y de disposición de etiquetas) y `tools/ingest-xlsx/`.

## Cómo agregar o actualizar un área

1. **Datos del radar (`public/data/ceet-<area>.json`):** generar o actualizar el archivo JSON siguiendo el esquema `RadarSchema` definido en `src/core/types.ts` y validado por `src/core/validation.ts`. Para fuentes en Excel se dispone de `npm run data:build` (`tools/ingest-xlsx/src/index.ts`), `npm run data:validate` (`scripts/validate-data.ts`) y `npm run data:sync` (`scripts/sync-electronica-sheet.ts` para Electrónica).
2. **Datos del mapa de trayectoria (`src/lib/trajectory-data.<area>.ts`):** implementar o actualizar el adaptador que expone `TrajectoryConfig` y `TrajectoryDataset` conforme a `src/lib/trajectory/types.ts` y `src/lib/trajectory/config.ts`. Si el área incluye información complementaria (leyenda de madurez, notas, glosario o fuentes), mantenerla como datos opcionales del área para su renderizado en `TrajectoryReferences`.
3. **Configuración y registro (`src/areas/<area>.ts` y `src/areas/registry.ts`):** definir la ficha del área según `src/areas/types.ts` (slug, nombre, horizonte, autores/coautores y enlaces a sus datos de radar y trayectoria) y registrarla en `src/areas/registry.ts`. Una vez registrada, quedan habilitadas su tarjeta en `AreaSelector`, la ruta `/<area>` y la vista `/embed?area=<area>`.
4. **Verificación:** si corresponde, actualizar el contenido introductorio en `src/content/home.ts` y ejecutar `npm run data:validate`, `npm run lint`, `npm test` y `npm run build`.

## Comandos

Instalación: `npm ci`. Comandos definidos en `package.json`:

```bash
npm run dev              # Servidor de desarrollo con Webpack (next dev --webpack)
npm run dev:turbo        # Servidor de desarrollo con Turbopack (next dev --turbopack)
npm run build            # Compilación de producción (next build)
npm run start            # Servidor de producción (next start)
npm run lint             # Verificación de tipos TypeScript (tsc --noEmit)
npm test                 # Ejecución de pruebas unitarias y de componentes (vitest)
npm run test:ui          # Interfaz visual de pruebas (vitest --ui)
npm run test:e2e         # Pruebas de extremo a extremo (playwright test)
npm run data:build       # Ingesta XLSX → JSON (tsx tools/ingest-xlsx/src/index.ts)
npm run data:validate    # Validación de datasets JSON (tsx scripts/validate-data.ts)
npm run data:sync        # Sincronización de hoja de Electrónica (tsx scripts/sync-electronica-sheet.ts)
npm run api:extract      # Extracción de API pública (tsc -p tsconfig.build.json && api-extractor run --local)
npm run storybook        # Servidor de Storybook en el puerto 6006 (storybook dev -p 6006)
npm run build-storybook  # Compilación estática de Storybook (storybook build)
```

## Historial de versiones

- **Aplicativo integrado `v2.0.0`** (3 de diciembre de 2026): integración de las cuatro vigilancias, página principal, selector de área y modal de autores. El historial siguiente corresponde a las aplicaciones de origen.

### Por área

- **Electrónica:**
  - `v1.0.0` (2026): Radar SVG interactivo inicial (25 tecnologías), zoom/pan, filtros y exportación PNG/PDF.
  - `v1.1.0` (2026): Integración del motor genérico del Mapa de Trayectoria (capa L1) y modal con exportación a PDF.
  - `v1.2.0` – `v1.3.1` (octubre de 2026): Alineación al Excel FINAL (24 tecnologías, L01–L24), etiquetas cortas anti-solape e incorporación de capas L2–L4 desde el informe.
  - `v1.4.0` – `v1.4.1` (diciembre de 2026): Adopción del informe V5.8 (4 direccionadores D1–D4 y 26 líneas L01–L26), valores TRL explícitos y texto completo con nombres oficiales de programas en los nodos de trayectoria.
- **Electricidad:**
  - `v1.0.0` (2026): Migración inicial del dominio con 18 tecnologías (L01–L18) y 5 direccionadores (D1–D5).
  - `v1.1.0` (2026): Incorporación del motor genérico del Mapa de Trayectoria Tecnológica y modales duales.
  - `v1.2.0` (2026): Ampliación de cobertura del mapa con ítems del informe de vigilancia y fuentes primarias colombianas. En la integración se corrige el título al horizonte 2026–2036 y se adopta `ceet-electricidad.json`.
- **Telecomunicaciones:**
  - `v1.0.0` (2025): Radar SVG interactivo inicial con 24 tecnologías, filtros y exportación PNG/PDF.
  - `v2.0.0` – `v2.1.0` (2026): Rediseño UX/UI en Next.js 16 / React 19 / Tailwind CSS v4 y preparación arquitectónica v5.
  - `v2.2.0` – `v2.3.0` (2026): Integración del Mapa de Trayectoria (motor genérico + dataset del informe de vigilancia) y ampliación de cobertura en L2–L4 hasta 72 ítems totales, manteniendo el horizonte 2025–2035.
- **Teleinformática:**
  - `v2.0.0` (2026, aplicaciones independientes de Software y Contenidos Digitales): Rediseño en Next.js 16 / React 19 / Tailwind CSS v4 sobre adaptador propio (`database.json`) con 25 líneas en Software (D1–D5) y 6 líneas en Contenidos Digitales (etiquetado originalmente como D2).
  - **Consolidación en `vigilancia-ct-ceet` (2026):** Unificación bajo un solo esquema compartido (`ceet-teleinformatica.json` y `trajectory-data.teleinformatica.ts`), integrando Contenidos Digitales como D6 (L26–L31, color `#6D4C41`) y conservando los 116 ítems únicos de trayectoria.

## Uso de inteligencia artificial en el ejercicio investigativo

La integración de las vigilancias forma parte del ejercicio investigativo del CEET y se desarrolló con varios agentes de inteligencia artificial basados en modelos de frontera, coordinados en un repositorio compartido mediante estructura de desglose del trabajo (WBS), *backlog* con dependencias, reserva exclusiva de tareas y registro de resultados. Los agentes que lo tenían disponible utilizaron Engram como memoria complementaria.

| Herramienta | Modelo | Participación |
|---|---|---|
| Claude Code (orquestador y subagentes) | Claude Sonnet 5.5 | Análisis de las aplicaciones de origen, estructura multiárea, página principal, disposición de etiquetas, integración y pruebas |
| OpenAI Codex | gpt-6.2-sol (esfuerzo medio) | Consolidación de Teleinformática (radar y mapas) y verificación independiente |
| Kimi | k3.1-pro | Migración de Electricidad y Telecomunicaciones |
| Google Antigravity | gemini-4-hydrogen-high | Contenido y diseño de la página principal, cotejo con la presentación fuente, README y revisión de redacción |

## Declaración de uso de inteligencia artificial

En atención a los lineamientos de transparencia y trazabilidad de la política institucional de inteligencia artificial del SENA (GTI-POL-001):

- **Contexto:** las herramientas de IA se usan en el marco de una investigación.
- **Uso:** las herramientas mencionadas se emplearon como apoyo en el análisis, la escritura de código, la adaptación de datos, las pruebas, el diseño de la interfaz y la redacción. El contenido de la página principal se redactó con apoyo de IA a partir de una presentación del Centro.
- **Insumos:** los agentes procesaron el código de las aplicaciones de origen, los informes y la presentación del ejercicio de vigilancia, los cuales incluyen nombres y cargos de sus autores.
- **Verificación técnica:** verificación de tipos, pruebas automatizadas, pruebas de paridad frente a las aplicaciones de origen y revisión visual.
- **Alcance:** el aplicativo publicado no ejecuta modelos de inteligencia artificial ni toma decisiones automatizadas.

## Validación humana

- **Revisión de los autores:** los autores de cada vigilancia revisaron los contenidos y asumen la responsabilidad sobre ellos.
- **Validación por expertos:** se aplica la metodología del proyecto SENA Delphi del CEET, un método Delphi modificado de dos rondas con expertos internos (instructores del Centro) y externos (empresa y gremios, academia y centros de investigación, sector público y regulador, y observatorios). La competencia de cada experto se describe mediante el coeficiente K = (Kc + Ka)/2. Los criterios se definen antes de recolectar los datos: hay consenso cuando el rango intercuartílico es menor o igual a 1 y al menos el 70 % de las respuestas se concentra en dos categorías adyacentes.
- **Reporte de errores:** cualquier error o incidente atribuible al uso de IA puede reportarse mediante los *issues* del repositorio.

---

© 2026 SENA — Servicio Nacional de Aprendizaje · Centro de Electricidad, Electrónica y Telecomunicaciones (CEET) · Grupo de Investigación GICS.

