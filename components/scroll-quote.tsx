"use client"

import { useEffect, useState } from "react"

export function ScrollQuote() {
  const [showQuote, setShowQuote] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        // On desktop, show when user scrolls down vertically
        if (window.scrollY > 50) {
          setShowQuote(true)
        } else {
          setShowQuote(false)
        }
      }
    }

    handleScroll()

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("wheel", handleScroll)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("wheel", handleScroll)
    }
  }, [])

  if (typeof window !== "undefined" && window.innerWidth < 768) {
    return null
  }

  return (
    <div
      className={`hidden md:block fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none transition-all duration-700 ${
        showQuote ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`}
    >
      <div className="bg-background/95 backdrop-blur-sm border-2 border-accent rounded-lg p-8 max-w-2xl shadow-2xl">
        <p className="font-serif text-2xl md:text-3xl text-center text-foreground leading-relaxed">
          "The light of Chabad is meant to shine everywhere, in every generation, for every Jew"
        </p>
      </div>
    </div>
  )
}
