"use client"

import { useState } from "react"
import { X, Download, Share2, Copy, MessageCircle, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DetailedEvent } from "@/lib/detailed-events-data"
import { getShareCardImage } from "@/lib/share-cards-config"

interface ShareCardModalProps {
  event: DetailedEvent
  isOpen: boolean
  onClose: () => void
}

export function ShareCardModal({ event, isOpen, onClose }: ShareCardModalProps) {
  const [copySuccess, setCopySuccess] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  if (!isOpen) return null

  const eventUrl = typeof window !== "undefined" ? window.location.href : ""
  const shareCardImage = getShareCardImage(event.id)
  const eventTitle = event.title
  const eventDescription = event.shortDescription
  const shareMessage = `Check out this event from the Chabad Timeline: "${eventTitle}" - ${eventUrl}`

  // Social share functions
  const copyLink = () => {
    navigator.clipboard.writeText(eventUrl).then(() => {
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    })
  }

  const downloadShareCard = async () => {
    setIsDownloading(true)
    try {
      const link = document.createElement('a')
      link.href = `/Share Pics/${shareCardImage}`
      link.download = `${event.title.replace(/\s+/g, '-')}.png`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      console.error('Error downloading card:', error)
      alert('Failed to download card')
    } finally {
      setIsDownloading(false)
    }
  }

  const shareToWhatsApp = () => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`
    window.open(whatsappUrl, '_blank')
  }

  const shareToMessages = () => {
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) {
      // iOS
      window.location.href = `sms:?body=${encodeURIComponent(shareMessage)}`
    } else if (/Android/.test(navigator.userAgent)) {
      // Android
      window.location.href = `sms:?body=${encodeURIComponent(shareMessage)}`
    }
  }

  const shareVia = () => {
    if (navigator.share) {
      navigator.share({
        title: eventTitle,
        text: eventDescription,
        url: eventUrl,
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-background rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-background/80 rounded-full p-2 hover:bg-background transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">Share This Event</h2>
          
          {/* Card Preview */}
          <div className="mb-8 rounded-lg overflow-hidden shadow-2xl">
            <img
              src={`/Share Pics/${shareCardImage}`}
              alt={event.title}
              className="w-full h-auto max-w-md mx-auto"
            />
          </div>

          {/* Share Options Grid */}
          <div className="space-y-6">
            {/* Copy Link */}
            <div>
              <h3 className="text-sm font-semibold mb-3 text-slate-300">Copy Link</h3>
              <Button
                onClick={copyLink}
                className="w-full"
                variant={copySuccess ? "default" : "outline"}
              >
                <Copy className="w-4 h-4 mr-2" />
                {copySuccess ? "Copied!" : "Copy Event Link"}
              </Button>
            </div>

            {/* Download */}
            <div>
              <h3 className="text-sm font-semibold mb-3 text-slate-300">Download</h3>
              <Button
                onClick={downloadShareCard}
                disabled={isDownloading}
                className="w-full"
                variant="outline"
              >
                <Download className="w-4 h-4 mr-2" />
                {isDownloading ? "Downloading..." : "Download Share Card"}
              </Button>
            </div>

            {/* Messaging Apps */}
            <div>
              <h3 className="text-sm font-semibold mb-3 text-slate-300">Send via Message</h3>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={shareToWhatsApp}
                  className="bg-green-600 hover:bg-green-700"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
                </Button>
                <Button
                  onClick={shareToMessages}
                  className="bg-blue-500 hover:bg-blue-600"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Messages
                </Button>
              </div>
            </div>

            {/* Web Share API */}
            {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
              <div>
                <h3 className="text-sm font-semibold mb-3 text-slate-300">More Options</h3>
                <Button
                  onClick={shareVia}
                  className="bg-slate-700 hover:bg-slate-800 w-full"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share via Device
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
