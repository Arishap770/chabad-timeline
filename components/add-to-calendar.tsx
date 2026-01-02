"use client"

import { Calendar, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AddToCalendarProps {
  title: string
  description: string
  location?: string
  hebrewDate: string
  gregorianDate: Date
}

export function AddToCalendar({ title, description, location, hebrewDate, gregorianDate }: AddToCalendarProps) {
  const formatDate = (date: Date) => {
    return date.toISOString().replace(/-|:|\.\d+/g, '').slice(0, 15) + 'Z'
  }

  const startDate = formatDate(gregorianDate)
  // End date is same day, 1 hour later for all-day event handling
  const endDateTime = new Date(gregorianDate.getTime() + 60 * 60 * 1000)
  const endDate = formatDate(endDateTime)

  const eventDetails = {
    title: `${title} (${hebrewDate})`,
    description: description,
    location: location || '',
    start: startDate,
    end: endDate,
  }

  // Google Calendar URL
  const googleUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventDetails.title)}&details=${encodeURIComponent(eventDetails.description)}&location=${encodeURIComponent(eventDetails.location)}&dates=${eventDetails.start}/${eventDetails.end}`

  // Outlook Calendar URL
  const outlookUrl = `https://outlook.live.com/calendar/0/deeplink/compose?subject=${encodeURIComponent(eventDetails.title)}&body=${encodeURIComponent(eventDetails.description)}&location=${encodeURIComponent(eventDetails.location)}&startdt=${gregorianDate.toISOString()}&enddt=${endDateTime.toISOString()}`

  // ICS file content for Apple Calendar and others
  const generateICS = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Chabad Timeline//EN',
      'BEGIN:VEVENT',
      `DTSTART:${eventDetails.start}`,
      `DTEND:${eventDetails.end}`,
      `SUMMARY:${eventDetails.title}`,
      `DESCRIPTION:${eventDetails.description}`,
      `LOCATION:${eventDetails.location}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n')

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `${title.replace(/\s+/g, '-').toLowerCase()}.ics`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => window.open(googleUrl, '_blank')}
        className="flex items-center gap-2"
      >
        <Calendar className="w-4 h-4" />
        Google
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={() => window.open(outlookUrl, '_blank')}
        className="flex items-center gap-2"
      >
        <Calendar className="w-4 h-4" />
        Outlook
      </Button>
      
      <Button
        variant="outline"
        size="sm"
        onClick={generateICS}
        className="flex items-center gap-2"
      >
        <Download className="w-4 h-4" />
        Apple/iCal
      </Button>
    </div>
  )
}
