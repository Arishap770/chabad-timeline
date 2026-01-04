import { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailedEventPageContent } from "@/components/detailed-event-page";
import { Breadcrumb } from "@/components/breadcrumb";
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

  const description = event.shortDescription || event.background.substring(0, 155) + "...";
  const baseUrl = "https://chabad-timeline.vercel.app";
  const canonicalUrl = `${baseUrl}/event/${eventId}`;

  return {
    title: `${event.title} | Chabad Timeline`,
    description: description,
    keywords: ["Chabad history", "Jewish history", "Chabad-Lubavitch", event.title],
    authors: [{ name: "Chabad Timeline" }],
    openGraph: {
      title: `${event.title} | Chabad Timeline`,
      description: description,
      type: "article",
      url: canonicalUrl,
      authors: ["Chabad Timeline"],
    },
    twitter: {
      card: "summary_large_image",
      title: event.title,
      description: description,
      creator: "@ChabadTimeline",
    },
  };
}

export default async function EventPage({ params }: PageProps) {
  const { eventId } = await params;
  const event = getDetailedEventById(eventId);

  if (!event) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: event.title, href: `/event/${eventId}` }]} />
      <DetailedEventPageContent event={event} />
    </div>
  );
}
