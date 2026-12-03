"use client";

import { createContext, useContext, type ReactNode } from "react";
import { electronica } from "./electronica";
import { getArea, isReady } from "./registry";
import type { AreaId, ReadyArea } from "./types";

export const AreaContext = createContext<ReadyArea>(electronica);

export function useArea(): ReadyArea {
  return useContext(AreaContext);
}

/** Takes the id (not the definition): definitions hold functions and cannot cross the server boundary. */
export function AreaProvider({ areaId, children }: { areaId: AreaId; children: ReactNode }) {
  const area = getArea(areaId);
  if (!area || !isReady(area)) throw new Error(`Area without data: ${areaId}`);
  return <AreaContext.Provider value={area}>{children}</AreaContext.Provider>;
}
