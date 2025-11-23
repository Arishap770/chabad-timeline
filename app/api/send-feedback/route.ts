import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, feedback } = await req.json()

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Chabad Timeline <onboarding@resend.dev>',
        to: process.env.FEEDBACK_EMAIL!,
        reply_to: email,
        subject: `Feedback from ${name}`,
        html: `
          <h2>New Feedback Received</h2>
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Message:</strong></p>
          <p>${feedback.replace(/\n/g, '<br>')}</p>
        `,
      }),
    })

    if (response.ok) {
      return NextResponse.json({ success: true })
    } else {
      const error = await response.json()
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }
  } catch (error: any) {
    console.error('Server error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
