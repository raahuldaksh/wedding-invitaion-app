import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WEDDING_CONTENT, getEventBySlug } from "@/content/wedding";
import { EventDetailClient } from "@/components/events/EventDetailClient";

export function generateStaticParams() {
  return WEDDING_CONTENT.events.map((event) => ({
    slug: event.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    return { title: "Event Not Found" };
  }
  return {
    title: `${event.name.en} (${event.name.hi})`,
    description: `${event.subtitle.en} — Abhishek & Divya Wedding (${event.printedDate})`,
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) {
    notFound();
  }
  return <EventDetailClient event={event} />;
}
