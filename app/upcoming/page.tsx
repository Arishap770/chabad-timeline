"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { timelineEvents } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HDate, months } from "@hebcal/core"

function parseHebrewDate(hebrewDate: string) {
  // Extract day and month from Hebrew date string (e.g., "18 Elul 5505")
  const parts = hebrewDate.split(" ")
  const day = parseInt(parts[0])
  const monthName = parts[1]
  
  return { day, monthName }
}

export default function UpcomingPage() {
  const [upcomingEvent, setUpcomingEvent] = useState<(typeof timelineEvents)[0] | null>(null)
  const [daysUntil, setDaysUntil] = useState<number | null>(null)

  useEffect(() => {
    try {
      const today = new HDate()
      const todayMonth = today.getMonth()
      const todayDay = today.getDate()
      
      // Find the next upcoming event
      const eventsWithDates = timelineEvents
        .map((event) => {
          const parsed = parseHebrewDate(event.hebrewDate)
          // Get month number from month name using hebcal
          const monthNum = months.monthNum(parsed.monthName)
          return {
            ...event,
            hebrewDay: parsed.day,
            hebrewMonth: monthNum,
          }
        })
        .filter((event) => event.hebrewMonth > 0) // Valid month

      // Find next event
      let nextEvent = null
      let minDays = Infinity

      eventsWithDates.forEach((event) => {
        // Calculate days until this event
        let daysUntil = 0
        
        if (event.hebrewMonth > todayMonth) {
          // Event is later this year
          daysUntil = (event.hebrewMonth - todayMonth) * 30 + (event.hebrewDay - todayDay)
        } else if (event.hebrewMonth === todayMonth) {
          if (event.hebrewDay >= todayDay) {
            // Event is later this month
            daysUntil = event.hebrewDay - todayDay
          } else {
            // Event passed, next year
            daysUntil = 365 + (event.hebrewDay - todayDay)
          }
        } else {
          // Event is next year
          daysUntil = (12 - todayMonth + event.hebrewMonth) * 30 + (event.hebrewDay - todayDay)
        }

        if (daysUntil >= 0 && daysUntil < minDays) {
          minDays = daysUntil
          nextEvent = event
        }
      })

      setUpcomingEvent(nextEvent)
      setDaysUntil(minDays === Infinity ? null : minDays)
    } catch (error) {
      console.error("Error calculating upcoming event:", error)
    }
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

        <h1 className="text-4xl font-bold mb-8 text-center">Next Upcoming Event</h1>

        {upcomingEvent ? (
          <div className="bg-card rounded-lg p-8 shadow-lg">
            {daysUntil !== null && daysUntil > 0 && (
              <div className="text-center mb-6 text-accent font-bold text-xl">
                {daysUntil} days until this event
              </div>
            )}
            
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
