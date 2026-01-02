import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Support Chabad Timeline - Donate | Chabad Timeline",
  description: "Support the Chabad Timeline project. Help us continue providing this free educational resource about Chabad-Lubavitch history.",
  openGraph: {
    title: "Support Chabad Timeline | Donate",
    description: "Help us continue providing free Chabad education and history.",
    type: "website",
  },
}

export default function DonateLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
