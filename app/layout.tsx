 import type React from "react"

import type { Metadata } from "next"

import { Inter, Playfair_Display } from "next/font/google"

import "./globals.css"
import { Analytics } from "@vercel/analytics/react"
import { ThemeProvider } from "@/components/theme-provider"
import { SchemaMarkup } from "@/components/schema-markup"


const inter = Inter({ subsets: ["latin"] })

const playfair = Playfair_Display({ subsets: ["latin"] })


export const metadata: Metadata = {

  title: "Chabad Timeline - Interactive History of Chabad Rebbes",

  description:

    "Explore the complete Chabad history and Lubavitch history from 1745 to today. Interactive timeline of Chabad Rebbeim biographies, major events, and teachings. Discover the seven Chabad Rebbes through detailed rebbe biography and immersive experience.",

  keywords: ["Chabad timeline", "Chabad history", "Lubavitch history", "Chabad Rebbeim", "Rebbe biography", "Alter Rebbe", "Lubavitcher Rebbe", "Chabad-Lubavitch", "Jewish history timeline", "Chassidic history", "Tanya", "Chabad movement"],

  authors: [{ name: "Chabad Timeline" }],

  verification: {
    google: "google5b68e7f5b7c920ce",
  },

  openGraph: {

    title: "Chabad Timeline - Interactive History of Chabad Rebbes",

    description: "Explore 280 years of Chabad history through an interactive timeline. Learn about Chabad Rebbeim and their contributions to Jewish spirituality and outreach.",

    type: "website",

    locale: "en_US",

  },

  twitter: {

    card: "summary_large_image",

    title: "Chabad Timeline - Chabad History & Rebbe Biography",

    description: "Explore the rich history of Chabad-Lubavitch from 1745 to today.",

  },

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
        <SchemaMarkup />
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
