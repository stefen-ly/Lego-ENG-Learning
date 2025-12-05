import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"
import ConditionalFooter from "@/components/conditional-footer"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "LEGO English E-Learning - Master English at Every Level",
    template: "%s | LEGO English E-Learning",
  },
  description:
    "Learn English with LEGO E-Learning platform. Comprehensive courses covering vocabulary (A1-C2), grammar, expressions, pronunciation, and reading. Organized by ISTAD - Institute of Science and Technology Advanced Development.",
  keywords: [
    "English learning",
    "vocabulary",
    "grammar",
    "pronunciation",
    "CEFR levels",
    "A1 A2 B1 B2 C1 C2",
    "English expressions",
    "reading comprehension",
    "online learning",
    "ISTAD",
    "language education",
  ],
  authors: [{ name: "ISTAD", url: "https://www.istad.co" }],
  creator: "ISTAD - Institute of Science and Technology Advanced Development",
  publisher: "LEGO English E-Learning",
  applicationName: "LEGO English E-Learning Platform",
  generator: "v0.app",
  metadataBase: new URL("https://lego-elearning.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lego-elearning.com",
    siteName: "LEGO English E-Learning",
    title: "LEGO English E-Learning - Master English at Every Level",
    description:
      "Learn English with our comprehensive platform covering vocabulary (A1-C2 CEFR levels), grammar, expressions, pronunciation, and reading. Organized by ISTAD.",
    images: [
      {
        url: "/lego-logo.png",
        width: 1200,
        height: 630,
        alt: "LEGO English E-Learning Platform",
        type: "image/png",
      },
      {
        url: "/istad-logo.png",
        width: 1200,
        height: 1200,
        alt: "ISTAD - Institute of Science and Technology Advanced Development",
        type: "image/png",
      },
    ],
    emails: ["info@lego-elearning.com"],
    phoneNumbers: ["+855 10 123 456"],
    countryName: "Cambodia",
  },
  twitter: {
    card: "summary_large_image",
    title: "LEGO English E-Learning - Master English at Every Level",
    description:
      "Comprehensive English learning platform with vocabulary, grammar, expressions, pronunciation, and reading courses for all CEFR levels.",
    images: ["/lego-logo.png"],
    creator: "@LEGO_Elearning",
    site: "@LEGO_Elearning",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.png",
        type: "image/png",
      },
    ],
    apple: "/apple-icon.png",
  },
  category: "education",
  other: {
    // Telegram-specific metadata
    "telegram:channel": "@LEGO_English",
    "telegram:card": "summary_large_image",
    // Facebook-specific metadata
    "fb:app_id": "your_facebook_app_id",
    "fb:pages": "your_facebook_page_id",
    // Additional structured data
    "article:publisher": "ISTAD - Institute of Science and Technology Advanced Development",
    "article:author": "LEGO English E-Learning Team",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:updated_time" content={new Date().toISOString()} />

        {/* Facebook specific */}
        <meta property="fb:admins" content="your_facebook_admin_id" />
        <meta property="article:section" content="Education" />
        <meta property="article:tag" content="English Learning" />

        {/* Telegram instant view */}
        <meta property="telegram:instant_view" content="true" />

        {/* Additional social optimization */}
        <link rel="canonical" href="https://lego-elearning.com" />
        <link rel="alternate" hrefLang="en" href="https://lego-elearning.com" />
      </head>
      <body className={`font-sans antialiased flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <ConditionalFooter />
        <Analytics />
      </body>
    </html>
  )
}
