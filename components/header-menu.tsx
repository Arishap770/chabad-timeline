"use client"

import Link from "next/link"
import { useState } from "react"
import { ChevronDown, Menu } from "lucide-react"
import { rebbeNames } from "@/lib/timeline-data"
import { Button } from "@/components/ui/button"

export function HeaderMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [rebbeimOpen, setRebbeimOpen] = useState(false)

  return (
    <div className="relative">
      <Button
        variant="ghost"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2"
      >
        <Menu className="w-5 h-5" />
        <span className="hidden lg:inline">Menu</span>
      </Button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => {
              setIsOpen(false)
              setRebbeimOpen(false)
            }}
          />
          <div className="absolute top-full right-0 mt-2 w-64 bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden">
            <div className="py-2">
              {/* Upcoming Events */}
              <Link
                href="/upcoming"
                className="block px-4 py-3 hover:bg-accent/10 transition-colors text-foreground font-medium"
                onClick={() => setIsOpen(false)}
              >
                Upcoming Events
              </Link>
              
              {/* Calendar */}
              <Link
                href="/calendar"
                className="block px-4 py-3 hover:bg-accent/10 transition-colors text-foreground font-medium"
                onClick={() => setIsOpen(false)}
              >
                Calendar
              </Link>
              
              {/* Map Link */}
              <Link
                href="/maps"
                className="block px-4 py-3 hover:bg-accent/10 transition-colors text-foreground font-medium"
                onClick={() => setIsOpen(false)}
              >
                Map
              </Link>
              
              {/* Rebbeim Submenu */}
              <div>
                <button
                  onClick={() => setRebbeimOpen(!rebbeimOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-accent/10 transition-colors text-foreground font-medium"
                >
                  Rebbeim
                  <ChevronDown className={`w-4 h-4 transition-transform ${rebbeimOpen ? "rotate-180" : ""}`} />
                </button>
                
                {rebbeimOpen && (
                  <div className="bg-accent/5 border-l-2 border-primary ml-4">
                    {rebbeNames.map((name) => (
                      <Link
                        key={name}
                        href={`/rebbe/${name.toLowerCase().replace(/\s+/g, "-")}`}
                        className="block px-4 py-2 hover:bg-accent/10 transition-colors text-foreground text-sm"
                        onClick={() => {
                          setIsOpen(false)
                          setRebbeimOpen(false)
                        }}
                      >
                        {name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-border my-2" />
              
              {/* Feedback */}
              <Link
                href="/feedback"
                className="block px-4 py-3 hover:bg-accent/10 transition-colors text-foreground font-medium"
                onClick={() => setIsOpen(false)}
              >
                Feedback
              </Link>
              
              {/* Support Us */}
              <Link
                href="/donate"
                className="block px-4 py-3 hover:bg-accent/10 transition-colors text-foreground font-medium"
                onClick={() => setIsOpen(false)}
              >
                Support Us
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
