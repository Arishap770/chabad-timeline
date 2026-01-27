import { NiggunPlayer } from "@/components/niggun-player"
import { RebbePageContent } from "@/components/rebbe-page-content"
import { REBBEIM_MAP } from "@/lib/rebbeim-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rebbe Rashab - Rabbi Sholom DovBer Schneersohn | Chabad Timeline",
  description: "Explore the life of the Rebbe Rashab (1860-1920), fifth Rebbe of Chabad-Lubavitch. Founder of Tomchei Temimim Yeshiva. His deep writings shaped modern Chassidic thought.",
  openGraph: {
    title: "Rebbe Rashab Biography | Chabad Timeline",
    description: "Discover the life of Rabbi Sholom DovBer Schneersohn, fifth Rebbe of Chabad-Lubavitch.",
    type: "article",
  },
}

export default function RebbeRashabPage() {
  const rebbeData = REBBEIM_MAP['rashab']
  
  return <RebbePageContent rebbeData={rebbeData} />
}
