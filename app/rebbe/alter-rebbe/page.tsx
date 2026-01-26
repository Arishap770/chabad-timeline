import { RebbePageContent } from "@/components/rebbe-page-content"
import { REBBEIM_MAP } from "@/lib/rebbeim-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Alter Rebbe - Rabbi Schneur Zalman of Liadi | Chabad Timeline",
  description: "Explore the life and teachings of the Alter Rebbe (1745-1812), founder of Chabad Chassidus, author of the Tanya and Shulchan Aruch HaRav. Complete timeline of his life, leadership, and lasting impact.",
  openGraph: {
    title: "Alter Rebbe Biography | Chabad Timeline",
    description: "Discover the life of Rabbi Schneur Zalman of Liadi, founder of Chabad-Lubavitch and author of the Tanya.",
    type: "article",
  },
}

export default function AlterRebbePage() {
  const rebbeData = REBBEIM_MAP['alter-rebbe']
  
  return <RebbePageContent rebbeData={rebbeData} />
}
