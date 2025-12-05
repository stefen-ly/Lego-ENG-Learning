"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useState, Suspense } from "react"
import { searchContent } from "@/lib/api"
import VocabularyCard from "@/components/vocabulary-card"
import ExpressionCard from "@/components/expression-card"
import GrammarCard from "@/components/grammar-card"
import ReadingCard from "@/components/reading-card"
import PronunciationCard from "@/components/pronunciation-card"
import type { VocabularyItem, Expression, GrammarTopic, ReadingPassage, PronunciationItem } from "@/lib/api"
import { Search, ArrowLeft } from "lucide-react"
import Link from "next/link"

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || ""
  const [results, setResults] = useState<{
    vocabulary: VocabularyItem[]
    expressions: Expression[]
    grammar: GrammarTopic[]
    reading: ReadingPassage[]
    pronunciation: PronunciationItem[]
  } | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (query.trim()) {
      const performSearch = async () => {
        setLoading(true)
        try {
          const searchResults = await searchContent(query)
          setResults(searchResults)
        } catch (error) {
          console.error("Search failed:", error)
        } finally {
          setLoading(false)
        }
      }

      performSearch()
    }
  }, [query])

  const totalResults =
    (results?.vocabulary.length || 0) +
    (results?.expressions.length || 0) +
    (results?.grammar.length || 0) +
    (results?.reading.length || 0) +
    (results?.pronunciation.length || 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-primary-foreground py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-6"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <Search size={32} />
            <h1 className="text-4xl sm:text-5xl font-bold">Search Results</h1>
          </div>
          <p className="text-lg text-primary-foreground/90">
            {query ? `Results for "${query}"` : "Enter a search term"}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!query ? (
          <div className="text-center py-12">
            <Search size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
            <p className="text-muted-foreground text-lg">Use the search bar to find learning materials</p>
          </div>
        ) : loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : totalResults === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No results found for "{query}"</p>
            <p className="text-muted-foreground text-sm mt-2">Try searching with different keywords</p>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Vocabulary Results */}
            {results && results.vocabulary.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Vocabulary ({results.vocabulary.length})</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.vocabulary.map((item) => (
                    <VocabularyCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}

            {/* Expressions Results */}
            {results && results.expressions.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Expressions ({results.expressions.length})</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.expressions.map((item) => (
                    <ExpressionCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}

            {/* Grammar Results */}
            {results && results.grammar.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Grammar ({results.grammar.length})</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {results.grammar.map((item) => (
                    <GrammarCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}

            {/* Reading Results */}
            {results && results.reading.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Reading ({results.reading.length})</h2>
                <div className="grid grid-cols-1 gap-6">
                  {results.reading.map((item) => (
                    <ReadingCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}

            {/* Pronunciation Results */}
            {results && results.pronunciation.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Pronunciation ({results.pronunciation.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {results.pronunciation.map((item) => (
                    <PronunciationCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  )
}
