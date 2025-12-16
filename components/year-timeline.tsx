"use client"

import type { TimelineEvent } from "@/lib/timeline-data"

interface YearTimelineProps {
  events: TimelineEvent[]
  currentIndex: number
}

export function YearTimeline({ events, currentIndex }: YearTimelineProps) {
  const handleYearClick = (index: number) => {
    const panel = document.getElementById(`panel-${index}`)
    panel?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-transparent">
      <div className="relative px-8 py-2 overflow-x-auto scrollbar-hide" ref={(el) => {
        if (el) {
          // Scroll to center the current event
          setTimeout(() => {
            const currentButton = el.querySelector(`[data-event-index="${currentIndex}"]`)
            if (currentButton) {
              const container = el
              const scrollLeft = (currentButton as HTMLElement).offsetLeft - container.clientWidth / 2 + (currentButton as HTMLElement).clientWidth / 2
              container.scrollLeft = Math.max(0, scrollLeft)
            }
          }, 0)
        }
      }}>
        <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-accent/20 via-accent to-accent/20" />

        {/* Timeline events */}
        <div className="flex items-center gap-6 min-w-max">
          {events.map((event, index) => (
            <div key={index} className="relative flex flex-col items-center" data-event-index={index}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-4 bg-border" />

              <button
                onClick={() => handleYearClick(index)}
                data-event-index={index}
                className={`relative top-4 w-3 h-3 rounded-full border transition-all duration-300 z-10 ${
                  currentIndex === index
                    ? "bg-accent border-accent scale-125 shadow-md shadow-accent/50"
                    : "bg-background border-border hover:border-accent hover:scale-110"
                }`}
              />

              <button
                onClick={() => handleYearClick(index)}
                className="mt-6 group text-center transition-all duration-300"
              >
                <div
                  className={`rounded px-2 py-1 transition-all duration-300 ${
                    currentIndex === index ? "bg-accent/10 border border-accent" : "hover:bg-card/50"
                  }`}
                >
                  {/* Year - always visible */}
                  <div
                    className={`font-serif text-sm font-bold transition-colors duration-300 ${
                      currentIndex === index ? "text-accent" : "text-foreground group-hover:text-accent"
                    }`}
                  >
                    {event.year}
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      currentIndex === index
                        ? "max-h-20 opacity-100 mt-1"
                        : "max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 group-hover:mt-1"
                    }`}
                  >
                    <div className="text-xs text-muted-foreground mb-0.5">{event.hebrewDate}</div>
                    <div className="text-xs text-foreground/80 leading-snug max-w-[140px]">{event.title}</div>
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
