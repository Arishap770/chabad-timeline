"use client"

import { useState } from "react"
import { X, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import html2canvas from "html2canvas"
import { DetailedEvent } from "@/lib/detailed-events-data"

interface ShareCardModalProps {
  event: DetailedEvent
  isOpen: boolean
  onClose: () => void
}

export function ShareCardModal({ event, isOpen, onClose }: ShareCardModalProps) {
  const [isGenerating, setIsGenerating] = useState(false)

  if (!isOpen) return null

  const downloadCard = async () => {
    setIsGenerating(true)
    try {
      const element = document.getElementById('share-card-content')
      if (!element) return

      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#0a0a0a',
        logging: false,
        useCORS: true,
      })

      const link = document.createElement('a')
      link.download = `${event.title.replace(/\s+/g, '-')}.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
    } catch (error) {
      console.error('Error generating card:', error)
    } finally {
      setIsGenerating(false)
    }
  }

  const copyLink = () => {
    const url = window.location.href
    navigator.clipboard.writeText(url).then(() => {
      alert('Link copied to clipboard!')
    }).catch(() => {
      alert('Failed to copy link')
    })
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-background/80 rounded-full p-2 hover:bg-background transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Card Preview */}
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">Share This Event</h2>
          
          <div 
            id="share-card-content"
            className="relative w-full aspect-[3/4] bg-gradient-to-br from-blue-950 via-purple-950 to-blue-900 rounded-lg overflow-hidden shadow-2xl"
          >
            {/* Event Image */}
            <div className="relative h-[45%] overflow-hidden">
              <img
                src={event.media.images[0] || "/placeholder.svg"}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-950/90" />
            </div>

            {/* Content */}
            <div className="relative p-8 h-[55%] flex flex-col justify-between">
              <div>
                <div className="text-sm font-bold text-blue-300 mb-2">
                  {event.hebrewDate}
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 leading-tight">
                  {event.title}
                </h3>
                
                {event.quotes && event.quotes.length > 0 && (
                  <blockquote className="text-lg text-gray-200 italic leading-relaxed">
                    "{event.quotes[0].text.slice(0, 150)}{event.quotes[0].text.length > 150 ? '...' : ''}"
                  </blockquote>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/20">
                <div className="text-sm text-gray-300">
                  <div className="font-semibold">Chabad Timeline</div>
                  <div className="text-xs">{event.hebrewDate}</div>
                </div>
                <img src="/chabad-timeline-logo-removebg-preview.png" alt="Logo" className="h-12 w-auto" />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <Button
              onClick={downloadCard}
              disabled={isGenerating}
              className="flex-1"
              variant="outline"
            >
              <Download className="w-4 h-4 mr-2" />
              {isGenerating ? "Generating..." : "Download"}
            </Button>
            <Button
              onClick={copyLink}
              className="flex-1"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Link
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
