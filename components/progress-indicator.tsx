"use client"

import type { TimelineEvent } from "@/lib/timeline-data"

interface ProgressIndicatorProps {
  events: TimelineEvent[]
  currentIndex: number
}

export function ProgressIndicator({ events, currentIndex }: ProgressIndicatorProps) {
  const progress = ((currentIndex + 1) / events.length) * 100

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
      <div className="relative h-96 w-1 bg-muted rounded-full overflow-hidden">
        {/* Progress Bar */}
        <div
          className="absolute top-0 left-0 w-full bg-accent transition-all duration-500 ease-out"
          style={{ height: `${progress}%` }}
        />

        {/* Event Dots */}
        {events.map((event, index) => {
          const position = ((index + 1) / events.length) * 100
          const isActive = index === currentIndex
          const isPast = index < currentIndex

          return (
            <button
              key={index}
              onClick={() => {
                const panel = document.getElementById(`panel-${index}`)
                panel?.scrollIntoView({ behavior: "smooth" })
              }}
              className="absolute left-1/2 -translate-x-1/2 group"
              style={{ top: `${position}%` }}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  isActive ? "bg-accent scale-150" : isPast ? "bg-accent/60" : "bg-muted-foreground/40"
                }`}
              />

              {/* Tooltip */}
              <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                <div className="bg-popover text-popover-foreground px-3 py-2 rounded-md shadow-lg text-sm">
                  {event.year} – {event.title}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
