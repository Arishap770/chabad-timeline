"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { rebbeNames } from "@/lib/timeline-data"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 hover:bg-accent/10 rounded-lg transition-colors text-foreground"
        aria-label="Menu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black/50 z-[60]" 
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-80 bg-background border-l border-border z-[70] overflow-y-auto shadow-xl">
            <div className="p-6">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold text-foreground">Menu</h2>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-2 hover:bg-accent/10 rounded-lg"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="space-y-1">
                <Link 
                  href="/upcoming" 
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
                >
                  Upcoming Events
                </Link>
                
                <Link 
                  href="/calendar" 
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
                >
                  Calendar
                </Link>
                
                <Link 
                  href="/feedback" 
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
                >
                  Feedback
                </Link>
                
                <Link 
                  href="/donate" 
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium"
                >
                  Support Us
                </Link>

                <div className="pt-4 mt-4 border-t border-border">
                  <p className="px-4 py-2 text-sm font-semibold text-muted-foreground">Rebbeim</p>
                  {rebbeNames.map((name) => (
                    <Link
                      key={name}
                      href={`/rebbe/${name.toLowerCase().replace(/\s+/g, "-")}`}
                      onClick={() => setIsOpen(false)}
                      className="block px-4 py-3 rounded-lg hover:bg-accent/10 transition-colors text-foreground"
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  )
}
