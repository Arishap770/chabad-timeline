"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { timelineEvents } from "@/lib/timeline-data"
import { HDate, HebrewCalendar, months } from "@hebcal/core"

interface EventsByDate {
  [key: string]: Array<{
    title: string
    year: string
    description: string
    image: string
    eventId?: string
    location?: string
  }>
}

export default function CalendarPage() {
  const [currentHebrewDate, setCurrentHebrewDate] = useState<HDate | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [eventsByDate, setEventsByDate] = useState<EventsByDate>({})
  const [currentMonth, setCurrentMonth] = useState(0)
  const [currentYear, setCurrentYear] = useState(0)

  useEffect(() => {
    const today = new HDate()
    setCurrentHebrewDate(today)
    setCurrentMonth(today.getMonth())
    setCurrentYear(today.getFullYear())

    // Group events by Hebrew date (day + month)
    const grouped: EventsByDate = {}
    
    timelineEvents.forEach(event => {
      const parts = event.hebrewDate.split(" ")
      if (parts.length >= 2) {
        const day = parseInt(parts[0])
        const monthName = parts[1]
        const dateKey = `${day}-${monthName}`
        
        if (!grouped[dateKey]) {
          grouped[dateKey] = []
        }
        
        grouped[dateKey].push({
          title: event.title,
          year: event.year,
          description: event.description,
          image: event.image || "/placeholder.svg",
          eventId: event.eventId,
          location: event.location
        })
      }
    })
    
    setEventsByDate(grouped)
  }, [])

  const getMonthName = (monthNum: number) => {
    const monthNames = [
      "Nisan", "Iyyar", "Sivan", "Tamuz", "Av", "Elul",
      "Tishrei", "Cheshvan", "Kislev", "Tevet", "Shevat", "Adar"
    ]
    return monthNames[monthNum - 1] || ""
  }

  const getDaysInMonth = (month: number, year: number) => {
    const hd = new HDate(1, month, year)
    return hd.daysInMonth()
  }

  const handlePrevMonth = () => {
    let newMonth = currentMonth - 1
    let newYear = currentYear
    
    if (newMonth < 1) {
      newMonth = 12
      newYear--
    }
    
    setCurrentMonth(newMonth)
    setCurrentYear(newYear)
  }

  const handleNextMonth = () => {
    let newMonth = currentMonth + 1
    let newYear = currentYear
    
    if (newMonth > 12) {
      newMonth = 1
      newYear++
    }
    
    setCurrentMonth(newMonth)
    setCurrentYear(newYear)
  }

  const handleDateClick = (day: number) => {
    const monthName = getMonthName(currentMonth)
    const dateKey = `${day}-${monthName}`
    setSelectedDate(dateKey)
  }

  const daysInMonth = getDaysInMonth(currentMonth, currentYear)
  const monthName = getMonthName(currentMonth)

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold mb-2 text-center">Hebrew Calendar</h1>
        <p className="text-center text-muted-foreground mb-8">
          Click on a date to see related Chabad events
        </p>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <div className="bg-card rounded-lg shadow-xl p-6">
            {/* Month Navigation */}
            <div className="flex items-center justify-between mb-6">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handlePrevMonth}
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <div className="text-center">
                <h2 className="text-2xl font-bold">{monthName} {currentYear}</h2>
                {currentHebrewDate && currentMonth === currentHebrewDate.getMonth() && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Today: {currentHebrewDate.getDate()} {getMonthName(currentHebrewDate.getMonth())}
                  </p>
                )}
              </div>
              
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleNextMonth}
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
              {/* Day Headers */}
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                <div key={day} className="text-center font-semibold text-sm text-muted-foreground p-2">
                  {day}
                </div>
              ))}
              
              {/* Calendar Days */}
              {Array.from({ length: daysInMonth }, (_, i) => {
                const day = i + 1
                const dateKey = `${day}-${monthName}`
                const hasEvents = eventsByDate[dateKey] && eventsByDate[dateKey].length > 0
                const isSelected = selectedDate === dateKey
                const isToday = currentHebrewDate && 
                                currentHebrewDate.getDate() === day && 
                                currentHebrewDate.getMonth() === currentMonth &&
                                currentHebrewDate.getFullYear() === currentYear
                
                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`
                      aspect-square p-2 rounded-lg text-center transition-all
                      ${hasEvents ? 'bg-primary/20 hover:bg-primary/30 font-bold' : 'hover:bg-accent/10'}
                      ${isSelected ? 'ring-2 ring-primary bg-primary/30' : ''}
                      ${isToday ? 'border-2 border-accent' : ''}
                      relative
                    `}
                  >
                    <span className="text-sm">{day}</span>
                    {hasEvents && (
                      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Events Section */}
          <div className="bg-card rounded-lg shadow-xl p-6">
            <h3 className="text-2xl font-bold mb-4">
              {selectedDate ? `Events on ${selectedDate.replace('-', ' ')}` : 'Select a Date'}
            </h3>
            
            {selectedDate && eventsByDate[selectedDate] ? (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {eventsByDate[selectedDate].map((event, idx) => (
                  <Link 
                    key={idx} 
                    href={event.eventId ? `/event/${event.eventId}` : "/"}
                    className="block bg-background rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                  >
                    <div className="aspect-video relative">
                      <img 
                        src={event.image} 
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-sm text-primary font-bold mb-1">{event.year}</div>
                      {event.location && (
                        <div className="text-xs text-muted-foreground mb-2">📍 {event.location}</div>
                      )}
                      <h4 className="font-bold text-lg mb-2">{event.title}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : selectedDate ? (
              <p className="text-muted-foreground text-center py-8">
                No events recorded for this date.
              </p>
            ) : (
              <p className="text-muted-foreground text-center py-8">
                Click on a date in the calendar to see related Chabad events.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
