import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Interactive Map - Chabad Historical Locations | Chabad Timeline",
  description: "Explore an interactive map showing key locations in Chabad history. Discover where major events took place across Europe, Russia, and beyond.",
  openGraph: {
    title: "Chabad History Map | Chabad Timeline",
    description: "Interactive map of key locations in Chabad-Lubavitch history.",
    type: "website",
  },
}

export default function MapsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
