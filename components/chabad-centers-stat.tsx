"use client"

import { useEffect, useRef, useState } from 'react'

interface ChabadCentersStatProps {
  title?: string
  isScrollPanel?: boolean
}

export function ChabadCentersStat({ title = "Today - Chabad's Global Impact", isScrollPanel = false }: ChabadCentersStatProps) {
  const [count, setCount] = useState(0)
  const [shluchim, setShluchim] = useState(0)
  const [countries, setCountries] = useState(0)
  const [campuses, setCampuses] = useState(0)
  const [militaryBases, setMilitaryBases] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const targetCount = 3000
  const targetShluchim = 6000
  const targetCountries = 100
  const targetCampuses = 200
  const targetMilitaryBases = 100

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )
    if (panelRef.current) {
      observer.observe(panelRef.current)
    }
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let animationFrameIds: number[] = []

    // Main centers count
    let currentCount = 0
    const increment1 = targetCount / 60
    const animate1 = () => {
      currentCount += increment1
      if (currentCount >= targetCount) {
        setCount(targetCount)
      } else {
        setCount(Math.floor(currentCount))
        animationFrameIds.push(requestAnimationFrame(animate1))
      }
    }
    animationFrameIds.push(requestAnimationFrame(animate1))

    // Shluchim count
    let currentShluchim = 0
    const increment2 = targetShluchim / 60
    const animate2 = () => {
      currentShluchim += increment2
      if (currentShluchim >= targetShluchim) {
        setShluchim(targetShluchim)
      } else {
        setShluchim(Math.floor(currentShluchim))
        animationFrameIds.push(requestAnimationFrame(animate2))
      }
    }
    animationFrameIds.push(requestAnimationFrame(animate2))

    // Countries count
    let currentCountries = 0
    const increment3 = targetCountries / 60
    const animate3 = () => {
      currentCountries += increment3
      if (currentCountries >= targetCountries) {
        setCountries(targetCountries)
      } else {
        setCountries(Math.floor(currentCountries))
        animationFrameIds.push(requestAnimationFrame(animate3))
      }
    }
    animationFrameIds.push(requestAnimationFrame(animate3))

    // Campuses count
    let currentCampuses = 0
    const increment4 = targetCampuses / 60
    const animate4 = () => {
      currentCampuses += increment4
      if (currentCampuses >= targetCampuses) {
        setCampuses(targetCampuses)
      } else {
        setCampuses(Math.floor(currentCampuses))
        animationFrameIds.push(requestAnimationFrame(animate4))
      }
    }
    animationFrameIds.push(requestAnimationFrame(animate4))

    // Military bases count
    let currentMilitaryBases = 0
    const increment5 = targetMilitaryBases / 60
    const animate5 = () => {
      currentMilitaryBases += increment5
      if (currentMilitaryBases >= targetMilitaryBases) {
        setMilitaryBases(targetMilitaryBases)
      } else {
        setMilitaryBases(Math.floor(currentMilitaryBases))
        animationFrameIds.push(requestAnimationFrame(animate5))
      }
    }
    animationFrameIds.push(requestAnimationFrame(animate5))

    return () => {
      animationFrameIds.forEach(id => cancelAnimationFrame(id))
    }
  }, [isVisible])

  const content = (
    <div className="h-screen w-full snap-start snap-always flex items-center justify-center py-8 md:py-12 relative" style={{ isolation: 'isolate', contain: 'layout style' }}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/chabad-global.jpg"
          alt="Chabad Global Impact"
          className={`w-full h-full object-cover transition-all duration-1000 ${
            isVisible ? "scale-100 opacity-100" : "scale-110 opacity-0"
          }`}
          style={{ objectPosition: 'center right' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background/100 via-background/95 to-background/85 md:to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-6 md:gap-8 items-start">
          {/* Text Content - Left side */}
          <div
            className={`lg:col-span-2 space-y-3 md:space-y-4 transition-all duration-1000 delay-300 pointer-events-auto ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
            }`}
          >
            {/* Dates/Header */}
            <div className="space-y-1 md:space-y-2">
              <div className="text-white font-bold text-base md:text-lg tracking-wide">Today</div>
              <div className="text-primary font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">2026</div>
            </div>

            {/* Title */}
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-tight text-balance">
              {title}
            </h2>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed text-pretty text-base md:text-lg">
              Chabad-Lubavitch operates over 5,000 institutions worldwide, serving Jewish communities in over 100 countries. The Rebbe's vision of spreading light and goodness continues to flourish globally.
            </p>

            {/* Badge */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 md:px-4 bg-cyan-100 text-cyan-800 rounded-full text-xs md:text-sm font-medium">
                🌍 Worldwide
              </span>
            </div>
          </div>

          {/* Statistics - Right side */}
          <div
            className={`lg:col-span-3 flex items-center justify-end transition-all duration-1000 delay-500 pointer-events-auto ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
          >
            <div className="space-y-6 text-center lg:text-right pr-4 lg:pr-8 w-full">
              {/* Main Stat */}
              <div className="space-y-2 border-b border-slate-600 pb-6">
                <div className="text-6xl lg:text-7xl xl:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 leading-none">
                  {count.toLocaleString()}+
                </div>
                <div className="text-2xl lg:text-3xl font-semibold text-white">
                  Chabad Centers
                </div>
                <div className="text-slate-300 text-sm lg:text-base">
                  opened since 1994
                </div>
              </div>

              {/* Additional Stats Grid */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <div className="text-4xl lg:text-5xl font-bold text-cyan-300">
                    {shluchim.toLocaleString()}+
                  </div>
                  <div className="text-sm lg:text-base text-slate-300">
                    Shluchim
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-4xl lg:text-5xl font-bold text-cyan-300">
                    {countries}+
                  </div>
                  <div className="text-sm lg:text-base text-slate-300">
                    Countries Served
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-4xl lg:text-5xl font-bold text-cyan-300">
                    {campuses}+
                  </div>
                  <div className="text-sm lg:text-base text-slate-300">
                    College Campuses
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-4xl lg:text-5xl font-bold text-cyan-300">
                    {militaryBases}+
                  </div>
                  <div className="text-sm lg:text-base text-slate-300">
                    US Military Bases
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  if (isScrollPanel) {
    return (
      <div ref={panelRef}>
        {content}
      </div>
    )
  }

  return (
    <div ref={panelRef}>
      {content}
    </div>
  )
}
