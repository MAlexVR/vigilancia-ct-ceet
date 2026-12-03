"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, CheckCircle2, Compass, Layers, Users } from "lucide-react";
import { AREAS, isReady } from "@/areas/registry";
import { homeContent } from "@/content/home";
import { AllAuthorsModal } from "./AllAuthorsModal";

const RING_COLORS = ["#39a900", "#00324d", "#F57F17", "#6b7280"];

const TRAJECTORY_LAYERS = [
  { label: "Tecnologías", color: "#39a900", y: 14, nodes: [176, 266, 362] },
  { label: "Infraestructura", color: "#00324d", y: 56, nodes: [158, 248, 338] },
  { label: "Talento e I+D+i", color: "#F57F17", y: 98, nodes: [148, 224, 314] },
  { label: "Alianzas", color: "#6b7280", y: 140, nodes: [142, 206, 294] },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-5">
      <h2 className="text-xl md:text-2xl font-bold text-sena-blue border-b-2 border-sena-green/40 pb-2">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-3">
      {items.map((text) => (
        <p key={text} className="text-sm md:text-base text-sena-gray-dark leading-relaxed">
          {text}
        </p>
      ))}
    </div>
  );
}

function RadarRingsIllustration() {
  const rings = [
    { r: 122, color: RING_COLORS[3], opacity: 0.06, label: "TRL 1–2", y: 35 },
    { r: 93, color: RING_COLORS[2], opacity: 0.07, label: "TRL 3–4", y: 64 },
    { r: 64, color: RING_COLORS[1], opacity: 0.08, label: "TRL 5–6", y: 93 },
    { r: 35, color: RING_COLORS[0], opacity: 0.12, label: "TRL 7–9", y: 143 },
  ];

  const blips = [
    { cx: 124, cy: 152, color: RING_COLORS[0] },
    { cx: 156, cy: 154, color: RING_COLORS[0] },
    { cx: 96, cy: 124, color: RING_COLORS[1] },
    { cx: 184, cy: 124, color: RING_COLORS[1] },
    { cx: 114, cy: 182, color: RING_COLORS[1] },
    { cx: 170, cy: 178, color: RING_COLORS[1] },
    { cx: 68, cy: 112, color: RING_COLORS[2] },
    { cx: 208, cy: 108, color: RING_COLORS[2] },
    { cx: 86, cy: 194, color: RING_COLORS[2] },
    { cx: 198, cy: 190, color: RING_COLORS[2] },
    { cx: 44, cy: 96, color: RING_COLORS[3] },
    { cx: 232, cy: 92, color: RING_COLORS[3] },
    { cx: 62, cy: 212, color: RING_COLORS[3] },
    { cx: 222, cy: 206, color: RING_COLORS[3] },
  ];

  return (
    <svg
      viewBox="0 0 280 280"
      role="img"
      aria-label="Ilustración esquemática de los cuatro anillos del radar tecnológico"
      className="w-full max-w-[240px] mx-auto h-auto"
    >
      {rings.map((ring) => (
        <circle
          key={ring.label}
          cx={140}
          cy={140}
          r={ring.r}
          fill={ring.color}
          fillOpacity={ring.opacity}
          stroke={ring.color}
          strokeWidth={1.75}
          strokeOpacity={0.75}
        />
      ))}

      <line
        x1={140}
        y1={12}
        x2={140}
        y2={268}
        stroke="#00324d"
        strokeOpacity={0.18}
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      <line
        x1={12}
        y1={140}
        x2={268}
        y2={140}
        stroke="#00324d"
        strokeOpacity={0.18}
        strokeWidth={1}
        strokeDasharray="3 3"
      />

      {blips.map((blip, idx) => (
        <circle
          key={idx}
          cx={blip.cx}
          cy={blip.cy}
          r={4.5}
          fill={blip.color}
          stroke="#ffffff"
          strokeWidth={1.5}
        />
      ))}

      {rings.map((ring) => (
        <g key={ring.label}>
          <rect
            x={116}
            y={ring.y - 10}
            width={48}
            height={14}
            rx={4}
            fill="#ffffff"
            fillOpacity={0.9}
          />
          <text
            x={140}
            y={ring.y}
            textAnchor="middle"
            fontSize={9.5}
            fontWeight={700}
            fill={ring.color}
          >
            {ring.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function TrajectoryIllustration() {
  const horizons = [128, 224, 320, 416];

  return (
    <svg
      viewBox="0 0 440 220"
      role="img"
      aria-label="Ilustración esquemática del Mapa de Trayectoria Tecnológica en cuatro capas sobre horizontes temporales"
      className="w-full h-auto"
    >
      {horizons.map((x) => (
        <line
          key={x}
          x1={x}
          y1={10}
          x2={x}
          y2={178}
          stroke="#00324d"
          strokeOpacity={0.12}
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      ))}

      {TRAJECTORY_LAYERS.map((layer) => (
        <g key={layer.label}>
          <rect
            x={120}
            y={layer.y}
            width={306}
            height={34}
            rx={7}
            fill={layer.color}
            fillOpacity={0.08}
            stroke={layer.color}
            strokeOpacity={0.28}
            strokeWidth={1}
          />
          <rect
            x={6}
            y={layer.y + 4}
            width={106}
            height={26}
            rx={6}
            fill="#ffffff"
            stroke={layer.color}
            strokeOpacity={0.35}
            strokeWidth={1}
          />
          <circle cx={17} cy={layer.y + 17} r={3.5} fill={layer.color} />
          <text
            x={25}
            y={layer.y + 20.5}
            fontSize={10}
            fontWeight={700}
            fill="#00324d"
          >
            {layer.label}
          </text>
        </g>
      ))}

      <path
        d="M 142 157 C 175 157, 195 115, 224 115 C 260 115, 295 73, 338 73 C 350 73, 355 31, 362 31"
        fill="none"
        stroke="#00324d"
        strokeOpacity={0.35}
        strokeWidth={1.75}
        strokeDasharray="4 3"
      />
      <path
        d="M 148 115 C 195 115, 225 73, 248 73 C 258 73, 260 31, 266 31"
        fill="none"
        stroke="#39a900"
        strokeOpacity={0.45}
        strokeWidth={1.75}
      />

      {TRAJECTORY_LAYERS.map((layer) =>
        layer.nodes.map((cx, idx) => (
          <g key={`${layer.label}-${idx}`}>
            <rect
              x={cx - 14}
              y={layer.y + 11}
              width={28}
              height={12}
              rx={6}
              fill={layer.color}
              fillOpacity={idx === 2 ? 0.9 : 0.72}
            />
            <circle
              cx={cx}
              cy={layer.y + 17}
              r={2.5}
              fill="#ffffff"
            />
          </g>
        ))
      )}

      <line
        x1={122}
        y1={192}
        x2={420}
        y2={192}
        stroke="#00324d"
        strokeWidth={1.75}
        strokeOpacity={0.7}
      />
      <polygon points="420,188 428,192 420,196" fill="#00324d" fillOpacity={0.75} />

      <text x={122} y={210} fontSize={10.5} fontWeight={700} fill="#00324d">
        Presente
      </text>
      <text
        x={426}
        y={210}
        textAnchor="end"
        fontSize={10.5}
        fontWeight={700}
        fill="#39a900"
      >
        5–10 años
      </text>
    </svg>
  );
}

export function HomeView() {
  const [showAuthors, setShowAuthors] = useState(false);
  const { hero, surveillance, cycle, radar, trajectory, uses } = homeContent;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10 space-y-12">
      <section className="relative overflow-hidden rounded-2xl border border-sena-green/25 bg-gradient-to-br from-sena-gray-light/55 via-card to-sena-green/10 px-5 py-8 sm:px-8 md:px-12 md:py-12 shadow-sm">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-sena-green via-sena-blue to-sena-green"
        />
        <div className="relative max-w-3xl mx-auto text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-sena-blue leading-tight tracking-tight">
            {hero.title}
          </h1>
          <p className="text-sm sm:text-base text-sena-gray-dark leading-relaxed">
            {hero.lead}
          </p>
          <div className="pt-1 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAuthors(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-sena-green bg-card px-4 py-2.5 text-sm font-semibold text-sena-blue shadow-xs transition-colors hover:bg-sena-green/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sena-green"
            >
              <Users size={16} className="text-sena-green" /> Autores
            </button>
          </div>
        </div>
      </section>

      <nav
        aria-label="Vigilancias por área"
        className="rounded-2xl bg-sena-gray-light/30 border border-sena-blue/10 p-4 sm:p-5"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AREAS.map((area) => {
            const ready = isReady(area);
            const cardBase =
              "group relative flex flex-col justify-between rounded-xl border border-t-4 bg-card p-5 shadow-sm transition-all duration-200";
            const body = (
              <>
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-base font-bold text-sena-blue leading-snug">
                      {area.name}
                    </p>
                    <span
                      aria-hidden="true"
                      className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{
                        backgroundColor: ready ? area.accent : "#9ca3af",
                      }}
                    />
                  </div>
                  {ready ? (
                    <div className="flex flex-wrap gap-1.5 text-xs text-sena-gray-dark">
                      <span className="rounded-md bg-sena-gray-light/60 px-2 py-0.5 font-medium">
                        {area.content.radar.technologies.length} tecnologías
                      </span>
                      <span className="rounded-md bg-sena-gray-light/60 px-2 py-0.5 font-medium">
                        {area.content.radar.sectors.length} direccionadores
                      </span>
                      <span className="rounded-md bg-sena-gray-light/60 px-2 py-0.5 font-medium">
                        {area.content.horizon}
                      </span>
                    </div>
                  ) : (
                    <p className="inline-block rounded-md bg-sena-gray-light/70 px-2.5 py-1 text-xs font-medium text-sena-gray-dark">
                      En preparación
                    </p>
                  )}
                </div>

                {ready && (
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-sena-green">
                    Ver radar
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </span>
                )}
              </>
            );

            return ready ? (
              <Link
                key={area.id}
                href={`/${area.id}`}
                className={`${cardBase} hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sena-green`}
                style={{ borderTopColor: area.accent }}
              >
                {body}
              </Link>
            ) : (
              <div
                key={area.id}
                className={`${cardBase} opacity-65 border-dashed`}
              >
                {body}
              </div>
            );
          })}
        </div>
      </nav>

      <Section title={surveillance.title}>
        <Paragraphs items={surveillance.body} />
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {surveillance.types.map((type, idx) => (
            <div
              key={type.name}
              className="rounded-xl border border-sena-green/20 bg-sena-gray-light/35 p-4"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-sena-green/15 text-xs font-bold text-sena-green">
                  0{idx + 1}
                </span>
                <dt className="font-bold text-sena-green">{type.name}</dt>
              </div>
              <dd className="text-xs sm:text-sm text-sena-gray-dark mt-2 leading-relaxed">
                {type.description}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={cycle.title}>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-3 top-4 bottom-4 w-0.5 bg-sena-green/30 sm:hidden"
          />
          <ol className="space-y-3 pl-8 sm:grid sm:grid-cols-2 sm:gap-4 sm:space-y-0 sm:pl-0 lg:grid-cols-4">
            {cycle.steps.map((step, i) => {
              const isPre = i === 0;
              return (
                <li
                  key={step.name}
                  className="relative rounded-xl border border-sena-blue/15 bg-card p-4 shadow-xs transition-shadow hover:shadow-sm"
                >
                  <div className="sm:flex sm:items-center sm:gap-2.5 sm:mb-3">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-8 top-4 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white shadow-xs sm:static sm:h-7 sm:w-7 sm:shrink-0 ${
                        isPre ? "bg-sena-blue" : "bg-sena-green"
                      }`}
                    >
                      {i}
                    </span>
                    <div
                      aria-hidden="true"
                      className="hidden sm:block h-0.5 flex-1 rounded-full bg-gradient-to-r from-sena-green/45 to-sena-blue/15"
                    />
                  </div>
                  <p className="font-bold text-sm text-sena-blue leading-snug">
                    {step.name}
                  </p>
                  <p className="text-xs text-sena-gray-dark mt-1.5 leading-relaxed">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section title={radar.title}>
        <Paragraphs items={radar.body} />
        <div className="grid gap-5 lg:grid-cols-[280px_1fr] items-center">
          <div className="rounded-2xl border border-sena-blue/15 bg-sena-gray-light/25 p-4 flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sena-blue mb-2">
              <Compass size={14} className="text-sena-green" />
              <span>{radar.title}</span>
            </div>
            <RadarRingsIllustration />
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {radar.rings.map((ring, i) => {
              const color = RING_COLORS[i % RING_COLORS.length];
              return (
                <li
                  key={ring.name}
                  className="rounded-xl border border-l-4 bg-card p-4 shadow-xs"
                  style={{ borderLeftColor: color }}
                >
                  <div className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <div>
                      <p className="font-bold text-sm text-sena-blue">
                        {ring.name}
                      </p>
                      <p className="text-xs text-sena-gray-dark mt-1 leading-relaxed">
                        {ring.description}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section title={trajectory.title}>
        <div className="grid gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6">
            <Paragraphs items={trajectory.body} />
          </div>
          <div className="lg:col-span-6 rounded-2xl border border-sena-blue/15 bg-sena-gray-light/25 p-4 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-sena-blue mb-2">
              <Layers size={14} className="text-sena-green" />
              <span>{trajectory.title}</span>
            </div>
            <TrajectoryIllustration />
          </div>
        </div>
      </Section>

      <Section title={uses.title}>
        <ul className="grid gap-2.5 sm:grid-cols-2 text-sm text-sena-gray-dark">
          {uses.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-sena-green/20 bg-sena-gray-light/25 px-4 py-3"
            >
              <CheckCircle2
                size={17}
                className="mt-0.5 shrink-0 text-sena-green"
              />
              <span className="leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <AllAuthorsModal open={showAuthors} onOpenChange={setShowAuthors} />
    </div>
  );
}
