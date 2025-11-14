"use client"

import Link from "next/link"
import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { rebbeNames } from "@/lib/timeline-data"

export function HeaderMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    // This container holds the links and the dropdown
    <div className="flex items-center space-x-4">
      
      {/* 1. NEW LINK: Support Us */}
      <Link 
        href="/donate" 
        className="px-4 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
      >
        Support Us
      </Link>
      
      {/* 2. EXISTING LINK: Upcoming Events (Assumed link) */}
      <Link 
        href="/upcoming" 
        className="px-4 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
      >
        Upcoming Events
      </Link>

      {/* 3. ORIGINAL REBBEIM DROPDOWN */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
        >
          Rebbeim
          <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
        </button>
        
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-lg z-50 overflow-hidden">
              {rebbeNames.map((name) => (
                <Link
                  key={name}
                  href={`/rebbe/${name.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block px-4 py-3 hover:bg-accent/10 transition-colors text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {name}
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
