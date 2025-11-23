"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { TimelinePanel } from "@/components/timeline-panel"
import { QuoteInterlude } from "@/components/quote-interlude"
import { ProgressIndicator } from "@/components/progress-indicator"
import { NavigationDots } from "@/components/navigation-dots"
import { SearchBar } from "@/components/search-bar"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { YearTimeline } from "@/components/year-timeline"
import { ScrollQuote } from "@/components/scroll-quote"
import { HeaderMenu } from "@/components/header-menu"
import { MobileMenu } from "@/components/mobile-menu"
import { timelineEvents, quotes } from "@/lib/timeline-data"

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
        {/* Header Controls */}
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-6 bg-background/95 backdrop-blur-sm">
          <h1 className="font-serif text-2xl font-bold text-primary">Chabad Timeline</h1>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/feedback">
              <Button variant="ghost" className="font-medium">
                Feedback
              </Button>
            </Link>
            <Link href="/donate">
              <Button variant="ghost" className="font-medium">
                Support Us
              </Button>
            </Link>
            <Link href="/upcoming">
              <Button variant="ghost" className="font-medium">
                Upcoming Events
              </Button>
            </Link>
            <HeaderMenu />
            <SearchBar onSearch={handleSearch} />
            <DarkModeToggle isDark={isDarkMode} onToggle={setIsDarkMode} />
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-2">
            <DarkModeToggle isDark={isDarkMode} onToggle={setIsDarkMode} />
            <MobileMenu />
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

        {/* Navigation Arrows */}
        {!isMobile && (
          <>
            <button
              onClick={() => {
                if (currentIndex > 0) {
                  const prevPanel = document.getElementById(`panel-${currentIndex - 1}`)
                  prevPanel?.scrollIntoView({ behavior: "smooth" })
                }
              }}
              disabled={currentIndex === 0}
              className="fixed left-8 top-1/2 -translate-y-1/2 z-50 bg-card/80 hover:bg-card p-4 rounded-full shadow-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => {
                if (currentIndex < timelineEvents.length - 1) {
                  const nextPanel = document.getElementById(`panel-${currentIndex + 1}`)
                  nextPanel?.scrollIntoView({ behavior: "smooth" })
                }
              }}
              disabled={currentIndex === timelineEvents.length - 1}
              className="fixed right-8 top-1/2 -translate-y-1/2 z-50 bg-card/80 hover:bg-card p-4 rounded-full shadow-lg transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
