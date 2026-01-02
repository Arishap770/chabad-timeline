"use client"

import { useEffect, useRef, useState } from "react"

interface QuoteInterludeProps {
  quote: string
}

export function QuoteInterlude({ quote }: QuoteInterludeProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className="hidden md:flex h-screen w-full snap-start snap-always items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5"
    >
      <div
        className={`max-w-3xl px-6 text-center transition-all duration-1000 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        <div className="text-6xl text-accent mb-8">"</div>
        <p className="font-serif text-3xl lg:text-4xl text-foreground leading-relaxed text-balance italic">{quote}</p>
        <div className="text-6xl text-accent mt-8 rotate-180">"</div>
      </div>
    </div>
  )
}
