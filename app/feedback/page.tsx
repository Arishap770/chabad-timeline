"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import emailjs from '@emailjs/browser'

export default function FeedbackPage() {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await emailjs.send(
        'service_m4hr3ab',
        'template_3ifxno8',
        formData,
        'PzUBXA4WHWVu-EzHB'
      )
      
      setSubmitted(true)
      setFormData({ from_name: "", from_email: "", message: "" })
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to send feedback. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-8">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold mb-4">Thank You!</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Your feedback has been sent. We appreciate your input!
          </p>
          <Link href="/">
            <Button size="lg">Back to Timeline</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-2xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Send Us Feedback</h1>
          <p className="text-lg text-muted-foreground">
            We'd love to hear your thoughts on Chabad Timeline
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-card rounded-lg p-8 shadow-lg space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <input
              type="text"
              required
              value={formData.from_name}
              onChange={(e) => setFormData({ ...formData, from_name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Your Email</label>
            <input
              type="email"
              required
              value={formData.from_email}
              onChange={(e) => setFormData({ ...formData, from_email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Your Feedback</label>
            <textarea
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground h-40 resize-none"
              placeholder="Tell us what you think..."
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full" size="lg">
            {loading ? 'Sending...' : 'Send Feedback'}
          </Button>
        </form>
      </div>
    </div>
  )
}
