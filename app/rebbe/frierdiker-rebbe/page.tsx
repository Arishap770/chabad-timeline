import { NiggunPlayer } from "@/components/niggun-player"
 import Link from "next/link"
import { timelineEvents } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Frierdiker Rebbe - Rabbi Yosef Yitzchak Schneersohn | Chabad Timeline",
  description: "Explore the life of the Frierdiker Rebbe (1880-1950), sixth Rebbe of Chabad-Lubavitch. Led with heroic mesirus nefesh under Soviet persecution, rebuilt Chabad in America.",
  openGraph: {
    title: "Frierdiker Rebbe Biography | Chabad Timeline",
    description: "Discover the life of Rabbi Yosef Yitzchak Schneersohn, sixth Rebbe of Chabad-Lubavitch.",
    type: "article",
  },
}

export default function FrierdikerRebbePage() {
 const displayName = "Frierdiker Rebbe"
const description = "Rabbi Yosef Yitzchak Schneersohn (1880-1950), sixth Rebbe of the Chabad-Lubavitch dynasty, he Led with heroic mesirus nefesh under brutal Soviet persecution, keeping Yiddishkeit alive underground. After escaping imprisonment and exile, he rebuilt Chabad in the United States. His warmth and personal involvement inspired tens of thousands."
  const rebbeEvents = timelineEvents.filter((event) =>
    event.tags?.some((tag) => tag.toLowerCase() === displayName.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>
        <h1 className="text-4xl font-bold mb-8 text-center">{displayName}</h1>
        
        <div className="bg-card rounded-lg p-6 mb-8 max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-muted-foreground">{description}</p>
        </div>
 <div className="mb-12 max-w-2xl mx-auto">
          <NiggunPlayer 
            niggunUrl="/fried-niggun.mp3" 
            rebbeName={displayName} 
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rebbeEvents.map((event, index) => {
            const eventIndex = timelineEvents.findIndex(e => e === event)
            return (
              <Link key={index} href={`/?event=${eventIndex}`}>
                <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-all cursor-pointer">
                  <div className="aspect-video relative">
                    <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="text-sm text-muted-foreground">
                      <div>{event.hebrewDate}</div>
                      <div>{event.location}</div>
                    </div>
                    <h3 className="text-xl font-bold">{event.title}</h3>
                    <p className="text-sm leading-relaxed line-clamp-4">{event.description}</p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
