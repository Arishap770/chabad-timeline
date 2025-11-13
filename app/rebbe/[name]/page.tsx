import Link from "next/link"
import { timelineEvents, rebbeNames } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"

export const dynamic = 'force-static'
export const revalidate = false
export const dynamicParams = false

export async function generateStaticParams() {
  return rebbeNames
    .filter((name) => name && name.trim())
    .map((name) => ({
      name: name.toLowerCase().replace(/\s+/g, "-"),
    }))
}

function getRebbDescription(name: string): string {
  const descriptions: { [key: string]: string } = {
    "Alter Rebbe": "Rabbi Schneur Zalman of Liadi (1745-1812), founder of Chabad Chassidus and author of the Tanya, revolutionized Jewish mysticism by making it intellectually accessible.",
    "Mitteler Rebbe": "Rabbi DovBer Schneuri (1773-1827), second Rebbe of Chabad, expanded his father's teachings with profound depth and clarity.",
    "Tzemach Tzedek": "Rabbi Menachem Mendel Schneersohn (1789-1866), third Rebbe of Chabad, was a prolific scholar and community leader.",
    "Rebbe Maharash": "Rabbi Shmuel Schneersohn (1834-1882), fourth Rebbe of Chabad, known for his teaching 'L'chatchila ariber' - to overcome challenges head-on.",
    "Rebbe Rashab": "Rabbi Sholom DovBer Schneersohn (1860-1920), fifth Rebbe of Chabad, founded the Tomchei Temimim Yeshiva and developed Chabad philosophy.",
    "Frierdiker Rebbe": "Rabbi Yosef Yitzchak Schneersohn (1880-1950), sixth Rebbe of Chabad, led the movement through Soviet persecution and established Chabad in America.",
    "Lubavitcher Rebbe": "Rabbi Menachem Mendel Schneerson (1902-1994), seventh Rebbe of Chabad, transformed Chabad into a global movement through his visionary leadership.",
  }
  return descriptions[name] || "A significant leader in Chabad history."
}

export default function RebbePage({ params }: { params: { name: string } }) {
  if (!params?.name) {
    notFound()
  }
  // 1. Convert slug (e.g., "alter-rebbe") back to display name (e.g., "alter rebbe")
  const slugToMatch = params.name.replace(/-/g, " ")
  
  // 2. Find the properly capitalized display name from the known list
  const displayName = rebbeNames.find((name) => name.toLowerCase() === slugToMatch.toLowerCase())
  
  if (!displayName) {
    notFound()
  }

  // 3. Filter events using the found display name
  const rebbeEvents = timelineEvents.filter((event) =>
    event.tags.some((tag) => tag.toLowerCase() === displayName.toLowerCase()),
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
        
        {/* Rebbe Description */}
        <div className="bg-card rounded-lg p-6 mb-8 max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-muted-foreground">
            {getRebbDescription(displayName)}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rebbeEvents.map((event, index) => (
            <div key={index} className="bg-card rounded-lg overflow-hidden shadow-lg">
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
          ))}
        </div>
        {rebbeEvents.length === 0 && (
          <p className="text-center text-muted-foreground">No events found for {displayName}</p>
        )}
      </div>
    </div>
  )
}
