import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import MapViewer from "@/components/MapViewer";
import { mapDocs } from "@/lib/site";

export function generateStaticParams() {
  return mapDocs.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: mapDocs.find((m) => m.slug === slug)?.title ?? "Map" };
}

async function Viewer({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = mapDocs.find((m) => m.slug === slug);
  if (!doc) notFound();
  return <MapViewer src={doc.file} title={doc.title} />;
}

export default function MapView({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="viewer"><p className="viewer-loading">Loading the map…</p></div>}>
      <Viewer params={params} />
    </Suspense>
  );
}
