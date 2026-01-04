import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailedEventPageContent } from "@/components/detailed-event-page";
import {
  getDetailedEventById,
  getAllEventIds,
} from "@/lib/detailed-events-data";

interface PageProps {
  params: Promise<{
    eventId: string;
  }>;
}

export async function generateStaticParams() {
  const ids = getAllEventIds();
  console.log('generateStaticParams event IDs:', ids);
  return ids.map((id) => ({
    eventId: id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { eventId } = await params;
  const event = getDetailedEventById(eventId);

  if (!event) {
    return {
      title: "Event Not Found",
    };
  }

  return {
    title: `${event.title} | Chabad Timeline`,
    description: event.shortDescription || event.background.substring(0, 155) + "...",
    keywords: ["Chabad history", "Jewish history", event.title],
    openGraph: {
      title: event.title,
      description: event.shortDescription || event.background.substring(0, 200),
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: event.shortDescription || event.background.substring(0, 200),
    },
  };
}

export default async function EventPage({ params }: PageProps) {
  const { eventId } = await params;
  const event = getDetailedEventById(eventId);

  if (!event) {
    notFound();
  }

  return <DetailedEventPageContent event={event} />;
}
