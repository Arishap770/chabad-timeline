import type React from "react"
import type { Metadata } from "next"
import Link from "next/link" // <--- 1. Import Link
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const playfair = Playfair_Display({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Chabad Timeline - A Journey Through History",
  description:
    "Explore the rich history of Chabad-Lubavitch from 1745 to today through an immersive, interactive timeline experience.",
  icons: {
    icon: "/favicon.ico",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full dark">
      <body className={`${inter.className} h-full antialiased`}>
        
        {/* 2. Added the Header/Navigation Bar */}
        <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm shadow-md dark:bg-gray-900/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
            
            {/* Logo/Home Link */}
            <Link href="/" className={`${playfair.className} text-xl font-bold dark:text-white`}>
              Timeline
            </Link>

            {/* Navigation Links */}
            <nav className="flex items-center space-x-6">
              <Link href="/rebbe" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors">
                Rebbe
              </Link>
              <Link href="/upcoming" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition-colors">
                Upcoming
              </Link>
              
              {/* 3. The New "Support Us" Donation Link */}
              <Link 
                href="/donate" 
                className="inline-flex items-center justify-center rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white shadow-lg hover:bg-green-700 transition-colors"
              >
                Support Us
              </Link>
            </nav>
          </div>
        </header>

        {/* The main content of your pages */}
        {children}
        
      </body>
    </html>
  )
}
