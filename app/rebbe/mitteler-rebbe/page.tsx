import { NiggunPlayer } from "@/components/niggun-player"
import Link from "next/link"
import { timelineEvents } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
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
const displayName = "Mitteler Rebbe"
const description = "Rabbi DovBer Schneuri (1773-1827), the second rebbe of the Chabad-Lubavitch dynasty Known for his unique ability to explain Chassidus with extraordinary depth and clarity. He expanded Chabad teachings into longer, detailed discourses that brought concepts to life. His leadership was marked by warmth, communal support, and strengthening Jewish life in White Russia.."
  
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
            niggunUrl="/mitteler.mp3"
            rebbeName={displayName}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rebbeEvents.map((event, index) => {
            const eventIndex = timelineEvents.findIndex(e => e === event)
            return (
              <Link key={index} href={`/?event=${eventIndex}`}>
                <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer">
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
                    {event.tachnun !== undefined && (
                      <div className="text-xs font-semibold pt-2 border-t border-border/30">
                        <span className={event.tachnun ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}>
                          Tachnun: {event.tachnun ? "Yes" : "No"}
                        </span>
                      </div>
                    )}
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
