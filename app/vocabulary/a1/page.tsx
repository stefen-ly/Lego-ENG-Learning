"use client"

import { BookOpen, Clock, Target, FileText, Repeat, Headphones, MessageSquare, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function A1VocabularyPage() {
  const lessons = [
    {
      id: 1,
      title: "Hello and Goodbye",
      illustration: "/handshake-illustration.png",
      wordCount: 16,
      duration: "9 m",
    },
    {
      id: 2,
      title: "People",
      illustration: "/people-faces-illustration.jpg",
      wordCount: 14,
      duration: "8 m",
    },
    {
      id: 3,
      title: "Family",
      illustration: "/family-tree-illustration.png",
      wordCount: 18,
      duration: "10 m",
    },
    {
      id: 4,
      title: "Numbers",
      illustration: "/numbers-123-illustration.jpg",
      wordCount: 20,
      duration: "12 m",
    },
    {
      id: 5,
      title: "Colors",
      illustration: "/color-palette-illustration.jpg",
      wordCount: 12,
      duration: "7 m",
    },
    {
      id: 6,
      title: "Days and Months",
      illustration: "/calendar-illustration.png",
      wordCount: 19,
      duration: "11 m",
    },
    {
      id: 7,
      title: "Food and Drinks",
      illustration: "/food-and-drinks-illustration.jpg",
      wordCount: 22,
      duration: "13 m",
    },
    {
      id: 8,
      title: "Animals",
      illustration: "/animals-illustration.jpg",
      wordCount: 17,
      duration: "10 m",
    },
  ]

  const totalWords = lessons.reduce((sum, lesson) => sum + lesson.wordCount, 0)
  const totalDuration = lessons.reduce((sum, lesson) => {
    const minutes = Number.parseInt(lesson.duration)
    return sum + minutes
  }, 0)

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      {/* Decorative Plus Signs - Left Side */}
      <div className="absolute left-8 top-20 space-y-4">
        {[...Array(8)].map((_, i) => (
          <div key={`left-${i}`} className="text-blue-400 text-xl font-light">
            +
          </div>
        ))}
      </div>

      {/* Decorative Plus Signs - Right Side */}
      <div className="absolute right-8 top-20 space-y-4">
        {[...Array(8)].map((_, i) => (
          <div key={`right-${i}`} className="text-blue-400 text-xl font-light">
            +
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-16">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Text Content */}
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">English A1 Vocabulary (Starter)</h1>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              A1 vocabulary list includes 32 lessons categorized by topic, difficulty, and usage according to CEFR. This
              is the first step in your vocabulary learning.
            </p>

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm mb-6">
              <Link href="/" className="text-blue-600 hover:underline font-medium">
                Home
              </Link>
              <span className="text-gray-400">/</span>
              <Link href="/vocabulary" className="text-blue-600 hover:underline font-medium">
                Vocabulary
              </Link>
              <span className="text-gray-400">/</span>
              <Link href="/vocabulary" className="text-blue-600 hover:underline font-medium">
                Level Based English Vocabulary
              </Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-700 font-medium">A1 Level Wordlist</span>
            </nav>

            {/* Stats */}
            <div className="flex items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span className="font-medium">32 Lesson</span>
              </div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                <span className="font-medium">{totalWords} Words</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="font-medium">5h 5m</span>
              </div>
            </div>
          </div>

          {/* Right: A1 Badge Illustration */}
          <div className="flex items-center justify-center lg:justify-end">
            <img src="/a1-level-badge.png" alt="A1 Level Badge" className="w-80 h-auto object-contain" />
          </div>
        </div>

        {/* Lessons List */}
        <div className="space-y-4">
          {lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg hover:border-blue-300 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between gap-6">
                {/* Left: Illustration and Info */}
                <div className="flex items-center gap-6 flex-1">
                  {/* Illustration */}
                  <div className="w-24 h-24 bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <img
                      src={lesson.illustration || "/placeholder.svg"}
                      alt={lesson.title}
                      className="w-16 h-16 object-contain"
                    />
                  </div>

                  {/* Title and Actions */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {index + 1}. {lesson.title}
                    </h3>

                    {/* Action Icons */}
                    <div className="flex items-center gap-2">
                      <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                        <FileText className="w-5 h-5 text-gray-600" />
                      </button>
                      <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                        <Repeat className="w-5 h-5 text-gray-600" />
                      </button>
                      <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                        <Headphones className="w-5 h-5 text-gray-600" />
                      </button>
                      <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                        <MessageSquare className="w-5 h-5 text-gray-600" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right: Actions and Stats */}
                <div className="flex items-center gap-6">
                  {/* Quick Actions */}
                  <div className="hidden md:flex items-center gap-3">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Target className="w-6 h-6 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <FileText className="w-6 h-6 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Bookmark className="w-6 h-6 text-gray-600" />
                    </button>
                  </div>

                  {/* Stats and Start Button */}
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-gray-600 mb-1">
                        <Target className="w-4 h-4" />
                        <span className="text-sm font-medium">{lesson.wordCount} Words</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-medium">{lesson.duration}</span>
                      </div>
                    </div>

                    <Link href={`/vocabulary/a1/lesson/${lesson.id}`}>
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 font-semibold shadow-md hover:shadow-lg transition-all duration-300 group-hover:scale-105">
                        Start
                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
