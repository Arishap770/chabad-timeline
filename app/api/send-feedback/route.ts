import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { name, email, feedback } = await req.json()

    // Use FormSubmit - completely free, no API key needed
    const response = await fetch('https://formsubmit.co/ajax/shapiroari08@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name,
        email: email,
        message: feedback,
        _subject: `Feedback from ${name} - Chabad Timeline`,
        _template: 'table'
      }),
    })

    const data = await response.json()

    if (response.ok) {
      return NextResponse.json({ success: true })
    } else {
      console.error('FormSubmit error:', data)
      return NextResponse.json({ error: 'Failed to send feedback' }, { status: 500 })
    }
  } catch (error: any) {
    console.error('Server error:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
