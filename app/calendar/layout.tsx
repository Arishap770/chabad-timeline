import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Hebrew Calendar - Events by Date | Chabad Timeline",
  description: "Explore Chabad historical events organized by Hebrew calendar dates. View significant events from each month in Jewish history.",
  openGraph: {
    title: "Hebrew Calendar View | Chabad Timeline",
    description: "Browse Chabad historical events by Hebrew calendar dates.",
    type: "website",
  },
}

export default function CalendarLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
