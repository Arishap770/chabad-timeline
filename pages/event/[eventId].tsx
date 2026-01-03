import { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { getDetailedEventById, getAllEventIds } from "../../lib/detailed-events-data";

interface PageProps {
  event: any;
}

export const getStaticPaths: GetStaticPaths = async () => {
  const ids = getAllEventIds();
  const paths = ids.map((id) => ({
    params: { eventId: id },
  }));
  
  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const eventId = params?.eventId as string;
  const event = getDetailedEventById(eventId);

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
          <p><strong>Hebrew Date:</strong> {event.hebrewDate}</p>
          <p><strong>Secular Date:</strong> {event.secularDate}</p>
          <p><strong>Location:</strong> {event.location}</p>
        </div>
        
        <div style={{ fontSize: "18px", lineHeight: "1.8" }}>
          <h2 style={{ fontSize: "24px", marginTop: "30px", marginBottom: "15px" }}>Background</h2>
          <p>{event.background}</p>
          
          <h2 style={{ fontSize: "24px", marginTop: "30px", marginBottom: "15px" }}>What Happened</h2>
          <p>{event.whatHappened}</p>
          
          <h2 style={{ fontSize: "24px", marginTop: "30px", marginBottom: "15px" }}>Aftermath & Impact</h2>
          <p>{event.aftermathImpact}</p>
        </div>
      </div>
    </div>
  );
}
