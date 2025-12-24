 import type React from "react"

import type { Metadata } from "next"

import { Inter, Playfair_Display } from "next/font/google"

import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import { ThemeProvider } from "@/components/theme-provider"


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

    <html lang="en" className="h-full" suppressHydrationWarning>

      <body className={`${inter.className} h-full antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>

    </html>

  ) 
}
