import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AREAS, getArea, isReady } from "@/areas/registry";
import { AreaRadar } from "@/components/area/AreaRadar";
import { AreaUnavailable } from "@/components/area/AreaUnavailable";

type Props = { params: Promise<{ area: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((area) => ({ area: area.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const area = getArea((await params).area);
  if (!area) return {};
  if (!isReady(area)) return { title: `${area.name} en preparación — CEET | SENA` };
  const { metaTitle, metaDescription, keywords } = area.content.texts;
  return { title: metaTitle, description: metaDescription, keywords };
}

export default async function AreaPage({ params }: Props) {
  const area = getArea((await params).area);
  if (!area) notFound();
  return isReady(area) ? <AreaRadar areaId={area.id} /> : <AreaUnavailable area={area} />;
}
