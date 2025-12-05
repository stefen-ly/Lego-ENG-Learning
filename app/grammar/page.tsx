"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { GrammarTopicCard } from "@/components/grammar-topic-card"
import { HelpCircle, Volume2 } from "lucide-react"

interface GrammarTopic {
  id: number
  title: string
  articleCount: number
  description: string
  bgColor: string
  imageSrc: string
  imageAlt: string
}

export default function GrammarPage() {
  const [grammarTopics, setGrammarTopics] = useState<GrammarTopic[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGrammarTopics = async () => {
      try {
        const response = await fetch("/api/grammar")
        const data = await response.json()
        setGrammarTopics(data)
      } catch (error) {
        console.error("Failed to fetch grammar topics:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGrammarTopics()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        {/* Left decorative plus signs */}
        <div className="absolute left-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`left-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        {/* Right decorative plus signs */}
        <div className="absolute right-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`right-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">English Grammar Lessons</h1>

          {/* Decorative underline */}
          <div className="flex justify-center mb-6">
            <svg width="280" height="20" viewBox="0 0 280 20" fill="none" className="mx-auto">
              <path d="M5 15C70 8 140 5 275 12" stroke="#F97316" strokeWidth="8" strokeLinecap="round" />
              <path d="M5 10C70 3 140 2 275 8" stroke="#FB923C" strokeWidth="6" strokeLinecap="round" />
            </svg>
          </div>

          <p className="text-lg sm:text-xl text-gray-600 mb-8">
            Start learning English grammar with categorized lessons
          </p>

          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-2 text-sm text-gray-500 px-6 py-2 border-t border-b border-gray-200">
            <Link href="/" className="text-blue-600 hover:underline">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900">Grammar</span>
          </div>
        </div>
      </section>

      {/* Grammar Topics Grid */}
      <section className="py-12 relative">
        {/* Right decorative plus signs */}
        <div className="absolute right-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`section-right-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Loading grammar topics...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {grammarTopics.map((topic) => (
                <GrammarTopicCard key={topic.id} {...topic} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Further Details Section */}
      <section className="py-12 relative">
        {/* Left decorative plus signs */}
        <div className="absolute left-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`cta-left-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        {/* Right decorative plus signs */}
        <div className="absolute right-6 top-12 space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={`cta-right-${i}`} className="text-blue-400 text-sm">
              +
            </div>
          ))}
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 rounded-3xl p-6 sm:p-12 overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200/20 rounded-full blur-3xl" />

            <div className="relative text-center space-y-4 sm:space-y-6">
              <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
                Get further details regarding how the <span className="text-orange-700">English grammar</span> works.
              </h2>

              <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
                Learn about pronunciation concepts and explore frequently asked questions related to grammar and usage.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-2 sm:pt-4">
                <Link
                  href="/grammar-faqs"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors"
                >
                  <HelpCircle className="w-5 h-5" />
                  Grammar FAQs
                </Link>

                <Link
                  href="/pronunciation"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors"
                >
                  <Volume2 className="w-5 h-5" />
                  Pronunciation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
