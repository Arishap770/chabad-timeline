"use client"

import { useState, useEffect } from "react"
import { TimelinePanel } from "@/components/timeline-panel"
import { QuoteInterlude } from "@/components/quote-interlude"
import { ProgressIndicator } from "@/components/progress-indicator"
import { NavigationDots } from "@/components/navigation-dots"
import { SearchBar } from "@/components/search-bar"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { YearTimeline } from "@/components/year-timeline"
import { ScrollQuote } from "@/components/scroll-quote"
import { timelineEvents, quotes } from "@/lib/timeline-data"
import Link from 'next/link';

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const nextKey = isMobile ? "ArrowDown" : "ArrowRight"
      const prevKey = isMobile ? "ArrowUp" : "ArrowLeft"

      if (e.key === nextKey && currentIndex < timelineEvents.length - 1) {
        const nextPanel = document.getElementById(`panel-${currentIndex + 1}`)
        nextPanel?.scrollIntoView({ behavior: "smooth" })
      } else if (e.key === prevKey && currentIndex > 0) {
        const prevPanel = document.getElementById(`panel-${currentIndex - 1}`)
        prevPanel?.scrollIntoView({ behavior: "smooth" })
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentIndex, isMobile])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setCurrentIndex(index)
          }
        })
      },
      { threshold: 0.5 },
    )

    const panels = document.querySelectorAll(".timeline-panel")
    panels.forEach((panel) => observer.observe(panel))

    return () => observer.disconnect()
  }, [])

  const handleSearch = (query: string) => {
    const index = timelineEvents.findIndex(
      (event) =>
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.description.toLowerCase().includes(query.toLowerCase()),
    )
    if (index !== -1) {
      const panel = document.getElementById(`panel-${index}`)
      panel?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="relative bg-background text-foreground">
     <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6">
  <h1 className="font-serif text-2xl font-bold text-primary">Chabad Timeline</h1>
83    <div className="flex items-center gap-4">
84      {/* --- Upcoming Events Link --- */}
85      <Link 
86        href="/upcoming"
87        className="px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
88      >
89        Upcoming Events
90      </Link>
91      {/* ---------------------------- */}
92      <SearchBar onSearch={handleSearch} />
93      <DarkModeToggle isDark={isDarkMode} onToggle={setIsDarkMode} />
94    </div>
</div>
        </div>

        {/* Progress Indicator */}
        <ProgressIndicator events={timelineEvents} currentIndex={currentIndex} />

        <YearTimeline events={timelineEvents} currentIndex={currentIndex} />

        {/* Navigation Dots */}
        <NavigationDots total={timelineEvents.length} current={currentIndex} />

        <ScrollQuote />

        <div
          className={`h-screen ${isMobile ? "snap-y snap-mandatory overflow-y-scroll" : "snap-x snap-mandatory overflow-x-scroll flex"}`}
        >
          {timelineEvents.map((event, index) => (
            <div key={index} className={`snap-start ${isMobile ? "" : "shrink-0 w-screen"}`}>
              <TimelinePanel event={event} index={index} isDarkMode={isDarkMode} />
              {/* Quote Interlude between events */}
              {index < timelineEvents.length - 1 && index % 2 === 1 && (
                <QuoteInterlude quote={quotes[Math.floor(index / 2) % quotes.length]} />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
