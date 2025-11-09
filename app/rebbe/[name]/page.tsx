import Link from "next/link"
import { timelineEvents, rebbeNames } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"

export function generateStaticParams() {
  return rebbeNames
    .filter((name) => name && name.trim())
    .map((name) => ({
      name: name.toLowerCase().replace(/\s+/g, "-"),
    }))
} 

export default function RebbePage({ params }: { params: { name: string } }) {
  if (!params?.name) {
    notFound()
  }
  const rebbeName = params.name.replace(/-/g, " ")
  const displayName = rebbeNames.find((name) => name.toLowerCase() === rebbeName.toLowerCase())

  if (!displayName) {
    notFound()
  }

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
