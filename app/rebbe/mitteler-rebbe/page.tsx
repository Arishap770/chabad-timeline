import { RebbePageContent } from "@/components/rebbe-page-content"
import { REBBEIM_MAP } from "@/lib/rebbeim-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Mitteler Rebbe - Rabbi DovBer Schneuri | Chabad Timeline",
  description: "Explore the life and teachings of the Mitteler Rebbe (1773-1827), second Rebbe of Chabad-Lubavitch. Known for his extraordinary depth in explaining Chassidus and expanding Chabad teachings.",
  openGraph: {
    title: "Mitteler Rebbe Biography | Chabad Timeline",
    description: "Discover the life of Rabbi DovBer Schneuri, second Rebbe of Chabad-Lubavitch.",
    type: "article",
  },
}

export default function MittelerRebbepage() {
  const rebbeData = REBBEIM_MAP['mitteler-rebbe']
  
  return <RebbePageContent rebbeData={rebbeData} />
}
