import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";

interface Event {
  eventId: string;
  title: string;
  year: string;
  hebrewDate: string;
  description: string;
  location: string;
  image: string;
}

interface PageProps {
  event: Event;
}

// Import timeline events directly
const timelineEvents: Event[] = require("../../lib/timeline-data").timelineEvents;

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = timelineEvents
    .filter((e: any) => e.eventId)
    .map((e: any) => ({
      params: { eventId: e.eventId },
    }));
  
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const eventId = params?.eventId as string;
  const event = timelineEvents.find((e: any) => e.eventId === eventId);

  if (!event) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      event,
    },
    revalidate: 3600,
  };
};

export default function EventPage({ event }: PageProps) {
  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", padding: "40px 20px" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <Link href="/">
          <a style={{ color: "#0ea5e9", textDecoration: "underline", marginBottom: "20px", display: "inline-block" }}>
            ← Back to Timeline
          </a>
        </Link>
        
        <h1 style={{ fontSize: "48px", marginBottom: "20px", fontWeight: "bold" }}>{event.title}</h1>
        
        <div style={{ fontSize: "14px", color: "#888", marginBottom: "40px" }}>
          <p><strong>Year:</strong> {event.year}</p>
          <p><strong>Hebrew Date:</strong> {event.hebrewDate}</p>
          <p><strong>Location:</strong> {event.location}</p>
        </div>
        
        <div style={{ fontSize: "18px", lineHeight: "1.8" }}>
          <p>{event.description}</p>
        </div>
      </div>
    </div>
  );
}
