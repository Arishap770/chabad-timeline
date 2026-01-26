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
            niggunUrl="/tzemach.mp3"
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
