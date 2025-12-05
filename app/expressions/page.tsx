"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Sparkles, ArrowRight } from "lucide-react"

interface ExpressionCategory {
  id: number
  title: string
  description: string
  bgColor: string
  illustration: string
  link: string
}

export default function ExpressionsPage() {
  const [categories, setCategories] = useState<ExpressionCategory[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch("/api/expressions")
        const data = await response.json()
        setCategories(data)
      } catch (error) {
        console.error("Failed to fetch expression categories:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      {/* Decorative Plus Signs - Left Side */}
      <div className="fixed left-4 top-20 space-y-4 text-blue-500 opacity-40 hidden lg:block">
        {[...Array(8)].map((_, i) => (
          <div key={`left-${i}`} className="text-2xl">
            +
          </div>
        ))}
      </div>

      {/* Decorative Plus Signs - Right Side */}
      <div className="fixed right-4 top-20 space-y-4 text-blue-500 opacity-40 hidden lg:block">
        {[...Array(8)].map((_, i) => (
          <div key={`right-${i}`} className="text-2xl">
            +
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="py-12 md:py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-6 mb-4">
            <Sparkles className="w-10 h-10 text-orange-500" />
            <h1 className="text-4xl md:text-5xl font-bold">Learn Expressions and Idioms</h1>
            <Sparkles className="w-10 h-10 text-orange-500" />
          </div>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            check out our list of english idioms sorted by topic to get better at using them
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading expression categories...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Stacked Cards */}
            <div className="space-y-6">
              {categories.slice(0, 2).map((category) => (
                <div
                  key={category.id}
                  className={`${category.bgColor} rounded-3xl p-5 flex flex-col transition-all hover:shadow-lg`}
                >
                  <h2 className="text-2xl font-bold mb-3">{category.title}</h2>
                  <p className="text-gray-700 mb-3 text-sm">{category.description}</p>

                  {/* Illustration */}
                  <div className="mb-3 flex items-center justify-center h-24">
                    <img
                      src={category.illustration || "/placeholder.svg"}
                      alt={category.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Explore Button */}
                  <Link
                    href={category.link}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors w-fit"
                  >
                    Explore
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>

            {/* Right Column - Tall Card Spanning Full Height */}
            {categories[2] && (
              <div className={`${categories[2].bgColor} rounded-3xl p-5 flex flex-col transition-all hover:shadow-lg`}>
                {/* Illustration at top */}
                <div className="mb-4 flex items-center justify-center h-40">
                  <img
                    src={categories[2].illustration || "/placeholder.svg"}
                    alt={categories[2].title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <h2 className="text-2xl font-bold mb-3">{categories[2].title}</h2>
                <p className="text-gray-700 mb-3 text-sm flex-grow">{categories[2].description}</p>

                {/* Explore Button */}
                <Link
                  href={categories[2].link}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors w-fit"
                >
                  Explore
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
