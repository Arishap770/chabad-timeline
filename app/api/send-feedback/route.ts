import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, feedback } = await req.json()

    // 1. Check if the required environment variables are set
    if (!process.env.RESEND_API_KEY || !process.env.FEEDBACK_EMAIL) {
        return NextResponse.json({ error: 'Server environment variables not configured.' }, { status: 500 })
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        // IMPORTANT: Use the verified address. Since your DNS used 'send', we use the subdomain here.
        from: 'Feedback <feedback@send.chabadtimeline.com>', 
        
        to: process.env.FEEDBACK_EMAIL, // Your email from .env
        
        // This makes sure when you reply to the email, it goes back to the user's email.
        reply_to: email, 
        
        subject: `Feedback from ${name}`,
        html: `
          <h2>New Feedback Received</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Message:</strong></p>
          <p>${feedback}</p>
        `,
      }),
    })

    if (response.ok) {
      return NextResponse.json({ success: true })
    } else {
      // Log the specific error from Resend to the server console for debugging
      const data = await response.json()
      console.error('Resend API Error:', data)
      return NextResponse.json({ error: 'Failed to send email via Resend' }, { status: 500 })
    }
  } catch (error: any) {
    // Log unexpected errors
    console.error('API Catch Error:', error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
