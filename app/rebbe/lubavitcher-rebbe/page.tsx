import { RebbePageContent } from "@/components/rebbe-page-content"
import { REBBEIM_MAP } from "@/lib/rebbeim-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Lubavitcher Rebbe - Rabbi Menachem Mendel Schneerson | Chabad Timeline",
  description: "Explore the life of the Lubavitcher Rebbe (1902-1994), seventh Rebbe of Chabad-Lubavitch. Transformed Chabad into a global force for Jewish outreach, education, and inspiration.",
  openGraph: {
    title: "Lubavitcher Rebbe Biography | Chabad Timeline",
    description: "Discover the life of Rabbi Menachem Mendel Schneerson, seventh Rebbe of Chabad-Lubavitch.",
    type: "article",
  },
}

export default function LubavitcherRebbePage() {
  const rebbeData = REBBEIM_MAP['rebbe']
  
  return <RebbePageContent rebbeData={rebbeData} />
}
