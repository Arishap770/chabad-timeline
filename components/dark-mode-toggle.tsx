"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DarkModeToggleProps {
  isDark: boolean
  onToggle: (isDark: boolean) => void
}

export function DarkModeToggle({ isDark, onToggle }: DarkModeToggleProps) {
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => onToggle(!isDark)}
      className="bg-background/80 backdrop-blur-sm"
    >
      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </Button>
  )
}
