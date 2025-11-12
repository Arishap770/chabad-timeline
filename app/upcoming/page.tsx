"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { timelineEvents } from "@/lib/timeline-data"
import { HDate, months } from "@hebcal/core"

export default function UpcomingPage() {
  const [upcomingEvent, setUpcomingEvent] = useState<any>(null)

  useEffect(() => {
    const today = new HDate()
    const todayMonth = today.getMonth()
    const todayDay = today.getDate()
    
    // Hebrew month names mapping
    const monthMap: { [key: string]: number } = {
      'Tishrei': months.TISHREI,
