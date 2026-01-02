"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { rebbeNames } from "@/lib/timeline-data"

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [rebbeimOpen, setRebbeimOpen] = useState(false)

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
          <div className="fixed top-16 left-4 right-4 bg-background border border-border z-[70] shadow-xl rounded-lg max-h-[85vh] overflow-y-auto">
            <div className="p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-bold text-foreground">Menu</h2>
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="p-1.5 hover:bg-accent/10 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-0.5">
                <Link 
                  href="/upcoming" 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium text-sm"
                >
                  Upcoming Events
                </Link>
                
                <Link 
                  href="/calendar" 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium text-sm"
                >
                  Calendar
                </Link>
                
                <Link 
                  href="/maps" 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium text-sm"
                >
                  Map
                </Link>
                
                <div>
                  <button
                    onClick={() => setRebbeimOpen(!rebbeimOpen)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium text-sm"
                  >
                    Rebbeim
                    <ChevronDown className={`w-4 h-4 transition-transform ${rebbeimOpen ? "rotate-180" : ""}`} />
                  </button>
                  
                  {rebbeimOpen && (
                    <div className="mt-1 space-y-0.5">
                      {rebbeNames.map((name) => (
                        <Link
                          key={name}
                          href={`/rebbe/${name.toLowerCase().replace(/\s+/g, "-")}`}
                          onClick={() => setIsOpen(false)}
                          className="block px-5 py-1.5 rounded-lg hover:bg-accent/10 transition-colors text-foreground text-sm"
                        >
                          {name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-t border-border my-2" />
                
                <Link 
                  href="/feedback" 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium text-sm"
                >
                  Feedback
                </Link>
                
                <Link 
                  href="/donate" 
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-accent/10 transition-colors text-foreground font-medium text-sm"
                >
                  Support Us
                </Link>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  )
}
