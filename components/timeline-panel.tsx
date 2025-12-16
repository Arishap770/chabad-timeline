"use client"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ChevronDown, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { TimelineEvent } from "@/lib/timeline-data"

interface TimelinePanelProps {
  event: TimelineEvent
  index: number
  isDarkMode: boolean
}

export function TimelinePanel({ event, index, isDarkMode }: TimelinePanelProps) {
  const [isVisible, setIsVisible] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )
    if (panelRef.current) {
      observer.observe(panelRef.current)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <div
      id={`panel-${index}`}
      data-index={index}
      ref={panelRef}
      className="timeline-panel relative h-screen w-full snap-start snap-always flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          className={`w-full h-full object-cover object-center transition-all duration-1000 ${
            isVisible ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Text Content - 40% */}
          <div
            className={`lg:col-span-2 space-y-6 transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
          >
            {/* Dates */}
            <div className="space-y-2">
              <div className="text-accent font-bold text-lg tracking-wide">{event.hebrewDate}</div>
              <div className="text-primary font-serif text-5xl lg:text-6xl font-bold leading-tight">{event.year}</div>
            </div>

            {/* Title */}
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground leading-tight text-balance">
              {event.title}
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{event.description}</p>

            {/* Tags, Location, and Tachanun */}
            {(event.tags && event.tags.length > 0) || event.location || event.tachanun !== undefined ? (
              <div className="flex flex-wrap gap-2">
                {/* Location Badge */}
                {event.location && (
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    📍 {event.location}
                  </span>
                )}

                {/* Rebbe Tags */}
                {event.tags && event.tags.length > 0 && event.tags.map((tag, i) => (
                  <Link 
                    key={i} 
                    href={`/rebbe/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                    className="px-3 py-1 bg-white text-black rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    {tag}
                  </Link>
                ))}

                {/* Tachanun Badge */}
                {event.tachanun !== undefined && (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    event.tachanun 
                      ? "bg-blue-100 text-blue-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {event.tachanun ? "Say Tachanun" : "No Tachanun"}
                  </span>
                )}
              </div>
            ) : null}

            {/* Learn More Button - Only if event has eventId */}
            {event.eventId && (
              <Link href={`/event/${event.eventId}`} className="ml-auto">
                <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                  Learn More
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            )}
          </div>

          {/* Image Space - 60% */}
          <div className="lg:col-span-3 hidden lg:block" />
        </div>
      </div>

      {/* Scroll Indicator */}
      {index === 0 && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-accent" />
        </div>
      )}
    </div>
  )
}
