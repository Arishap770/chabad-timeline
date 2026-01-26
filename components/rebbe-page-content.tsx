"use client"

import Link from "next/link"
import { ArrowLeft, Play, Pause } from "lucide-react"
import { Button } from "@/components/ui/button"
import { timelineEvents } from "@/lib/timeline-data"
import { RebbeData } from "@/lib/rebbeim-data"
import { NiggunPlayer } from "@/components/niggun-player"

interface RebbePageContentProps {
  rebbeData: RebbeData
}

export function RebbePageContent({ rebbeData }: RebbePageContentProps) {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">{rebbeData.name}</h1>
        {rebbeData.fullName && (
          <p className="text-xl text-muted-foreground text-center mb-8">{rebbeData.fullName}</p>
        )}
        
        {/* Description Card */}
        <div className="bg-card rounded-lg p-6 mb-12 max-w-4xl mx-auto border border-border/50 shadow-sm">
          <p className="text-lg leading-relaxed text-muted-foreground">{rebbeData.description}</p>
        </div>

        {/* Family Section */}
        {rebbeData.family && (
          <div className="mb-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Family</h2>
            <div className="bg-card rounded-lg p-6 border border-border/50 shadow-sm space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <span className="font-semibold text-primary">Last Name:</span>
                  <span className="ml-2">{rebbeData.family.lastName}</span>
                </div>
                {rebbeData.family.father && (
                  <div>
                    <span className="font-semibold text-primary">Father:</span>
                    <span className="ml-2">{rebbeData.family.father}</span>
                  </div>
                )}
                {rebbeData.family.mother && (
                  <div>
                    <span className="font-semibold text-primary">Mother:</span>
                    <span className="ml-2">{rebbeData.family.mother}</span>
                  </div>
                )}
                {rebbeData.family.wife && (
                  <div>
                    <span className="font-semibold text-primary">Wife:</span>
                    <span className="ml-2">{rebbeData.family.wife}</span>
                  </div>
                )}
              </div>
              {rebbeData.family.children && rebbeData.family.children.length > 0 && (
                <div>
                  <span className="font-semibold text-primary">Children:</span>
                  <ul className="ml-6 mt-2 space-y-1">
                    {rebbeData.family.children.map((child, idx) => (
                      <li key={idx} className="list-disc">{child}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sefarim Section */}
        {rebbeData.sefarim && rebbeData.sefarim.length > 0 && (
          <div className="mb-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Famous Sefarim</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {rebbeData.sefarim.map((sefer, idx) => (
                <div key={idx} className="bg-card rounded-lg p-6 border border-border/50 shadow-sm">
                  <h3 className="text-xl font-bold mb-2">{sefer.title}</h3>
                  {sefer.titleHebrew && (
                    <p className="text-lg text-primary">{sefer.titleHebrew}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Niggunim Section */}
        {rebbeData.niggunim && rebbeData.niggunim.length > 0 && (
          <div className="mb-12 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">Niggunim</h2>
            <div className="space-y-4">
              {rebbeData.niggunim.map((niggun, idx) => (
                <div key={idx} className="bg-card rounded-lg p-4 border border-border/50 shadow-sm">
                  <NiggunPlayer 
                    niggunUrl={niggun.audioFile} 
                    rebbeName={niggun.title}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Timeline Events Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Timeline Events</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rebbeData.timeline.map((event, index) => {
              const eventIndex = timelineEvents.findIndex(e => e === event)
              return (
                <Link key={index} href={`/?event=${eventIndex}`}>
                  <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-border/50 cursor-pointer">
                    <div className="aspect-video relative">
                      <img 
                        src={event.image || "/placeholder.svg"} 
                        alt={event.title} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="text-sm text-muted-foreground flex justify-between">
                        <span className="font-medium text-primary">{event.hebrewDate}</span>
                        <span>{event.location}</span>
                      </div>
                      <h3 className="text-xl font-bold">{event.title}</h3>
                      <p className="text-sm leading-relaxed line-clamp-4 text-muted-foreground">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}
