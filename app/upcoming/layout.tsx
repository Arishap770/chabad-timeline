import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Upcoming Events - Next 30 Days | Chabad Timeline",
  description: "View upcoming Chabad historical commemorations and yahrtzeits in the next 30 days. Never miss an important date in Chabad history.",
  openGraph: {
    title: "Upcoming Chabad Events | Chabad Timeline",
    description: "Upcoming Chabad historical commemorations in the next 30 days.",
    type: "website",
  },
}

export default function UpcomingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
