"use client"

import { useState } from "react"
import { ChevronDown, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RebbeFilterProps {
  onFilterChange: (filters: string[]) => void
}

const REBBEIM = [
  "Alter Rebbe",
  "Mitteler Rebbe",
  "Tzemach Tzedek",
  "Rebbe Maharash",
  "Rebbe Rashab",
  "Frierdiker Rebbe",
  "Lubavitcher Rebbe",
]

export function RebbeFilter({ onFilterChange }: RebbeFilterProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedRebbeim, setSelectedRebbeim] = useState<string[]>([])

  const toggleRebbeFilter = (rebbe: string) => {
    const newSelected = selectedRebbeim.includes(rebbe)
      ? selectedRebbeim.filter((r) => r !== rebbe)
      : [...selectedRebbeim, rebbe]
    
    setSelectedRebbeim(newSelected)
    onFilterChange(newSelected)
  }

  const clearFilters = () => {
    setSelectedRebbeim([])
    onFilterChange([])
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="gap-2 text-xs sm:text-sm"
      >
        Filter by Rebbe
        {selectedRebbeim.length > 0 && (
          <span className="bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
            {selectedRebbeim.length}
          </span>
        )}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div className="absolute top-full right-0 mt-2 w-64 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden">
            <div className="p-3 border-b border-border flex items-center justify-between">
              <span className="font-semibold text-sm">Filter by Rebbe</span>
              {selectedRebbeim.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="h-auto py-1 px-2 text-xs"
                >
                  Clear All
                </Button>
              )}
            </div>

            <div className="max-h-96 overflow-y-auto">
              {REBBEIM.map((rebbe) => (
                <label
                  key={rebbe}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-accent cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedRebbeim.includes(rebbe)}
                    onChange={() => toggleRebbeFilter(rebbe)}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="text-sm">{rebbe}</span>
                </label>
              ))}
            </div>

            {selectedRebbeim.length > 0 && (
              <div className="p-3 border-t border-border bg-muted/50">
                <div className="flex flex-wrap gap-2">
                  {selectedRebbeim.map((rebbe) => (
                    <span
                      key={rebbe}
                      className="inline-flex items-center gap-1 bg-primary text-primary-foreground px-2 py-1 rounded-md text-xs"
                    >
                      {rebbe}
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleRebbeFilter(rebbe)
                        }}
                        className="hover:bg-primary-foreground/20 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
