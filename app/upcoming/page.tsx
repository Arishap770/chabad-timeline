"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { timelineEvents } from "@/lib/timeline-data"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HDate } from "@hebcal/core"

const HEBREW_MONTH_MAP = {
  'Tishrei': 1,
  'Cheshvan': 2,
  'Kislev': 3,
  'Tevet': 4,
  'Shevat': 5,
  'Adar': 6,
  'Adar I': 6, 
  'Adar II': 7, 
  'Nisan': 8,
  'Iyar': 9,
  'Sivan': 10,
  'Tamuz': 11,
  'Av': 12,
  'Elul': 13,
};

function parseHebrewDate(hebrewDate) {
  const cleanedDate = hebrewDate.replace(/[,.]/g, '').replace(/\s+/g, ' ').trim(); 
  const parts = cleanedDate.split(" ")
  
  if (parts.length < 2) {
      return { day: 0, monthName: '', monthNum: 0 };
  }
  
  const day = parseInt(parts[0])
  
  // FAILSAFE: If the day is not a valid number (e.g., if the string starts with a non-digit)
  if (isNaN(day) || day === 0) { 
      return { day: 0, monthName: '', monthNum: 0 };
  }
  
  const monthName = parts[1]
  
  const standardizedMonth = monthName.toUpperCase()
    .replace('TEVES', 'TEVET')
    .replace('TAMMUZ', 'TAMUZ')
    .replace('TISHRI', 'TISHREI') 
    .replace('NISSAN', 'NISAN');  
    
  let monthNum = 0;
  for (const key in HEBREW_MONTH_MAP) {
      if (key.toUpperCase() === standardizedMonth) {
          monthNum = HEBREW_MONTH_MAP[key];
          break;
      }
  }

  return { day, monthName, monthNum }
}

export default function UpcomingPage() {
  const [upcomingEvent, setUpcomingEvent] = useState(null)
  const [daysUntil, setDaysUntil] = useState(null)

 useEffect(() => {
    try {
      const today = new HDate()
      
      let nextEvent = null
      let minDays = Infinity

      const eventsWithDates = timelineEvents
        .map((event) => {
          const parsed = parseHebrewDate(event.hebrewDate)
          return {
            ...event,
            hebrewDay: parsed.day,
            hebrewMonth: parsed.monthNum,
          }
        })
        .filter((event) => event.hebrewMonth > 0 && event.hebrewDay > 0) 

      eventsWithDates.forEach((event) => {
        let currentYear = today.getFullYear();
        
        if (event.hebrewDay <= 0 || event.hebrewMonth <= 0) {
            console.error("DATA INPUT INVALID: Day or Month is 0. Data:", event.hebrewDate);
            return;
        }

        let dateObj;
        
        try {
            dateObj = new HDate(event.hebrewDay, event.hebrewMonth, currentYear);
            
            if (dateObj.diffDays(today) < -1) { 
                currentYear += 1;
                dateObj = new HDate(event.hebrewDay, event.hebrewMonth, currentYear);
            }
        } catch (e) {
            console.error("HDate object creation failed. Event:", event.title, "Date string:", event.hebrewDate, "Error:", e);
            return;
        }

        const daysUntil = Math.ceil(dateObj.diffDays(today));
        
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
        if (dateObj.diffDays(today) < -1) { 
            currentYear += 1;
            dateObj = new HDate(event.hebrewDay, event.hebrewMonth, currentYear);
        }

        const daysUntil = Math.ceil(dateObj.diffDays(today));
        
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
            {daysUntil !== null && (
              <div className="text-center mb-6 text-accent font-bold text-xl">
                {daysUntil === 0 
                    ? "Today!" 
                    : `${daysUntil} days until this event`}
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
          <p className="text-center text-muted-foreground">No upcoming events found with valid Hebrew dates.</p>
        )}
      </div>
    </div>
  )
}
