import { GetStaticPaths, GetStaticProps } from "next";
import { DetailedEventPageContent } from "../../components/detailed-event-page";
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
  return <DetailedEventPageContent event={event} />;
}
