"use client"

import { useEffect, useState } from "react"
import { fetchCategory } from "@/lib/api"
import type { ReadingPassage } from "@/lib/api"
import ReadingCard from "@/components/reading-card"
import FilterTabs from "@/components/filter-tabs"
import { BookMarked } from "lucide-react"

export default function ReadingPage() {
  const [readings, setReadings] = useState<ReadingPassage[]>([])
  const [filtered, setFiltered] = useState<ReadingPassage[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All")

  useEffect(() => {
    const loadReadings = async () => {
      try {
        const data = await fetchCategory("reading")
        setReadings(data)
        setFiltered(data)
      } catch (error) {
        console.error("Failed to load reading passages:", error)
      } finally {
        setLoading(false)
      }
    }

    loadReadings()
  }, [])

  const handleDifficultyFilter = (difficulty: string) => {
    setSelectedDifficulty(difficulty)
    if (difficulty === "All") {
      setFiltered(readings)
    } else {
      setFiltered(readings.filter((item) => item.difficulty === difficulty))
    }
  }

  const difficulties = ["All", ...new Set(readings.map((item) => item.difficulty))]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-primary-foreground py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <BookMarked size={32} />
            <h1 className="text-4xl sm:text-5xl font-bold">Reading</h1>
          </div>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Improve your reading comprehension with engaging passages and interactive comprehension questions.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-muted-foreground mb-4 uppercase">Filter by Difficulty</h2>
          <FilterTabs tabs={difficulties} onTabChange={handleDifficultyFilter} activeTab={selectedDifficulty} />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        {/* Reading Grid */}
        {!loading && (
          <>
            <p className="text-sm text-muted-foreground mb-6">
              Showing {filtered.length} of {readings.length} passages
            </p>
            <div className="grid grid-cols-1 gap-6">
              {filtered.map((item) => (
                <ReadingCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  )
}
