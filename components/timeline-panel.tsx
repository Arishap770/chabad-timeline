"use client"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { ChevronDown, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { TimelineEvent } from "@/lib/timeline-data"

interface TimelinePanelProps {
  event: TimelineEvent
  index: number
}

export function TimelinePanel({ event, index }: TimelinePanelProps) {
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
      className="timeline-panel relative h-screen w-full snap-start snap-always flex items-center justify-center py-8 md:py-12"
      style={{ isolation: 'isolate', contain: 'layout style' }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          className={`w-full h-full object-cover transition-all duration-1000 ${
            isVisible ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
          style={{ objectPosition: event.imagePosition || 'center center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background/100 via-background/95 to-background/60 md:to-transparent" />
      </div>

      {/* Content */}
      <div className={`relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl ${
        event.eventId === 'rebbe-rebbetzin-wedding-anniversary' ? 'mt-[-2rem]' : ''
      }`}>
        <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-start">
          {/* Text Content - 40% */}
          <div
            className={`lg:col-span-2 space-y-3 md:space-y-4 transition-all duration-1000 delay-300 pointer-events-auto ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
          >
            {/* Dates */}
            <div className="space-y-1 md:space-y-2">
              <div className="inline-block px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-md">
                <div className="text-white font-bold text-base md:text-lg tracking-wide">{event.hebrewDate}</div>
              </div>
              <div className="text-primary font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">{event.year}</div>
            </div>

            {/* Title */}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight text-balance">
              {event.title}
            </h2>

            {/* Description */}
            <p className={`text-muted-foreground leading-relaxed text-pretty ${
              event.eventId === 'mitteler-rebbe-nesius' ? 'text-sm md:text-base' : 'text-base md:text-lg'
            }`}>{event.description}</p>

            {/* Tags, Location, and Tachanun */}
            {(event.tags && event.tags.length > 0) || event.location || event.tachnun !== undefined ? (
              <div className="flex flex-wrap gap-2 pt-2">
                {/* Location Badge */}
                {event.location && (
                  <Link href="/maps">
                    <span className="px-2 py-1 md:px-3 bg-green-100 text-green-800 rounded-full text-xs md:text-sm font-medium cursor-pointer hover:bg-green-200 transition-colors">
                      📍 {event.location}
                    </span>
                  </Link>
                )}

                {/* Rebbe Tags */}
                {event.tags && event.tags.length > 0 && event.tags.map((tag, i) => (
                  <Link 
                    key={i} 
                    href={`/rebbe/${tag.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    <span className="px-2 py-1 md:px-3 bg-white text-black rounded-full text-xs md:text-sm hover:bg-gray-200 transition-colors cursor-pointer">
                      {tag}
                    </span>
                  </Link>
                ))}

                {/* Tachanun Badge */}
                {event.tachnun !== undefined && (
                  <span className={`px-2 py-1 rounded-full text-xs md:text-sm font-medium ${
                    event.tachnun 
                      ? "bg-blue-100 text-blue-800" 
                      : "bg-red-100 text-red-800"
                  }`}>
                    {event.tachnun ? "Say Tachanun" : "No Tachanun"}
                  </span>
                )}
              </div>
            ) : null}

            {/* Learn More Button */}
            {event.eventId && (
              <Link href={`/event/${event.eventId}`} className="mt-2 inline-block relative z-10 p-3">
                <Button variant="default" className="group px-8 py-4 text-base font-semibold hover:shadow-lg">
                  Learn More
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            )}
          </div>

          {/* Image Space - 60% */}
          <div className="lg:col-span-3 hidden lg:block pointer-events-none" />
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
