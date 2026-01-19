"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { timelineEvents } from "@/lib/timeline-data"
import type { TimelineEvent } from "@/lib/timeline-data"

interface SearchBarProps {
  onSearch: (query: string) => void
  onResultsVisibilityChange?: (visible: boolean) => void
}

export function SearchBar({ onSearch, onResultsVisibilityChange }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Array<{ event: TimelineEvent; index: number }>>([])
  const [showResults, setShowResults] = useState(false)
  const [mounted, setMounted] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      // Don't close if clicking on a result button or its children
      if (target.closest('button[type="button"]')) {
        return
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setShowResults(false)
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowResults(false)
        setQuery("")
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleEscape)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleEscape)
    }
  }, [])

  useEffect(() => {
    onResultsVisibilityChange?.(showResults)
  }, [showResults])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setQuery(value)

    if (value.trim().length > 0) {
      const filtered = timelineEvents
        .map((event, index) => ({ event, index }))
        .filter(({ event }) =>
          event.title.toLowerCase().includes(value.toLowerCase()) ||
          event.description.toLowerCase().includes(value.toLowerCase()) ||
          event.year.includes(value) ||
          event.hebrewDate.toLowerCase().includes(value.toLowerCase())
        )
      console.log('Filtered results:', filtered.map(r => ({ title: r.event.title, index: r.index })))
      setResults(filtered)
      setShowResults(true)
    } else {
      setResults([])
      setShowResults(false)
    }
  }

  const handleSelectEvent = (eventIndex: number) => {
    console.log('Navigating to event index:', eventIndex)
    setShowResults(false)
    setQuery("")
    setResults([])
    router.push(`/?event=${eventIndex}`)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (results.length > 0) {
      handleSelectEvent(results[0].index)
    }
  }

  return (
    <>
      <div ref={searchRef} className="relative w-full">
        <form onSubmit={handleSubmit} className="relative">
          <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 sm:w-5 h-4 sm:h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search events..."
            value={query}
            onChange={handleInputChange}
            className="pl-10 sm:pl-12 pr-3 sm:pr-4 h-10 sm:h-12 text-sm sm:text-base bg-background/60 backdrop-blur-sm border-border/50 focus:border-primary w-full rounded-full"
          />
        </form>
      </div>

      {/* Full Screen Search Results Overlay */}
      {mounted && showResults && createPortal(
        <div className="fixed inset-0 bg-background text-foreground z-[9999] overflow-y-auto">
          <div className="max-w-6xl mx-auto p-4 sm:p-6 md:p-12">
            {/* Header */}
            <div className="flex items-center gap-3 sm:gap-6 mb-8 sm:mb-12">
              <Search className="w-6 sm:w-8 h-6 sm:h-8 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                value={query}
                onChange={handleInputChange}
                autoFocus
                placeholder="Search Chabad history..."
                className="flex-1 bg-transparent border-b-2 border-border/50 focus:border-primary outline-none text-xl sm:text-3xl md:text-4xl py-2 sm:py-3 font-light placeholder:text-muted-foreground/40"
              />
              <button
                onClick={() => {
                  setShowResults(false)
                  setQuery("")
                }}
                className="p-2 sm:p-3 hover:bg-accent/10 rounded-full transition-colors flex-shrink-0"
                aria-label="Close search"
              >
                <X className="w-5 sm:w-7 h-5 sm:h-7" />
              </button>
            </div>

            {/* Results Count */}
            {results.length > 0 && (
              <p className="text-muted-foreground mb-6 sm:mb-8 text-base sm:text-lg">
                {results.length} {results.length === 1 ? 'event' : 'events'}
              </p>
            )}

            {/* Search Results Grid */}
            {results.length > 0 ? (
              <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {results.map(({ event, index }, idx) => (
                    <button
                      key={idx}
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        console.log('CLICK HANDLER FIRED - Event:', event.title, 'Index:', index)
                        handleSelectEvent(index)
                      }}
                      type="button"
                      className="group text-left bg-card/50 hover:bg-card transition-all border border-border/50 hover:border-primary/50 rounded-xl overflow-hidden hover:scale-[1.02] hover:shadow-2xl"
                    >
                      <div className="aspect-video relative overflow-hidden">
                        <img 
                          src={event.image || "/placeholder.svg"} 
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3">
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-white drop-shadow-lg">{event.year}</span>
                            <span className="text-sm text-white/90">{event.hebrewDate}</span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 sm:p-5">
                        <h4 className="font-semibold text-base sm:text-lg line-clamp-2 group-hover:text-primary transition-colors">{event.title}</h4>
                      </div>
                    </button>
                  ))}
              </div>
            ) : query.trim().length > 0 ? (
              <div className="text-center py-20 sm:py-32">
                <div className="inline-flex items-center justify-center w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-muted/50 mb-4 sm:mb-6">
                  <Search className="w-8 sm:w-10 h-8 sm:h-10 text-muted-foreground" />
                </div>
                <p className="text-xl sm:text-2xl text-foreground/60 font-light">No events found</p>
                <p className="text-sm sm:text-base text-muted-foreground mt-2">Try searching for a different term</p>
              </div>
            ) : (
              <div className="text-center py-20 sm:py-32">
                <div className="inline-flex items-center justify-center w-16 sm:w-20 h-16 sm:h-20 rounded-full bg-primary/10 mb-4 sm:mb-6">
                  <Search className="w-8 sm:w-10 h-8 sm:h-10 text-primary" />
                </div>
                <p className="text-xl sm:text-2xl text-foreground/60 font-light">Start typing to search</p>
                <p className="text-sm sm:text-base text-muted-foreground mt-2">Search by year, title, or event description</p>
              </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </>
  )
}
