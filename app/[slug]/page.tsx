import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PromoPage } from "../components/PromoPage";
import { getObjectBySlug, objectTypes } from "../objects-data";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return objectTypes.map((o) => ({ slug: o.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getObjectBySlug(params.slug);
  if (!item) return {};
  return {
    title: `${item.title} — вентиляция под ключ | ПВК-Сервис`,
    description: item.lead,
    robots: "noindex",
  };
}

export default function Page({ params }: Props) {
  const item = getObjectBySlug(params.slug);
  if (!item) notFound();
  return <PromoPage item={item} />;
}
