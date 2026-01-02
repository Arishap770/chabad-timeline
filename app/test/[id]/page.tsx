import { timelineEvents } from "@/lib/timeline-data"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

export function generateStaticParams() {
  return timelineEvents.map((_, index) => ({
    id: index.toString(),
  }))
}

export default function EventPage({ params }: { params: { id: string } }) {
  const eventIndex = parseInt(params.id)
  const event = timelineEvents[eventIndex]

  if (!event) {
    return <div className="p-8 text-white">Event not found</div>
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>

        <div className="bg-card rounded-lg overflow-hidden shadow-lg border border-border/50">
          <div className="aspect-video relative w-full">
            <img
              src={event.image || "/placeholder.svg"}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8 space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-4">{event.title}</h1>
              <div className="flex flex-wrap gap-4 text-lg text-muted-foreground mb-4">
                <div>
                  <span className="font-semibold">Hebrew Date:</span> {event.hebrewDate}
                </div>
                <div>
                  <span className="font-semibold">Year:</span> {event.year}
                </div>
                <div>
                  <span className="font-semibold">Location:</span> {event.location}
                </div>
              </div>
            </div>

            <div className="border-t border-border/30 pt-6">
              <p className="text-lg leading-relaxed text-muted-foreground">
                {event.description}
              </p>
            </div>

            {event.tachnun !== undefined && (
              <div className="border-t border-border/30 pt-6">
                <div className="text-lg font-semibold">
                  <span className={event.tachnun ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}>
                    Tachnun: {event.tachnun ? "Yes" : "No"}
                  </span>
                </div>
              </div>
            )}

            {event.tags && event.tags.length > 0 && (
              <div className="border-t border-border/30 pt-6">
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
