import Image from "next/image"
import Link from "next/link"
import { ChevronRight, BookOpen, Clock, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function A2VocabularyPage() {
  const lessons = [
    {
      id: "1",
      title: "House and Home",
      description: "Learn vocabulary about rooms, furniture, and household items",
      image: "/handshake-illustration.png",
      wordCount: 18,
      duration: "10m",
    },
    {
      id: "2",
      title: "Work and Jobs",
      description: "Explore different professions and workplace vocabulary",
      image: "/people-faces-illustration.jpg",
      wordCount: 20,
      duration: "11m",
    },
    {
      id: "3",
      title: "Weather and Seasons",
      description: "Vocabulary for describing weather conditions and seasons",
      image: "/family-tree-illustration.png",
      wordCount: 16,
      duration: "9m",
    },
    {
      id: "4",
      title: "Shopping",
      description: "Learn words related to shopping, money, and purchases",
      image: "/numbers-123-illustration.jpg",
      wordCount: 19,
      duration: "10m",
    },
    {
      id: "5",
      title: "Travel and Transportation",
      description: "Vocabulary for traveling, vehicles, and directions",
      image: "/color-palette-illustration.jpg",
      wordCount: 17,
      duration: "9m",
    },
    {
      id: "6",
      title: "Health and Body",
      description: "Learn about body parts, health, and medical vocabulary",
      image: "/calendar-illustration.png",
      wordCount: 21,
      duration: "11m",
    },
    {
      id: "7",
      title: "Hobbies and Interests",
      description: "Vocabulary for sports, hobbies, and leisure activities",
      image: "/food-and-drinks-illustration.jpg",
      wordCount: 18,
      duration: "10m",
    },
    {
      id: "8",
      title: "Technology",
      description: "Learn basic technology and internet vocabulary",
      image: "/animals-illustration.jpg",
      wordCount: 15,
      duration: "8m",
    },
  ]

  const totalWords = lessons.reduce((sum, lesson) => sum + lesson.wordCount, 0)
  const totalDuration = lessons.reduce((sum, lesson) => {
    const minutes = Number.parseInt(lesson.duration)
    return sum + minutes
  }, 0)

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Decorative Plus Signs - Left Side */}
      <div className="absolute left-8 top-20 space-y-8 hidden lg:block">
        {[...Array(8)].map((_, i) => (
          <div key={`left-${i}`} className="text-blue-400 text-xl">
            +
          </div>
        ))}
      </div>

      {/* Decorative Plus Signs - Right Side */}
      <div className="absolute right-8 top-20 space-y-8 hidden lg:block">
        {[...Array(8)].map((_, i) => (
          <div key={`right-${i}`} className="text-blue-400 text-xl">
            +
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row gap-8 items-start mb-12">
          {/* Left: Text Content */}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">English A2 Vocabulary (Elementary)</h1>
            <p className="text-lg text-gray-600 mb-6">
              A2 vocabulary list includes 32 lessons categorized by topic, difficulty, and usage according to CEFR. This
              is the elementary level in your vocabulary learning.
            </p>

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6">
              <Link href="/" className="text-blue-600 hover:underline">
                Home
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/vocabulary" className="text-blue-600 hover:underline">
                Vocabulary
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/vocabulary" className="text-blue-600 hover:underline">
                Level Based English Vocabulary
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">A2 Level Wordlist</span>
            </nav>

            {/* Stats */}
            <div className="flex items-center gap-6 text-gray-700">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                <span className="font-medium">32 Lesson</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-600">
                    <circle cx="12" cy="12" r="10" strokeWidth="2" />
                    <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <span className="font-medium">{totalWords} Words</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                <span className="font-medium">
                  {Math.floor(totalDuration / 60)}h {totalDuration % 60}m
                </span>
              </div>
            </div>
          </div>

          {/* Right: A2 Badge Image */}
          <div className="flex-shrink-0">
            <Image
              src="/a1-level-badge.png"
              alt="A2 Level Badge"
              width={300}
              height={300}
              className="w-64 h-64 object-contain"
            />
          </div>
        </div>

        {/* Lessons List */}
        <div className="space-y-6">
          {lessons.map((lesson, index) => (
            <div
              key={lesson.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center"
            >
              {/* Lesson Image */}
              <div className="flex-shrink-0">
                <Image
                  src={lesson.image || "/placeholder.svg"}
                  alt={lesson.title}
                  width={120}
                  height={120}
                  className="rounded-xl object-cover"
                />
              </div>

              {/* Lesson Info */}
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {index + 1}. {lesson.title}
                </h3>
                <p className="text-gray-600 mb-4">{lesson.description}</p>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path
                        d="M12 2L2 7l10 5 10-5-10-5z"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 17l10 5 10-5M2 12l10 5 10-5"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="2" />
                      <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2" />
                      <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth="2" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Stats and Start Button */}
              <div className="flex flex-row md:flex-col items-center gap-4 md:gap-3 w-full md:w-auto">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10" strokeWidth="2" />
                      <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <span>{lesson.wordCount} Words</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{lesson.duration}</span>
                  </div>
                </div>
                <Link href={`/vocabulary/a2/lesson/${lesson.id}`}>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full">
                    Start <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
