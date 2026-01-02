import { NiggunPlayer } from "@/components/niggun-player"
import Link from "next/link"
import { timelineEvents } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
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
  const displayName = "Alter Rebbe"
  const description = "Rabbi Schneur Zalman of Liadi (1745-1812), Founder of Chabad Chassidus and author of the Tanya and Shulchan Aruch HaRav. He established an intellectual approach to serving Hashem through deep understanding and meditation. His leadership guided thousands through immense spiritual and physical challenges, including imprisonment by the Russian government."
  
  // Filter events specific to this Rebbe
  const rebbeEvents = timelineEvents.filter((event) =>
    event.tags?.some((tag) => tag.toLowerCase() === displayName.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>

        {/* Title */}
        <h1 className="text-4xl font-bold mb-8 text-center">{displayName}</h1>
        
        {/* Description Card */}
        <div className="bg-card rounded-lg p-6 mb-8 max-w-4xl mx-auto border border-border/50 shadow-sm">
          <p className="text-lg leading-relaxed text-muted-foreground">{description}</p>
        </div>

        {/* --- NEW: NIGGUN PLAYER SECTION --- */}
        <div className="mb-12 max-w-2xl mx-auto">
          <NiggunPlayer 
            niggunUrl="/alter-rebbe-niggun.mp3" 
            rebbeName={displayName} 
          />
        </div>
        {/* ---------------------------------- */}

        {/* Events Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rebbeEvents.map((event, index) => {
            const eventIndex = timelineEvents.findIndex(e => e === event)
            return (
              <Link key={index} href={`/?event=${eventIndex}`}>
                <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-border/50 cursor-pointer">
                  <div className="aspect-video relative">
                    <img 
                      src={event.image || "/placeholder.svg"} 
                      alt={event.title} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="text-sm text-muted-foreground flex justify-between">
                      <span className="font-medium text-primary">{event.hebrewDate}</span>
                      <span>{event.location}</span>
                    </div>
                    <h3 className="text-xl font-bold">{event.title}</h3>
                    <p className="text-sm leading-relaxed line-clamp-4 text-muted-foreground">
                      {event.description}
                    </p>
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
