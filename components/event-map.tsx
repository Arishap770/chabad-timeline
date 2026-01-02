"use client"

import { useEffect, useRef, useState } from "react"
import type { TimelineEvent } from "@/lib/timeline-data"
import { getCoordinatesForLocation } from "@/lib/location-coordinates"

interface EventMapProps {
  events: TimelineEvent[]
}

export function EventMap({ events }: EventMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<any>(null)
  const initialized = useRef(false)
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!mapContainer.current) return
    if (initialized.current) return // Already initialized
    initialized.current = true

    // Check if Leaflet is already loaded
    if (typeof (window as any).L !== "undefined") {
      initMap()
      return
    }

    // Add Leaflet CSS
    const link = document.createElement("link")
    link.rel = "stylesheet"
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css"
    document.head.appendChild(link)

    // Add Leaflet JS
    const script = document.createElement("script")
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"
    script.onload = initMap
    script.onerror = () => setError("Failed to load Leaflet")
    document.head.appendChild(script)

    function initMap() {
      try {
        if (!mapContainer.current) return
        
        // If map is already initialized, remove it first
        if (mapInstance.current) {
          mapInstance.current.remove()
          mapInstance.current = null
        }

        const L = (window as any).L
        if (!L) {
          setError("Leaflet not available")
          return
        }

        // Get unique locations from events
        const locationMap = new Map<string, any>()
        events.forEach((event) => {
          if (!locationMap.has(event.location)) {
            const coords = getCoordinatesForLocation(event.location)
            if (coords) {
              locationMap.set(event.location, coords)
            }
          }
        })

        const locations = Array.from(locationMap.values())
        if (locations.length === 0) {
          setError("No locations found")
          return
        }

        // Calculate map center
        const centerLat = locations.reduce((sum, loc) => sum + loc.lat, 0) / locations.length
        const centerLng = locations.reduce((sum, loc) => sum + loc.lng, 0) / locations.length

        // Clear container
        mapContainer.current.innerHTML = ""

        // Initialize map and store reference
        mapInstance.current = L.map(mapContainer.current).setView([centerLat, centerLng], 2)

        // Add tiles
        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          maxZoom: 19,
        }).addTo(mapInstance.current)

        // Add markers
        locations.forEach((location) => {
          const redIcon = L.icon({
            iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
            shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
            popupAnchor: [1, -34],
            shadowSize: [41, 41],
          })

          const popup = L.popup({ maxWidth: 300 })

          const content = document.createElement("div")
          content.style.padding = "12px"
          content.style.position = "relative"
          content.style.paddingRight = "80px"

          const title = document.createElement("h3")
          title.textContent = location.name
          title.style.fontWeight = "bold"
          title.style.margin = "0 0 8px 0"
          title.style.fontSize = "14px"
          content.appendChild(title)

          const list = document.createElement("ul")
          list.style.fontSize = "12px"
          list.style.margin = "0"
          list.style.paddingLeft = "20px"

          location.events.forEach((event: any) => {
            const li = document.createElement("li")
            // Find the event index in the events array
            const eventIndex = events.findIndex(e => 
              e.title === event.title && e.year === event.year
            )
            
            if (eventIndex !== -1) {
              const link = document.createElement("a")
              link.href = `/?event=${eventIndex}`
              link.textContent = event.title
              link.style.color = "#3b82f6"
              link.style.textDecoration = "underline"
              li.appendChild(link)
            } else {
              li.textContent = event.title
            }
            list.appendChild(li)
          })
          content.appendChild(list)

          if (location.image) {
            const img = document.createElement("img")
            img.src = location.image
            img.alt = location.name
            img.style.position = "absolute"
            img.style.top = "12px"
            img.style.right = "8px"
            img.style.width = "64px"
            img.style.height = "64px"
            img.style.objectFit = "cover"
            img.style.borderRadius = "4px"
            content.appendChild(img)
          }

          popup.setContent(content)
          L.marker([location.lat, location.lng], { icon: redIcon }).bindPopup(popup).addTo(mapInstance.current)
        })

        setLoaded(true)
      } catch (err) {
        console.error("Map initialization error:", err)
        setError(err instanceof Error ? err.message : "Unknown error")
      }
    }

    // Cleanup on unmount
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (error) {
    return (
      <div className="w-full h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-red-500">Error loading map: {error}</div>
      </div>
    )
  }

  return (
    <div className="w-full h-screen bg-slate-900 relative">
      <div ref={mapContainer} className="w-full h-full" />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
          <div className="text-white text-lg">Loading map...</div>
        </div>
      )}
    </div>
  )
}
