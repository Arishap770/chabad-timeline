import { NiggunPlayer } from "@/components/niggun-player"
import { RebbePageContent } from "@/components/rebbe-page-content"
import { REBBEIM_MAP } from "@/lib/rebbeim-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Rebbe Maharash - Rabbi Shmuel Schneersohn | Chabad Timeline",
  description: "Explore the life of the Rebbe Maharash (1834-1882), fourth Rebbe of Chabad-Lubavitch. Famous for L'chatchila Ariber - confronting challenges head-on. Complete timeline and teachings.",
  openGraph: {
    title: "Rebbe Maharash Biography | Chabad Timeline",
    description: "Discover the life of Rabbi Shmuel Schneersohn, fourth Rebbe of Chabad-Lubavitch.",
    type: "article",
  },
}

export default function RebbeMaharashPage() {
  const rebbeData = REBBEIM_MAP['maharash']
  
  return <RebbePageContent rebbeData={rebbeData} />
}
