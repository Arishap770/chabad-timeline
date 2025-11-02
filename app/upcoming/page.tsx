"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { timelineEvents } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

// Hebrew month names
const hebrewMonths = [
  "Tishrei",
  "Cheshvan",
  "Kislev",
  "Teves",
  "Shevat",
  "Adar",
  "Nisan",
  "Iyar",
  "Sivan",
  "Tamuz",
  "Av",
  "Elul",
]

function parseHebrewDate(hebrewDate: string) {
  // Extract day and month from Hebrew date string
  const parts = hebrewDate.split(" ")
  const day = Number.parseInt(parts[0])
  const month = parts[1]

  const monthIndex = hebrewMonths.findIndex((m) => month.includes(m))

  return { day, monthIndex }
}

function getCurrentHebrewMonth() {
  // Approximate Hebrew month based on Gregorian date
  const now = new Date()
  const month = now.getMonth() // 0-11

  // Rough approximation (Hebrew calendar is lunar, this is simplified)
  const hebrewMonthMap = [3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1, 2]

  return hebrewMonthMap[month]
}

export default function UpcomingPage() {
  const [upcomingEvent, setUpcomingEvent] = useState<(typeof timelineEvents)[0] | null>(null)

  useEffect(() => {
    const currentMonth = getCurrentHebrewMonth()
    const today = new Date().getDate()

    // Find the next upcoming event
    const eventsWithDates = timelineEvents
      .map((event) => ({
        ...event,
        parsed: parseHebrewDate(event.hebrewDate),
      }))
      .filter((event) => !isNaN(event.parsed.day) && event.parsed.monthIndex !== -1)

    // Sort by month, then by day
    const sortedEvents = eventsWithDates.sort((a, b) => {
      if (a.parsed.monthIndex !== b.parsed.monthIndex) {
        return a.parsed.monthIndex - b.parsed.monthIndex
      }
      return a.parsed.day - b.parsed.day
    })

    // Find next event after current date
    let nextEvent = sortedEvents.find((event) => {
      if (event.parsed.monthIndex > currentMonth) return true
      if (event.parsed.monthIndex === currentMonth && event.parsed.day >= today) return true
      return false
    })

    // If no event found after current date, wrap around to first event of year
    if (!nextEvent) {
      nextEvent = sortedEvents[0]
    }

    setUpcomingEvent(nextEvent || null)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>

        <h1 className="text-4xl font-bold mb-8 text-center">Upcoming Event</h1>

        {upcomingEvent ? (
          <div className="bg-card rounded-lg p-8 shadow-lg">
            <div className="aspect-video relative mb-6 rounded-lg overflow-hidden">
              <img
                src={upcomingEvent.image || "/placeholder.svg"}
                alt={upcomingEvent.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="font-semibold">{upcomingEvent.hebrewDate}</span>
                <span>•</span>
                <span>{upcomingEvent.location}</span>
              </div>

              <h2 className="text-3xl font-bold">{upcomingEvent.title}</h2>

              {upcomingEvent.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {upcomingEvent.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <p className="text-lg leading-relaxed">{upcomingEvent.description}</p>
            </div>
          </div>
        ) : (
          <p className="text-center text-muted-foreground">Loading upcoming event...</p>
        )}
      </div>
    </div>
  )
}
