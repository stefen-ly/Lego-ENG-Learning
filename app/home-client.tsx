"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  BookOpen,
  MessageSquare,
  Lightbulb,
  BookText,
  Mic,
  ChevronDown,
  ChevronUp,
  Package,
  ClipboardList,
  BarChart3,
  FileText,
  Coins,
  FolderOpen,
  Brain,
  ClipboardCheck,
} from "lucide-react"

export default function HomeClient() {
  const [showAllLanguages, setShowAllLanguages] = useState(false)

  const languages = [
    {
      name: "English",
      native: "English",
      flag: "🇬🇧",
      color: "from-blue-50 to-blue-100",
      hoverColor: "hover:border-blue-400",
    },
    {
      name: "Chinese",
      native: "中文",
      flag: "🇨🇳",
      color: "from-red-50 to-red-100",
      hoverColor: "hover:border-red-400",
    },
    {
      name: "Japanese",
      native: "日本語",
      flag: "🇯🇵",
      color: "from-purple-50 to-purple-100",
      hoverColor: "hover:border-purple-400",
    },
    {
      name: "Korean",
      native: "한국어",
      flag: "🇰🇷",
      color: "from-pink-50 to-pink-100",
      hoverColor: "hover:border-pink-400",
    },
    {
      name: "German",
      native: "Deutsch",
      flag: "🇩🇪",
      color: "from-yellow-50 to-yellow-100",
      hoverColor: "hover:border-yellow-400",
    },
    {
      name: "French",
      native: "français",
      flag: "🇫🇷",
      color: "from-indigo-50 to-indigo-100",
      hoverColor: "hover:border-indigo-400",
    },
    {
      name: "Spanish",
      native: "Español",
      flag: "🇪🇸",
      color: "from-orange-50 to-orange-100",
      hoverColor: "hover:border-orange-400",
    },
    {
      name: "Italian",
      native: "Italiano",
      flag: "🇮🇹",
      color: "from-green-50 to-green-100",
      hoverColor: "hover:border-green-400",
    },
    {
      name: "Portuguese",
      native: "Português",
      flag: "🇵🇹",
      color: "from-teal-50 to-teal-100",
      hoverColor: "hover:border-teal-400",
    },
    {
      name: "Russian",
      native: "Русский",
      flag: "🇷🇺",
      color: "from-cyan-50 to-cyan-100",
      hoverColor: "hover:border-cyan-400",
    },
    {
      name: "Arabic",
      native: "العربية",
      flag: "🇸🇦",
      color: "from-emerald-50 to-emerald-100",
      hoverColor: "hover:border-emerald-400",
    },
    {
      name: "Hindi",
      native: "हिन्दी",
      flag: "🇮🇳",
      color: "from-rose-50 to-rose-100",
      hoverColor: "hover:border-rose-400",
    },
  ]

  const displayedLanguages = showAllLanguages ? languages : languages.slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50/30 to-white">
      <HeroBanner />

      <section className="relative bg-gradient-to-br from-[#e8e6f5] via-white to-[#f0eef8] py-16 sm:py-20 lg:py-24">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#8b7fd9]/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#8b7fd9]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-14 lg:mb-16 space-y-3">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
              Select Your Learning Language
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Choose from our wide selection of languages and start your journey
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-12">
            {displayedLanguages.map((language, index) => (
              <button
                key={language.name}
                className={`group relative bg-white hover:bg-gradient-to-br ${language.color} rounded-2xl p-5 sm:p-6 flex items-center gap-5 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-gray-100 ${language.hoverColor} overflow-hidden`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-xl overflow-hidden shadow-md bg-white flex items-center justify-center text-3xl sm:text-4xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  {language.flag}
                </div>
                <div className="relative text-left flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-[#3d5a99] transition-colors duration-300 mb-1">
                    {language.name}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 font-medium group-hover:text-gray-700 transition-colors">
                    {language.native}
                  </p>
                </div>
                <div className="relative opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-6 h-6 text-[#3d5a99]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setShowAllLanguages(!showAllLanguages)}
              className="group relative px-10 py-4 bg-white hover:bg-[#3d5a99] text-gray-700 hover:text-white font-semibold rounded-full shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-gray-200 hover:border-[#3d5a99] flex items-center gap-3 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#3d5a99] to-[#5a7bc2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-3 text-base">
                {showAllLanguages ? (
                  <>
                    Show Less
                    <ChevronUp className="w-5 h-5 group-hover:animate-bounce" />
                  </>
                ) : (
                  <>
                    See More Languages
                    <ChevronDown className="w-5 h-5 group-hover:animate-bounce" />
                  </>
                )}
              </span>
            </button>
          </div>

          <p className="text-center mt-5 text-sm text-gray-500">
            Showing {displayedLanguages.length} of {languages.length} languages
          </p>
        </div>
      </section>

      <FeaturesShowcase />

      <StatsSection />
    </div>
  )
}

export function HeroBanner() {
  return (
    <section className="relative min-h-[80vh] bg-gradient-to-b from-white via-gray-50/40 to-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#8b7fd9]/8 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#8dd5dd]/8 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#f4ba87]/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="text-center space-y-8 mb-24 sm:mb-28 lg:mb-32">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight tracking-tight">
            <span className="inline-block animate-bounce" style={{ animationDuration: "3s" }}>
              🇬🇧
            </span>{" "}
            <span className="inline-block hover:scale-105 transition-transform duration-300">Learn English with </span>
            <span className="relative inline-block">
              <span className="relative z-10 text-[#8b7fd9] font-extrabold bg-gradient-to-r from-[#7c6fcf] via-[#8b7fd9] to-[#a494e6] bg-clip-text text-transparent">
                LeGo
              </span>
              <span className="absolute -bottom-3 left-0 right-0 h-4 bg-[#8b7fd9]/20 blur-sm" />
            </span>{" "}
            <span className="inline-block animate-bounce" style={{ animationDuration: "3s", animationDelay: "0.2s" }}>
              🇬🇧
            </span>
          </h1>
          <p className="text-xl sm:text-2xl lg:text-3xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
            LanGeek is a language learning platform that makes your learning process{" "}
            <span className="text-[#8b7fd9] font-semibold">faster</span> and{" "}
            <span className="text-[#8b7fd9] font-semibold">easier</span>.
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6 lg:gap-7 auto-rows-min">
            {/* Column 1, Row 1-2 - Vocabulary (spans 2 rows on mobile) */}
            <Link
              href="/vocabulary"
              className="group relative bg-gradient-to-br from-[#8dd5dd] via-[#7dc9d6] to-[#6cc4d0] rounded-3xl p-6 hover:scale-110 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out overflow-hidden lg:translate-y-6 animate-fadeInUp cursor-pointer row-span-2 lg:row-span-1 lg:col-start-1 min-h-[280px] sm:min-h-[320px]"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500">
                <svg className="w-full h-full" viewBox="0 0 200 300" preserveAspectRatio="none">
                  <path d="M0,100 Q50,120 100,100 T200,100 L200,0 L0,0 Z" fill="white" />
                  <path d="M0,200 Q50,180 100,200 T200,200 L200,300 L0,300 Z" fill="white" />
                  <circle cx="40" cy="150" r="30" fill="white" opacity="0.2" />
                  <circle cx="160" cy="180" r="25" fill="white" opacity="0.15" />
                </svg>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:scale-125 group-hover:rotate-12 group-hover:bg-white/80 transition-all duration-500">
                  <BookOpen size={20} className="text-[#6cc4d0] drop-shadow-lg" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                  Vocabulary
                </h3>
                <p className="text-sm text-gray-800/90 font-medium">Learn English Vocabulary</p>
              </div>
            </Link>

            {/* Column 2, Row 1 - Expressions */}
            <Link
              href="/expressions"
              className="group relative bg-gradient-to-br from-[#f4ba87] via-[#f2b380] to-[#f0ab77] rounded-3xl p-6 hover:scale-110 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out overflow-hidden lg:translate-y-12 animate-fadeInUp cursor-pointer row-span-1 lg:col-start-2 min-h-[180px] sm:min-h-[200px]"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity duration-500">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-white/50 rounded-full"
                    style={{ top: `${(i * 37) % 100}%`, left: `${(i * 53) % 100}%` }}
                  />
                ))}
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:scale-125 group-hover:rotate-12 group-hover:bg-white/80 transition-all duration-500">
                  <Lightbulb size={20} className="text-[#f0ab77] drop-shadow-lg" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                  Expressions
                </h3>
                <p className="text-sm text-gray-800/90 font-medium">Learn Expressions and Idioms</p>
              </div>
            </Link>

            {/* Column 2, Row 2 - Reading */}
            <Link
              href="/reading"
              className="group relative bg-gradient-to-br from-[#a0d8d8] via-[#92d4d4] to-[#84d0d0] rounded-3xl p-6 hover:scale-110 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out overflow-hidden animate-fadeInUp cursor-pointer row-span-1 lg:col-start-3 min-h-[180px] sm:min-h-[200px]"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="absolute inset-0 opacity-35 group-hover:opacity-45 transition-opacity duration-500">
                <svg className="w-full h-full" viewBox="0 0 200 300" preserveAspectRatio="none">
                  <path
                    d="M0,100 Q30,115 60,100 Q90,85 120,100 Q150,115 180,100 Q200,90 200,100 L200,140 Q200,130 180,140 Q150,155 120,140 Q90,130 60,140 Q30,155 0,140 Z"
                    stroke="white"
                    strokeWidth="5"
                    fill="none"
                  />
                  <path
                    d="M0,175 Q30,190 60,175 Q90,160 120,175 Q150,190 180,175 Q200,165 200,175 L200,215 Q200,205 180,215 Q150,230 120,215 Q90,205 60,215 Q30,230 0,215 Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:scale-125 group-hover:rotate-12 group-hover:bg-white/80 transition-all duration-500">
                  <BookText size={20} className="text-[#84d0d0] drop-shadow-lg" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">Reading</h3>
                <p className="text-sm text-gray-800/90 font-medium">Reading comprehension</p>
              </div>
            </Link>

            {/* Column 2, Row 3 - Pronunciation */}
            <Link
              href="/pronunciation"
              className="group relative bg-gradient-to-br from-[#f4e09d] via-[#f2dd95] to-[#f0da8d] rounded-3xl p-6 hover:scale-110 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out overflow-hidden lg:translate-y-12 animate-fadeInUp cursor-pointer row-span-1 lg:col-start-4 min-h-[180px] sm:min-h-[200px]"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity duration-500">
                <svg className="w-full h-full" viewBox="0 0 200 300" preserveAspectRatio="none">
                  <path
                    d="M0,50 Q30,70 60,50 Q90,30 120,50 Q150,70 180,50 Q200,40 200,50 L200,90 Q200,80 180,90 Q150,110 120,90 Q90,70 60,90 Q30,110 0,90 Z"
                    fill="white"
                  />
                  <path
                    d="M0,210 Q30,230 60,210 Q90,190 120,210 Q150,230 180,210 Q200,200 200,210 L200,250 Q200,240 180,250 Q150,270 120,250 Q90,230 60,250 Q30,270 0,250 Z"
                    fill="white"
                  />
                </svg>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:scale-125 group-hover:rotate-12 group-hover:bg-white/80 transition-all duration-500">
                  <Mic size={20} className="text-[#f0da8d] drop-shadow-lg" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">
                  Pronunciation
                </h3>
                <p className="text-sm text-gray-800/90 font-medium">Pronunciation Lessons</p>
              </div>
            </Link>

            {/* Column 1, Row 3 - Grammar */}
            <Link
              href="/grammar"
              className="group relative bg-gradient-to-br from-[#e8b5b5] via-[#e5adad] to-[#e2a5a5] rounded-3xl p-6 hover:scale-110 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 ease-out overflow-hidden lg:translate-y-6 animate-fadeInUp cursor-pointer row-span-1 lg:col-start-5 min-h-[180px] sm:min-h-[200px]"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="absolute inset-0">
                <div className="absolute top-10 right-6 w-5 h-5 bg-white/50 rounded-full animate-pulse" />
                <div
                  className="absolute top-16 right-10 w-4 h-4 bg-white/40 rounded-full animate-pulse"
                  style={{ animationDelay: "0.3s" }}
                />
                <div
                  className="absolute top-24 right-14 w-3 h-3 bg-white/35 rounded-full animate-pulse"
                  style={{ animationDelay: "0.6s" }}
                />
                <div
                  className="absolute bottom-14 left-6 w-5 h-5 bg-white/50 rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                />
                <div
                  className="absolute bottom-20 left-10 w-4 h-4 bg-white/40 rounded-full animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                />
                <div
                  className="absolute bottom-28 left-5 w-3 h-3 bg-white/35 rounded-full animate-pulse"
                  style={{ animationDelay: "0.8s" }}
                />
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className="w-12 h-12 bg-white/60 backdrop-blur-md rounded-full flex items-center justify-center shadow-xl group-hover:scale-125 group-hover:rotate-12 group-hover:bg-white/80 transition-all duration-500">
                  <MessageSquare size={20} className="text-[#e2a5a5] drop-shadow-lg" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors">Grammar</h3>
                <p className="text-sm text-gray-800/90 font-medium">English Grammar lessons</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export function FeaturesShowcase() {
  const features = [
    {
      id: 1,
      title: "Daily Words",
      description:
        "Daily Words is a digital version of the Leitner System but with the same aim of improving your vocabulary knowledge.",
      icon: Package,
      bgColor: "bg-gradient-to-br from-cyan-50 to-cyan-100/50",
    },
    {
      id: 2,
      title: "Word Review",
      description: "Review and practice words you have learned to reinforce your memory and retention.",
      icon: ClipboardList,
      bgColor: "bg-white",
    },
    {
      id: 3,
      title: "Spelling",
      description: "You can practice your pronunciation skills and find your mistakes.",
      icon: MessageSquare,
      bgColor: "bg-gradient-to-br from-purple-50 to-purple-100/50",
    },
    {
      id: 4,
      title: "User Stats",
      description: "Track your learning progress and see detailed statistics about your vocabulary growth.",
      icon: BarChart3,
      bgColor: "bg-white",
    },
    {
      id: 5,
      title: "Wordlist",
      description: "Create and manage custom word lists for focused learning and practice.",
      icon: FolderOpen,
      bgColor: "bg-gradient-to-br from-orange-50 to-orange-100/50",
    },
    {
      id: 6,
      title: "Dictionary",
      description: "Access comprehensive dictionary with definitions, examples, and pronunciations.",
      icon: FileText,
      bgColor: "bg-white",
    },
    {
      id: 7,
      title: "Flashcards",
      description: "Study with interactive flashcards to memorize vocabulary effectively.",
      icon: Coins,
      bgColor: "bg-gradient-to-br from-pink-50 to-pink-100/50",
    },
    {
      id: 8,
      title: "Analyzer",
      description: "Analyze your learning patterns and get personalized recommendations.",
      icon: Brain,
      bgColor: "bg-white",
    },
    {
      id: 9,
      title: "Quiz",
      description: "Test your knowledge with interactive quizzes and challenges.",
      icon: ClipboardCheck,
      bgColor: "bg-gradient-to-br from-blue-50 to-blue-100/50",
    },
  ]

  const [selectedFeature, setSelectedFeature] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto-rotation with pause on hover
  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setSelectedFeature((prev) => (prev + 1) % features.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isPaused, features.length])

  const handleFeatureClick = (index) => {
    setSelectedFeature(index)
    setIsPaused(true)
    setTimeout(() => setIsPaused(false), 3000)
  }

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-white via-gray-50/40 to-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Grid section - shows first on mobile */}
          <div className="order-1">
            <div className="grid grid-cols-3 gap-4 sm:gap-5 lg:gap-5">
              {features.map((feature, index) => {
                const Icon = feature.icon
                const isSelected = selectedFeature === index
                return (
                  <button
                    key={index}
                    onClick={() => handleFeatureClick(index)}
                    className={`group relative ${feature.bgColor} rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-6 aspect-square flex flex-col items-center justify-center transition-all duration-500 hover:scale-105 hover:shadow-2xl ${isSelected ? "ring-2 ring-[#3d5a99] ring-offset-4 scale-105 shadow-2xl" : "shadow-sm"} border border-gray-100 hover:border-[#3d5a99]/20`}
                  >
                    {isSelected && (
                      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 border-4 border-[#3d5a99] rounded-full translate-x-8 -translate-y-8" />
                      </div>
                    )}

                    <Icon
                      size={32}
                      className={`relative z-10 transition-all duration-500 lg:w-10 lg:h-10 ${isSelected ? "text-[#3d5a99]" : "text-gray-700 group-hover:text-[#3d5a99]"}`}
                      strokeWidth={2}
                    />

                    {isSelected && (
                      <p className="lg:hidden text-xs font-semibold text-[#3d5a99] mt-3 text-center leading-tight">
                        {feature.title}
                      </p>
                    )}

                    <p
                      className={`hidden lg:block text-sm font-semibold mt-3 text-center transition-all duration-300 leading-tight ${
                        isSelected
                          ? "text-[#3d5a99] opacity-100"
                          : "text-gray-700 opacity-0 group-hover:opacity-100 group-hover:text-[#3d5a99]"
                      }`}
                    >
                      {feature.title}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="order-2" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
            <div className="space-y-8">
              <div className="space-y-5">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  {features[selectedFeature].title}
                </h2>
                <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 leading-relaxed">
                  {features[selectedFeature].description}
                </p>
              </div>

              <div>
                <Link
                  href="#"
                  className="inline-flex items-center gap-3 px-10 py-4 bg-white border-2 border-[#3d5a99] text-[#3d5a99] rounded-full font-semibold hover:bg-[#3d5a99] hover:text-white transition-all duration-300 shadow-md hover:shadow-xl text-base"
                >
                  See more
                  <ChevronDown size={20} strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function StatsSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50/50 via-white to-purple-50/50 py-12 sm:py-16 lg:py-20 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-24 h-24 bg-blue-200/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-10 right-10 w-28 h-28 bg-purple-200/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
          {/* Stat 1 */}
          <div className="text-center group relative">
            <div className="text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-[#3d5a99] to-blue-600 bg-clip-text text-transparent mb-2 sm:mb-3 transition-all duration-300 group-hover:scale-110">
              50K+
            </div>
            <p className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">Active Learners</p>
            {/* Divider */}
            <div className="hidden sm:block absolute top-1/2 -right-4 lg:-right-6 w-px h-10 lg:h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent transform -translate-y-1/2" />
          </div>

          {/* Stat 2 */}
          <div className="text-center group relative">
            <div className="text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-[#3d5a99] to-blue-600 bg-clip-text text-transparent mb-2 sm:mb-3 transition-all duration-300 group-hover:scale-110">
              100K+
            </div>
            <p className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">Vocabulary Words</p>
            {/* Divider */}
            <div className="hidden sm:block absolute top-1/2 -right-4 lg:-right-6 w-px h-10 lg:h-12 bg-gradient-to-b from-transparent via-gray-300 to-transparent transform -translate-y-1/2" />
          </div>

          {/* Stat 3 */}
          <div className="text-center group">
            <div className="text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-[#3d5a99] to-blue-600 bg-clip-text text-transparent mb-2 sm:mb-3 transition-all duration-300 group-hover:scale-110">
              12+
            </div>
            <p className="text-xs sm:text-sm lg:text-base text-gray-600 font-medium">Languages Available</p>
          </div>
        </div>
      </div>
    </section>
  )
}
