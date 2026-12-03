"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Layers } from "lucide-react";
import { AREAS, getArea, isReady } from "@/areas/registry";
import type { AreaId } from "@/areas/types";

/** The list of surveillance areas; areas without data are shown disabled. */
export function AreaList({ current, onNavigate }: { current?: AreaId; onNavigate?: () => void }) {
  return (
    <nav aria-label="Vigilancias">
      <ul className="space-y-0.5">
        {AREAS.map((area) => {
          const content = (
            <>
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: area.accent }} aria-hidden />
              <span className="flex-1 text-left">{area.name}</span>
            </>
          );
          const row = "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium";
          return (
            <li key={area.id}>
              {isReady(area) ? (
                <Link
                  href={`/${area.id}`}
                  onClick={onNavigate}
                  aria-current={current === area.id ? "page" : undefined}
                  className={`${row} text-sena-blue hover:bg-sena-green/10 aria-[current=page]:bg-sena-green/15`}
                >
                  {content}
                </Link>
              ) : (
                <span aria-disabled="true" className={`${row} text-sena-gray-dark/50 cursor-not-allowed`}>
                  {content}
                  <span className="text-[10px]">En preparación</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AreaSelector({ current }: { current?: AreaId }) {
  const [open, setOpen] = useState(false);
  const area = current ? getArea(current) : undefined;

  return (
    <div
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Seleccionar vigilancia${area ? ` (actual: ${area.name})` : ""}`}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-white border border-white/30 bg-white/10 hover:bg-white/20 transition-colors font-medium"
      >
        {area ? (
          <span className="w-2.5 h-2.5 rounded-full ring-1 ring-white" style={{ backgroundColor: area.accent }} aria-hidden />
        ) : (
          <Layers size={16} aria-hidden />
        )}
        <span className="hidden lg:inline">{area?.name ?? "Vigilancias"}</span>
        <ChevronDown size={14} aria-hidden />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-sena-gray-light bg-white p-1.5 shadow-lg z-50">
          <AreaList current={current} onNavigate={() => setOpen(false)} />
        </div>
      )}
    </div>
  );
}
