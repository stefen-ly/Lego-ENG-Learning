"use client"

import { useEffect, useState } from "react"
import { fetchCategory } from "@/lib/api"
import type { PronunciationItem } from "@/lib/api"
import PronunciationCard from "@/components/pronunciation-card"
import { Volume2 } from "lucide-react"

export default function PronunciationPage() {
  const [pronunciation, setPronunciation] = useState<PronunciationItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPronunciation = async () => {
      try {
        const data = await fetchCategory("pronunciation")
        setPronunciation(data)
      } catch (error) {
        console.error("Failed to load pronunciation:", error)
      } finally {
        setLoading(false)
      }
    }

    loadPronunciation()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary to-primary text-secondary-foreground py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <Volume2 size={32} />
            <h1 className="text-4xl sm:text-5xl font-bold">Pronunciation</h1>
          </div>
          <p className="text-lg text-secondary-foreground/90 max-w-2xl">
            Perfect your English pronunciation with our guide to commonly mispronounced words and helpful tips.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Info Box */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mb-8">
          <p className="text-foreground">
            <span className="font-semibold">Tip:</span> Listen carefully to native speakers and practice regularly to
            improve your pronunciation. Try recording yourself and comparing with the correct pronunciation.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        {/* Pronunciation Grid */}
        {!loading && (
          <>
            <p className="text-sm text-muted-foreground mb-6">{pronunciation.length} commonly mispronounced words</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pronunciation.map((item) => (
                <PronunciationCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
