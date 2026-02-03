"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AddToCalendar } from "@/components/add-to-calendar"
import { timelineEvents } from "@/lib/timeline-data"
import { HDate, months } from "@hebcal/core"

export default function UpcomingPage() {
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([])
  const [recentEvents, setRecentEvents] = useState<any[]>([])

  useEffect(() => {
    const today = new HDate()
    const todayMonth = today.getMonth()
    const todayDay = today.getDate()
    
    const monthMap: { [key: string]: number } = {
      "Tishrei": months.TISHREI,
      "Cheshvan": months.CHESHVAN,
      "Kislev": months.KISLEV,
      "Tevet": months.TEVET,
      "Shevat": months.SHVAT,
      "Adar": months.ADAR_I,
      "Nisan": months.NISAN,
      "Iyar": months.IYYAR,
      "Sivan": months.SIVAN,
      "Tamuz": months.TAMUZ,
      "Av": months.AV,
      "Elul": months.ELUL,
    }

    const eventsWithDates = timelineEvents.map(event => {
      const parts = event.hebrewDate.split(" ")
      if (parts.length >= 2) {
        const day = parseInt(parts[0])
        const monthName = parts[1]
        const monthNum = monthMap[monthName]
        
        if (monthNum !== undefined) {
          const currentYear = today.getFullYear()
          const eventDateThisYear = new HDate(day, monthNum, currentYear)
          const eventGreg = eventDateThisYear.greg()
          const todayGreg = today.greg()
          
          // Calculate days difference
          const timeDiff = eventGreg.getTime() - todayGreg.getTime()
          const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
          
          let daysUntil = daysDiff
          let gregorianDate = eventGreg
          let hasPassed = daysDiff < 0
          let daysUntilNext = daysDiff
          
          // If the date already passed this year, calculate for next year
          if (hasPassed) {
            const eventDateNextYear = new HDate(day, monthNum, currentYear + 1)
            const nextYearGreg = eventDateNextYear.greg()
            const nextTimeDiff = nextYearGreg.getTime() - todayGreg.getTime()
            const nextDaysDiff = Math.floor(nextTimeDiff / (1000 * 60 * 60 * 24))
            
            // For upcoming events display, use next year's date
            gregorianDate = nextYearGreg
            daysUntilNext = nextDaysDiff
          }
          
          return { 
            ...event, 
            daysUntil, 
            daysUntilNext: hasPassed ? daysUntilNext : daysUntil,
            hasPassed,
            hebrewDay: day, 
            hebrewMonth: monthName, 
            gregorianDate 
          }
        }
      }
      return null
    }).filter(e => e !== null)

    // Get the next 3 upcoming events
    const upcoming = eventsWithDates
      .filter(e => !e.hasPassed || e.daysUntil === 0)
      .sort((a, b) => (a.daysUntilNext || 0) - (b.daysUntilNext || 0))
      .slice(0, 3)
    
    // Get the last 3 recent events (that already passed this year)
    const recent = eventsWithDates
      .filter(e => e.hasPassed && e.daysUntil < 0)
      .sort((a, b) => b.daysUntil - a.daysUntil) // Sort by most recent first
      .slice(0, 3)
    
    setUpcomingEvents(upcoming)
    setRecentEvents(recent)
  }, [])

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold mb-8 text-center">Upcoming Events</h1>
        
        {upcomingEvents.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-16">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-card rounded-lg overflow-hidden shadow-2xl">
                <div className="aspect-video relative">
                  <img 
                    src={event.image || "/placeholder.svg"} 
                    alt={event.title} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="text-accent font-bold text-lg">{event.hebrewDate}</div>
                    <div>{event.location}</div>
                    <div className="text-primary font-semibold">
                      {event.daysUntilNext === 0 ? 'Today!' : `In ${event.daysUntilNext} days`}
                    </div>
                    {event.tachanun !== undefined && (
                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                        event.tachanun 
                          ? "bg-blue-100 text-blue-800" 
                          : "bg-red-100 text-red-800"
                      }`}>
                        {event.tachanun ? "Say Tachanun" : "No Tachanun"}
                      </div>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold">{event.title}</h2>
                  <p className="text-sm leading-relaxed line-clamp-3">{event.description}</p>
                  
                  {/* Add to Calendar Buttons */}
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">Add to calendar:</p>
                    <AddToCalendar 
                      title={event.title}
                      description={event.description}
                      location={event.location}
                      hebrewDate={event.hebrewDate}
                      gregorianDate={event.gregorianDate}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground text-xl mb-16">
            No upcoming events found with valid Hebrew dates.
          </p>
        )}

        {/* Recent Events Section */}
        <div className="border-t border-border pt-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Recent Events</h2>
          
          {recentEvents.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentEvents.map((event, index) => (
                <div key={index} className="bg-card rounded-lg overflow-hidden shadow-2xl opacity-90">
                  <div className="aspect-video relative">
                    <img 
                      src={event.image || "/placeholder.svg"} 
                      alt={event.title} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div className="text-accent font-bold text-lg">{event.hebrewDate}</div>
                      <div>{event.location}</div>
                      <div className="text-muted-foreground font-semibold">
                        {Math.abs(event.daysUntil)} days ago
                      </div>
                      {event.tachanun !== undefined && (
                        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium mt-2 ${
                          event.tachanun 
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" 
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}>
                          {event.tachanun ? "Say Tachanun" : "No Tachanun"}
                        </div>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold">{event.title}</h2>
                    <p className="text-sm leading-relaxed line-clamp-3">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-xl">
              No recent events found.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
