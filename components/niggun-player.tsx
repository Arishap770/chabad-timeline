"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, Volume2, VolumeX } from "lucide-react"

interface NiggunPlayerProps {
  niggunUrl: string
  rebbeName: string
}

export function NiggunPlayer({ niggunUrl, rebbeName }: NiggunPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
      } else {
        audioRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 shadow-sm mt-8">
      <audio ref={audioRef} src={niggunUrl} loop />
      
      <div className="flex items-center gap-4">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="flex items-center justify-center rounded-full w-14 h-14 bg-green-600 hover:bg-green-700 text-white transition-colors shadow-md"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
        </button>

        <div className="flex-1">
          <p className="font-semibold mb-2 text-gray-900 dark:text-gray-100">🎵 Niggun: {rebbeName}</p>
          
          {/* Volume Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={toggleMute}
              className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-green-600"
            />
          </div>
        </div>
      </div>

      {/* Link to YouTube */}
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <a
          href={`https://www.youtube.com/results?search_query=${rebbeName}+niggun`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-green-600 hover:underline dark:text-green-400 flex items-center gap-1"
        >
          ▶ Play full playlist of {rebbeName}'s niggunim on YouTube
        </a>
      </div>
    </div>
  )
}
