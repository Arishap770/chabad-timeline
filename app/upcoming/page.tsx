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
          let daysUntil = 0
          if (monthNum > todayMonth || (monthNum === todayMonth && day >= todayDay)) {
            daysUntil = (monthNum - todayMonth) * 30 + (day - todayDay)
          } else {
            daysUntil = (12 - todayMonth + monthNum) * 30 + (day - todayDay)
          }
          
          // Get the actual Gregorian date for this Hebrew date
          const currentYear = today.getFullYear()
          let hdate = new HDate(day, monthNum, currentYear)
          
          // If the date already passed this year, use next year
          if (daysUntil < 0) {
            hdate = new HDate(day, monthNum, currentYear + 1)
          }
          
          const gregorianDate = hdate.greg()
          
          return { ...event, daysUntil, hebrewDay: day, hebrewMonth: monthName, gregorianDate }
        }
      }
      return null
    }).filter(e => e !== null)

    // Get the next 3 upcoming events
    const upcoming = eventsWithDates
      .filter(e => e.daysUntil >= 0)
      .sort((a, b) => a.daysUntil - b.daysUntil)
      .slice(0, 3)
    
    setUpcomingEvents(upcoming)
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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                      {event.daysUntil === 0 ? 'Today!' : `In ${event.daysUntil} days`}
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
          <p className="text-center text-muted-foreground text-xl">
            No upcoming events found with valid Hebrew dates.
          </p>
        )}
      </div>
    </div>
  )
}
