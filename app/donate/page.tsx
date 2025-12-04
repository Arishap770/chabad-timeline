"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { loadStripe } from "@stripe/stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function DonatePage() {
  const [amount, setAmount] = useState(18)
  const [loading, setLoading] = useState(false)

  const handleDonate = async () => {
    setLoading(true)
    
    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount }),
      })

      const { sessionId } = await response.json()
      const stripe = await stripePromise
      
      if (stripe) {
        await stripe.redirectToCheckout({ sessionId })
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-4xl mx-auto">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Timeline
          </Button>
        </Link>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Support Chabad Timeline</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Help us preserve and share the rich history of Chabad. Your donation supports 
            the maintenance and expansion of this educational resource.
          </p>
        </div>

        <div className="bg-card rounded-lg p-8 shadow-lg max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-6 text-center">Make a Donation</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Donation Amount ($)</label>
              <input
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-lg"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[18, 36, 72, 100, 180, 360].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset)}
                  className={`px-4 py-2 rounded-lg border transition-colors ${
                    amount === preset
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border hover:bg-accent'
                  }`}
                >
                  ${preset}
                </button>
              ))}
            </div>

            <Button 
              onClick={handleDonate} 
              disabled={loading || amount < 1}
              className="w-full" 
              size="lg"
            >
              {loading ? 'Processing...' : `Donate $${amount}`}
            </Button>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <h3 className="font-bold mb-4">Why Donate?</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Keep the website running and accessible</li>
              <li>• Add more historical events and photos</li>
              <li>• Improve features and user experience</li>
              <li>• Expand educational content</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
