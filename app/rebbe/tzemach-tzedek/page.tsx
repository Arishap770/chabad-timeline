import { NiggunPlayer } from "@/components/niggun-player"
import { RebbePageContent } from "@/components/rebbe-page-content"
import { REBBEIM_MAP } from "@/lib/rebbeim-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tzemach Tzedek - Rabbi Menachem Mendel Schneersohn | Chabad Timeline",
  description: "Explore the life of the Tzemach Tzedek (1789-1866), third Rebbe of Chabad-Lubavitch. A brilliant posek whose halachic responsa remain foundational. Timeline of his leadership and impact.",
  openGraph: {
    title: "Tzemach Tzedek Biography | Chabad Timeline",
    description: "Discover the life of Rabbi Menachem Mendel Schneersohn, third Rebbe of Chabad-Lubavitch.",
    type: "article",
  },
}

export default function TzemachTzedekPage() {
  const rebbeData = REBBEIM_MAP['tzemach-tzedek']
  
  return <RebbePageContent rebbeData={rebbeData} />
}
