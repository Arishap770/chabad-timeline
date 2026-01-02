"use client"

import Link from "next/link"
import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EventMap } from "@/components/event-map"
import { timelineEvents } from "@/lib/timeline-data"

export default function MapsPage() {
  const [showInfo, setShowInfo] = useState(true)

  return (
    <div className="relative h-screen w-screen">
      <EventMap events={timelineEvents} />

      {/* Header with back button */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 border-b border-slate-700 p-4">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <h1 className="font-serif text-2xl font-bold text-white">Chabad Events Map</h1>
          <Link href="/">
            <Button variant="outline" className="bg-slate-900 border-slate-700">
              Back to Timeline
            </Button>
          </Link>
        </div>
      </div>

      {/* Info box */}
      {showInfo && (
        <div className="fixed bottom-8 left-8 z-40 max-w-xs bg-black/90 border border-slate-700 rounded-lg p-4">
          <div className="flex items-start justify-between mb-2">
            <h2 className="font-bold text-white">Interactive Map</h2>
            <button
              onClick={() => setShowInfo(false)}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Close info box"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <p className="text-sm text-slate-300">
            Click on any marker to see the events that occurred at that location. This map shows major locations in Chabad history from the birth of the Alter Rebbe to the present day.
          </p>
        </div>
      )}
    </div>
  )
}
