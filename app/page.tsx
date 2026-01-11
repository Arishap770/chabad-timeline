"use client"

import Link from "next/link"
import { useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { TimelinePanel } from "@/components/timeline-panel"
import { QuoteInterlude } from "@/components/quote-interlude"
import { ProgressIndicator } from "@/components/progress-indicator"
import { NavigationDots } from "@/components/navigation-dots"
import { SearchBar } from "@/components/search-bar"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { YearTimeline } from "@/components/year-timeline"
import { HeaderMenu } from "@/components/header-menu"
import { MobileMenu } from "@/components/mobile-menu"
import { ChabadCentersStat } from "@/components/chabad-centers-stat"
import CombinedFilter, { type EventTypeFilter } from "@/components/combined-filter"
import { timelineEvents, quotes } from "@/lib/timeline-data"

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [searchOverlayVisible, setSearchOverlayVisible] = useState(false)
  const [rebbeFilters, setRebbeFilters] = useState<string[]>([])
  const [eventTypeFilters, setEventTypeFilters] = useState<EventTypeFilter[]>([])
  const searchParams = useSearchParams()

  // Filter events based on selected Rebbeim and event types
  const filteredEvents = useMemo(() => {
    let filtered = timelineEvents

    // Apply Rebbe filters
    if (rebbeFilters.length > 0) {
      filtered = filtered.filter((event) =>
        event.tags?.some((tag) => rebbeFilters.includes(tag))
      )
    }

    // Apply event type filters
    if (eventTypeFilters.length > 0) {
      filtered = filtered.filter((event) =>
        eventTypeFilters.includes(event.eventType)
      )
    }

    return filtered
  }, [rebbeFilters, eventTypeFilters])

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Handle event parameter from URL
  useEffect(() => {
    const eventParam = searchParams?.get('event')
    if (eventParam) {
      const eventIndex = parseInt(eventParam, 10)
      if (!isNaN(eventIndex) && eventIndex >= 0 && eventIndex < filteredEvents.length) {
        setTimeout(() => {
          const panel = document.getElementById(`panel-${eventIndex}`)
          panel?.scrollIntoView({ behavior: "smooth" })
        }, 100)
      }
    }
  }, [searchParams, filteredEvents])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const nextKey = isMobile ? "ArrowDown" : "ArrowRight"
      const prevKey = isMobile ? "ArrowUp" : "ArrowLeft"

      if (e.key === nextKey && currentIndex < filteredEvents.length - 1) {
        const nextPanel = document.getElementById(`panel-${currentIndex + 1}`)
        nextPanel?.scrollIntoView({ behavior: "smooth" })
      } else if (e.key === prevKey && currentIndex > 0) {
        const prevPanel = document.getElementById(`panel-${currentIndex - 1}`)
        prevPanel?.scrollIntoView({ behavior: "smooth" })
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentIndex, isMobile, filteredEvents])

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

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevPanel = document.getElementById(`panel-${currentIndex - 1}`)
      prevPanel?.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleNext = () => {
    if (currentIndex < filteredEvents.length - 1) {
      const nextPanel = document.getElementById(`panel-${currentIndex + 1}`)
      nextPanel?.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleFilterChange = (rebbeFilters: string[], eventTypeFilters: EventTypeFilter[]) => {
    setRebbeFilters(rebbeFilters)
    setEventTypeFilters(eventTypeFilters)
    setCurrentIndex(0)
    // Scroll to top when filter changes
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }, 100)
  }

  return (
      <div className="relative bg-background text-foreground">
        {/* Header Controls */}
        <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3">
            {/* Mobile Search Bar - Top */}
            <div className="md:hidden mb-2">
              <SearchBar onSearch={handleSearch} onResultsVisibilityChange={setSearchOverlayVisible} />
            </div>

            <div className="flex items-center justify-between gap-3 sm:gap-6">
              {/* Logo */}
              <Link href="/" className="flex-shrink-0">
                <img 
                  src="/corner-logo.png" 
                  alt="Chabad Timeline" 
                  className="h-12 sm:h-16 w-auto hover:opacity-80 transition-opacity"
                />
              </Link>
              
              <div className="hidden md:block flex-1 max-w-2xl">
                <SearchBar onSearch={handleSearch} onResultsVisibilityChange={setSearchOverlayVisible} />
              </div>

              {/* Right Side - Desktop */}
              <div className="hidden md:flex items-center gap-2 sm:gap-3 flex-shrink-0">
                <CombinedFilter onRebbeFilterChange={(rebbeFilters) => handleFilterChange(rebbeFilters, eventTypeFilters)} onEventTypeFilterChange={(eventTypeFilters) => handleFilterChange(rebbeFilters, eventTypeFilters)} />
                <HeaderMenu />
                <DarkModeToggle />
              </div>

              {/* Mobile Menu */}
              <div className="md:hidden flex items-center gap-2 flex-shrink-0">
                <DarkModeToggle />
                <MobileMenu />
              </div>
            </div>
            
            {/* Mobile Filter */}
            <div className="md:hidden mt-2">
              <CombinedFilter onRebbeFilterChange={(rebbeFilters) => handleFilterChange(rebbeFilters, eventTypeFilters)} onEventTypeFilterChange={(eventTypeFilters) => handleFilterChange(rebbeFilters, eventTypeFilters)} />
            </div>
          </div>
        </div>

        {/* Navigation Arrows - Hidden when search overlay is visible, Desktop only */}
        {!searchOverlayVisible && (
          <>
            <button
              onClick={handlePrevious}
              className="hidden md:block fixed left-4 top-1/2 -translate-y-1/2 z-40 bg-background/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-background transition-colors border border-border"
              aria-label="Previous event"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="hidden md:block fixed right-4 top-1/2 -translate-y-1/2 z-40 bg-background/80 backdrop-blur-sm p-3 rounded-full shadow-lg hover:bg-background transition-colors border border-border"
              aria-label="Next event"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        <YearTimeline events={filteredEvents} currentIndex={currentIndex} />

        <ProgressIndicator events={filteredEvents} currentIndex={currentIndex} />

        <div
          className={`h-screen ${isMobile ? "snap-y snap-mandatory overflow-y-scroll" : "snap-x snap-mandatory overflow-x-scroll overflow-y-hidden flex"}`}
          style={{ scrollSnapType: isMobile ? 'y mandatory' : 'x mandatory' }}
        >
          {filteredEvents.slice(0, -1).map((event, index) => (
            <div 
              key={index} 
              data-index={index} 
              id={`panel-wrapper-${index}`} 
              className={`snap-start ${isMobile ? "w-screen" : "shrink-0 w-screen"}`} 
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              <TimelinePanel event={event} index={index} />
              {/* Quote Interlude between events */}
              {index < filteredEvents.length - 2 && index % 2 === 1 && (
                <QuoteInterlude quote={quotes[Math.floor(index / 2) % quotes.length]} />
              )}
            </div>
          ))}
          <div 
            data-index={filteredEvents.length - 1} 
            id={`panel-wrapper-${filteredEvents.length - 1}`} 
            className={`snap-start ${isMobile ? "w-screen" : "shrink-0 w-screen"}`}
            style={{ position: 'relative', overflow: 'hidden' }}
          >
            <ChabadCentersStat title="Today - Chabad's Global Impact" isScrollPanel={true} />
          </div>
        </div>

      </div>
  )
}
