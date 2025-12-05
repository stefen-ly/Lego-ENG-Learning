"use client"

import { Sparkles, BookOpen, ArrowRight, Globe2, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRef, useState, useEffect } from "react"

export default function VocabularyPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const userWordlistsScrollRef = useRef<HTMLDivElement>(null)
  const cardsScrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [canScrollLeftUser, setCanScrollLeftUser] = useState(false)
  const [canScrollRightUser, setCanScrollRightUser] = useState(true)
  const [showLeftScroll, setShowLeftScroll] = useState(false)
  const [showRightScroll, setShowRightScroll] = useState(false)

  const levels = [
    {
      level: "A1",
      color: "bg-gradient-to-br from-blue-200 via-blue-100 to-blue-50",
      textColor: "text-blue-700",
      plantColor: "text-blue-500",
      borderColor: "border-blue-200",
      shadowColor: "hover:shadow-blue-200/50",
    },
    {
      level: "A2",
      color: "bg-gradient-to-br from-sky-200 via-sky-100 to-sky-50",
      textColor: "text-sky-700",
      plantColor: "text-sky-500",
      borderColor: "border-sky-200",
      shadowColor: "hover:shadow-sky-200/50",
    },
    {
      level: "B1",
      color: "bg-gradient-to-br from-teal-200 via-teal-100 to-teal-50",
      textColor: "text-teal-700",
      plantColor: "text-teal-500",
      borderColor: "border-teal-200",
      shadowColor: "hover:shadow-teal-200/50",
    },
    {
      level: "B2",
      color: "bg-gradient-to-br from-emerald-200 via-emerald-100 to-emerald-50",
      textColor: "text-emerald-700",
      plantColor: "text-emerald-500",
      borderColor: "border-emerald-200",
      shadowColor: "hover:shadow-emerald-200/50",
    },
    {
      level: "C1",
      color: "bg-gradient-to-br from-amber-200 via-amber-100 to-amber-50",
      textColor: "text-amber-700",
      plantColor: "text-amber-500",
      borderColor: "border-amber-200",
      shadowColor: "hover:shadow-amber-200/50",
    },
    {
      level: "C2",
      color: "bg-gradient-to-br from-rose-200 via-rose-100 to-rose-50",
      textColor: "text-rose-700",
      plantColor: "text-rose-500",
      borderColor: "border-rose-200",
      shadowColor: "hover:shadow-rose-200/50",
    },
  ]

  const userWordlists = [
    {
      id: 1,
      title: "English Vocabulary...",
      author: "Lili",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      wordCount: 61,
      date: "14 Oct",
      views: 2438,
      illustration: "📚",
      bgColor: "bg-purple-100",
    },
    {
      id: 2,
      title: "504 Absolutely Es...",
      author: "Lili",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      wordCount: 43,
      date: "12 Oct",
      views: 1259,
      illustration: "📖",
      bgColor: "bg-blue-100",
    },
    {
      id: 3,
      title: "Oxford Word Skill...",
      author: "Neenz",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      wordCount: 101,
      date: "14 Oct",
      views: 876,
      illustration: "📕",
      bgColor: "bg-pink-100",
    },
    {
      id: 4,
      title: "English Vocabula...",
      author: "Lili",
      authorAvatar: "/placeholder.svg?height=32&width=32",
      wordCount: 101,
      date: "22 Oct",
      views: 1523,
      illustration: "📚",
      bgColor: "bg-purple-100",
    },
  ]

  const commonWordsList = [
    {
      number: 1,
      category: "Basic Words",
      description: "Commonly used words in everyday English.",
      href: "/vocabulary/basic-words",
    },
    {
      number: 2,
      category: "Travel Words",
      description: "Words related to travel and tourism.",
      href: "/vocabulary/travel-words",
    },
    {
      number: 3,
      category: "Food Words",
      description: "Words related to food and dining.",
      href: "/vocabulary/food-words",
    },
    {
      number: 4,
      category: "Technology Words",
      description: "Words related to technology and computing.",
      href: "/vocabulary/technology-words",
    },
  ]

  useEffect(() => {
    checkScrollButtons()
    checkScrollButtonsUser()
    checkScrollCards()
  }, [])

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 200
      scrollContainerRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" })
      setTimeout(checkScrollButtons, 300)
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const cardWidth = 200
      scrollContainerRef.current.scrollBy({ left: cardWidth, behavior: "smooth" })
      setTimeout(checkScrollButtons, 300)
    }
  }

  const checkScrollButtonsUser = () => {
    if (userWordlistsScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = userWordlistsScrollRef.current
      setCanScrollLeftUser(scrollLeft > 0)
      setCanScrollRightUser(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scrollLeftUser = () => {
    if (userWordlistsScrollRef.current) {
      const cardWidth = 280
      userWordlistsScrollRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" })
      setTimeout(checkScrollButtonsUser, 300)
    }
  }

  const scrollRightUser = () => {
    if (userWordlistsScrollRef.current) {
      const cardWidth = 280
      userWordlistsScrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" })
      setTimeout(checkScrollButtonsUser, 300)
    }
  }

  const checkScrollCards = () => {
    if (cardsScrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = cardsScrollRef.current
      setShowLeftScroll(scrollLeft > 0)
      setShowRightScroll(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  const scrollCards = (direction: "left" | "right") => {
    if (cardsScrollRef.current) {
      const cardWidth = 180
      cardsScrollRef.current.scrollBy({ left: direction === "left" ? -cardWidth : cardWidth, behavior: "smooth" })
      setTimeout(checkScrollCards, 300)
    }
  }

  const handleScroll = () => {
    checkScrollCards()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Sparkles className="w-10 h-10 text-orange-500 animate-pulse" />
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              Learn English Vocabulary
            </h1>
            <Sparkles className="w-10 h-10 text-orange-500 animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Learn thousands of English words with examples and interactive exercises
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* My Wordlists Card */}
          <Link href="/vocabulary/my-wordlists">
            <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 hover:shadow-2xl hover:border-blue-300 transition-all duration-300 cursor-pointer group h-full">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 rounded-xl group-hover:bg-blue-100 transition-colors">
                    <BookOpen className="w-6 h-6 text-gray-700 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">My Wordlists</h2>
                </div>
                <ArrowRight className="w-6 h-6 text-blue-600 group-hover:translate-x-2 transition-transform duration-300" />
              </div>
              <div className="flex justify-center py-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="w-10 h-10 text-blue-700" />
                </div>
              </div>
            </div>
          </Link>

          {/* Start Learning Card */}
          <div className="bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 border-2 border-blue-300 rounded-3xl p-6 relative overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-blue-900 mb-4 leading-tight">
                Start learning English step by step
              </h2>
              <Button
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 border-2 border-blue-600 rounded-full px-8 py-5 text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                Start learning
              </Button>
            </div>
            <div className="absolute bottom-0 right-0 w-36 h-36 opacity-90">
              <Globe2 className="w-full h-full text-blue-400" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Info Box */}
          <div className="lg:col-span-4 bg-gradient-to-br from-white to-slate-50 border-2 border-slate-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105">
            <h2 className="text-3xl font-bold text-foreground mb-4 leading-tight">Level-Based English Vocabulary</h2>
            <p className="text-muted-foreground mb-6 text-base leading-relaxed">
              Here you will find different wordlists categorized by level according to CEFR.
            </p>
            <Button
              variant="ghost"
              className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent group flex items-center gap-2"
            >
              <span className="text-base font-semibold">Explore</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
          </div>

          {/* Right Level Cards */}
          <div className="lg:col-span-8 relative">
            {canScrollLeft && (
              <button
                onClick={scrollLeft}
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 rounded-full p-2.5 transition-all duration-300 hover:scale-110"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5 text-slate-700" />
              </button>
            )}

            {canScrollRight && (
              <button
                onClick={scrollRight}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 rounded-full p-2.5 transition-all duration-300 hover:scale-110"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5 text-slate-700" />
              </button>
            )}

            <div
              ref={scrollContainerRef}
              onScroll={checkScrollButtons}
              className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory scroll-smooth px-2"
            >
              {levels.map((item, index) => (
                <Link
                  key={item.level}
                  href={`/vocabulary/${item.level.toLowerCase()}`}
                  className="flex-shrink-0 group snap-start"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`${item.color} ${item.borderColor} ${item.shadowColor} border-2 rounded-2xl p-5 w-40 h-48 flex flex-col items-center justify-center transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 hover:-translate-y-3 relative overflow-hidden cursor-pointer group-hover:border-current`}
                    >
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white to-transparent" />
                      </div>

                      <div
                        className={`relative z-10 text-6xl font-black ${item.textColor} mb-2 drop-shadow-md group-hover:scale-110 transition-transform duration-300`}
                      >
                        {item.level}
                      </div>

                      <div
                        className={`absolute bottom-4 ${item.plantColor} opacity-50 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110`}
                      >
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                          <path
                            d="M24 44 Q22 30 18 22 Q14 16 12 10"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M24 44 Q26 30 30 22 Q34 16 36 10"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <circle cx="18" cy="22" r="4" fill="currentColor" opacity="0.8" />
                          <circle cx="30" cy="22" r="4" fill="currentColor" opacity="0.8" />
                          <circle cx="14" cy="14" r="3" fill="currentColor" opacity="0.6" />
                          <circle cx="34" cy="14" r="3" fill="currentColor" opacity="0.6" />
                        </svg>
                      </div>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-foreground text-center group-hover:text-blue-600 transition-colors duration-300">
                      {item.level} Level Wordlist
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* User-Created Wordlists Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-6 lg:p-12 shadow-lg">
          {/* Mobile Header */}
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-2xl font-bold text-foreground">User-Created Wordlists</h2>
            <Button variant="ghost" size="icon" className="rounded-full text-blue-600 hover:bg-blue-50">
              <ArrowRight className="w-6 h-6" />
            </Button>
          </div>

          {/* Desktop Grid Layout */}
          <div className="hidden lg:grid grid-cols-12 gap-8 items-start mb-6">
            {/* Left Info Section */}
            <div className="col-span-4">
              <h2 className="text-3xl font-bold text-foreground mb-4">User-Created Wordlists</h2>
              <p className="text-muted-foreground text-base mb-6 leading-relaxed">
                Public wordlists can improve your vocabulary knowledge in many ways
              </p>
              <Button
                variant="outline"
                className="rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 hover:text-blue-700 px-6 py-5 font-semibold bg-transparent"
              >
                <Globe2 className="w-5 h-5 mr-2" />
                See all wordlists
              </Button>
            </div>
          </div>

          {/* Carousel Section - Full Width on Mobile, Constrained on Desktop */}
          <div className="relative lg:pl-0">
            {canScrollLeftUser && (
              <button
                onClick={scrollLeftUser}
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 rounded-full p-2.5 transition-all duration-300 hover:scale-110 hidden lg:block"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-6 h-6 text-slate-700" />
              </button>
            )}

            {canScrollRightUser && (
              <button
                onClick={scrollRightUser}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 rounded-full p-2.5 transition-all duration-300 hover:scale-110 hidden lg:block"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-6 h-6 text-slate-700" />
              </button>
            )}

            <div
              ref={userWordlistsScrollRef}
              onScroll={checkScrollButtonsUser}
              className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory scroll-smooth"
            >
              {userWordlists.map((wordlist) => (
                <Link
                  key={wordlist.id}
                  href={`/vocabulary/wordlist/${wordlist.id}`}
                  className="flex-shrink-0 snap-start group"
                >
                  <div className="bg-white border-2 border-slate-200 rounded-2xl p-5 w-72 lg:w-64 hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer">
                    {/* View Count Badge */}
                    <div className="flex justify-end mb-3">
                      <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                        <span className="text-xs font-semibold">{wordlist.views}</span>
                      </div>
                    </div>

                    {/* Book Illustration */}
                    <div className="flex justify-center mb-4">
                      <div className={`${wordlist.bgColor} rounded-2xl p-6 w-28 h-28 flex items-center justify-center`}>
                        <div className="text-5xl">{wordlist.illustration}</div>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-bold text-lg text-foreground mb-3 text-center line-clamp-1">
                      {wordlist.title}
                    </h3>

                    {/* Author */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-6 h-6 bg-slate-200 rounded-full flex items-center justify-center overflow-hidden">
                        <img
                          src={wordlist.authorAvatar || "/placeholder.svg"}
                          alt={wordlist.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-sm text-muted-foreground font-medium">{wordlist.author}</span>
                    </div>

                    {/* Stats and Arrow */}
                    <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{wordlist.wordCount}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span>{wordlist.date}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Most Common Words Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-3xl shadow-xl p-6 lg:p-12 border border-purple-100">
          <div className="flex flex-col lg:flex-row lg:gap-16 lg:items-center">
            {/* Left Info Section */}
            <div className="lg:w-1/3 lg:shrink-0 mb-6 lg:mb-0">
              <h2 className="text-3xl lg:text-5xl font-black text-gray-900 mb-3 lg:mb-5 leading-tight">
                Most common words
              </h2>
              <p className="text-gray-600 text-sm lg:text-lg mb-6 lg:mb-8 leading-relaxed">
                Here you will find lists of English vocabulary based on how common they are used in the English
                language.
              </p>
              <Button
                variant="ghost"
                className="p-0 h-auto text-indigo-600 hover:text-indigo-700 hover:bg-transparent group flex items-center gap-2 font-semibold text-sm lg:text-base"
              >
                Explore all
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Button>
            </div>

            {/* Right Cards Section with Scroll */}
            <div className="relative lg:flex-1">
              {/* Scroll Left Button */}
              {showLeftScroll && (
                <button
                  onClick={() => scrollCards("left")}
                  className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 border border-gray-200"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700" />
                </button>
              )}

              {/* Scrollable Cards Container */}
              <div
                ref={cardsScrollRef}
                className="flex gap-4 lg:gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-2 lg:pb-4 -mx-2 px-2"
                onScroll={handleScroll}
              >
                {commonWordsList.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    className="group flex-shrink-0 w-[calc(50%-0.5rem)] min-w-[160px] lg:w-48 bg-white rounded-xl lg:rounded-2xl p-4 lg:p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-indigo-200 hover:-translate-y-2"
                  >
                    {/* Number Badge */}
                    <div className="flex items-center justify-center mb-3 lg:mb-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full blur-sm opacity-60"></div>
                        <div className="relative bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full w-12 h-12 lg:w-16 lg:h-16 flex items-center justify-center shadow-lg">
                          <span className="text-2xl lg:text-3xl font-black text-white drop-shadow-md">
                            {item.number}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Star Icon */}
                    <div className="flex justify-center mb-2 lg:mb-3">
                      <svg
                        className="w-6 h-6 lg:w-8 lg:h-8 text-yellow-400 drop-shadow-sm"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    </div>

                    {/* Category Label */}
                    <p className="text-sm lg:text-base font-bold text-gray-900 text-center mb-1 lg:mb-2 group-hover:text-indigo-600 transition-colors">
                      {item.category}
                    </p>

                    {/* Description */}
                    <p className="text-xs text-gray-500 text-center leading-relaxed line-clamp-2 lg:line-clamp-none">
                      {item.description}
                    </p>

                    {/* Arrow Icon */}
                    <div className="flex justify-center mt-3 lg:mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 text-indigo-600" />
                    </div>
                  </Link>
                ))}
              </div>

              {/* Scroll Right Button */}
              {showRightScroll && (
                <button
                  onClick={() => scrollCards("right")}
                  className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 border border-gray-200"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Categorized Wordlists Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-foreground">Categorized Wordlists</h2>
          <Button variant="ghost" className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent group">
            <ArrowRight className="w-7 h-7 group-hover:translate-x-2 transition-transform duration-300" />
          </Button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Adverbs Card */}
          <Link href="/vocabulary/adverbs">
            <div className="relative bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl p-8 h-40 flex items-center justify-center overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105">
              {/* Decorative shapes */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-4 left-6 w-8 h-8 border-2 border-purple-300 rounded-full" />
                <div className="absolute top-8 right-8 w-6 h-6 border-2 border-purple-300 rounded-full" />
                <div className="absolute bottom-6 left-12 w-5 h-5 border-2 border-purple-300 rounded-full" />
                <div className="absolute bottom-8 right-12 w-7 h-7 border-2 border-purple-300 rounded-full" />
                <div className="absolute top-12 right-20 w-4 h-4 border-2 border-purple-300 rounded-full" />
              </div>
              <h3 className="relative z-10 text-3xl font-bold text-purple-900 group-hover:scale-110 transition-transform duration-300">
                Adverbs
              </h3>
            </div>
          </Link>

          {/* Verbs Card */}
          <Link href="/vocabulary/verbs">
            <div className="relative bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-8 h-40 flex items-center justify-center overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105">
              {/* Decorative shapes */}
              <div className="absolute inset-0 opacity-30">
                <div
                  className="absolute top-6 left-8 w-6 h-6 border-2 border-green-300"
                  style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
                />
                <div
                  className="absolute top-10 right-10 w-5 h-5 border-2 border-green-300"
                  style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
                />
                <div className="absolute bottom-8 left-14 w-7 h-7 border-2 border-green-300 rounded-full" />
                <div
                  className="absolute bottom-12 right-16 w-4 h-4 border-2 border-green-300"
                  style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
                />
                <div className="absolute top-16 right-6 w-6 h-6 border-2 border-green-300 rounded-full" />
              </div>
              <h3 className="relative z-10 text-3xl font-bold text-green-900 group-hover:scale-110 transition-transform duration-300">
                Verbs
              </h3>
            </div>
          </Link>

          {/* Adjectives Card */}
          <Link href="/vocabulary/adjectives">
            <div className="relative bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 h-40 flex items-center justify-center overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105">
              {/* Decorative shapes */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-5 left-10 w-7 h-7 border-2 border-blue-300 rounded-full" />
                <div className="absolute top-12 right-8 w-5 h-5 border-2 border-blue-300 rotate-45" />
                <div className="absolute bottom-10 left-16 w-6 h-6 border-2 border-blue-300 rotate-45" />
                <div className="absolute bottom-6 right-14 w-8 h-8 border-2 border-blue-300 rounded-full" />
                <div className="absolute top-8 right-20 w-4 h-4 border-2 border-blue-300 rotate-45" />
              </div>
              <h3 className="relative z-10 text-3xl font-bold text-blue-900 group-hover:scale-110 transition-transform duration-300">
                Adjectives
              </h3>
            </div>
          </Link>

          {/* Other Card */}
          <Link href="/vocabulary/other">
            <div className="relative bg-gradient-to-br from-pink-100 to-pink-200 rounded-3xl p-8 h-40 flex items-center justify-center overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-105">
              {/* Decorative shapes */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-6 left-12 w-6 h-6 border-2 border-pink-300 rounded-full" />
                <div className="absolute top-10 right-6 w-7 h-7 border-2 border-pink-300 rounded-full" />
                <div className="absolute bottom-8 left-8 w-5 h-5 border-2 border-pink-300 rounded-full" />
                <div className="absolute bottom-14 right-12 w-8 h-8 border-2 border-pink-300 rounded-full" />
                <div className="absolute top-14 right-18 w-4 h-4 border-2 border-pink-300 rounded-full" />
              </div>
              <h3 className="relative z-10 text-3xl font-bold text-pink-900 group-hover:scale-110 transition-transform duration-300">
                Other
              </h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Topical Vocabulary Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="p-6 lg:p-0 lg:grid lg:grid-cols-2 lg:gap-0 lg:items-center lg:min-h-[280px]">
          {/* Header for mobile with arrow button */}
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <h2 className="text-3xl font-bold text-foreground">Topical Vocabulary</h2>
            <Button variant="ghost" className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent">
              <ArrowRight className="w-7 h-7" />
            </Button>
          </div>

          {/* Description for mobile */}
          <p className="text-muted-foreground text-sm mb-6 leading-relaxed lg:hidden">
            Here you will find extensive wordlists categorized by topic. Each topic includes subcategories that will
            help you expand your vocabulary knowledge.
          </p>

          {/* Mobile Cards Grid */}
          <div className="grid grid-cols-3 gap-3 lg:hidden">
            {/* Appearance Card */}
            <div className="bg-white border border-green-200 rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="2" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v2m-3 0h6" />
                  <rect x="8" y="17" width="8" height="2" rx="1" strokeWidth={2} />
                </svg>
              </div>
              <p className="text-xs font-semibold text-gray-700 text-center">Appearance</p>
            </div>

            {/* Animals Card */}
            <div className="bg-white border border-green-200 rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.5c-3.5 0-6 2-6 4.5s2.5 4.5 6 4.5 6-2 6-4.5-2.5-4.5-6-4.5z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v3m0 8v3" />
                </svg>
              </div>
              <p className="text-xs font-semibold text-gray-700 text-center">Animals</p>
            </div>

            {/* Colors & Shapes Card */}
            <div className="bg-white border border-green-200 rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" strokeWidth={2} />
                  <rect x="8" y="14" width="4" height="4" strokeWidth={2} />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 9l3 3-3 3" />
                </svg>
              </div>
              <p className="text-xs font-semibold text-gray-700 text-center">Colors</p>
              <p className="text-[10px] text-gray-500 text-center">&amp; Shapes</p>
            </div>
          </div>

          {/* Desktop Left Info Section */}
          <div className="hidden lg:block p-10 lg:p-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Topical Vocabulary</h2>
            <p className="text-muted-foreground text-base mb-8 leading-relaxed">
              Here you will find extensive wordlists categorized by topic. Each topic includes subcategories that will
              help you expand your vocabulary knowledge.
            </p>
            <Button
              variant="ghost"
              className="p-0 h-auto text-blue-600 hover:text-blue-700 hover:bg-transparent group flex items-center gap-2"
            >
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </Button>
          </div>

          {/* Desktop Right Decorative Cards */}
          <div className="relative h-full min-h-[280px] hidden lg:flex items-center justify-center p-8">
            {/* Decorative tilted topic cards */}
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Animals Card */}
              <div className="absolute top-4 right-32 transform rotate-12 hover:rotate-6 transition-transform duration-300">
                <div className="bg-white border-2 border-green-200 rounded-2xl p-6 w-32 h-40 shadow-lg hover:shadow-2xl transition-shadow flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6.5c-3.5 0-6 2-6 4.5s2.5 4.5 6 4.5 6-2 6-4.5-2.5-4.5-6-4.5z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v3m0 8v3" />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-gray-700 text-center">Animals</p>
                </div>
              </div>

              {/* Clothes Card */}
              <div className="absolute top-0 right-0 transform rotate-6 hover:rotate-3 transition-transform duration-300">
                <div className="bg-white border-2 border-green-200 rounded-2xl p-6 w-32 h-40 shadow-lg hover:shadow-2xl transition-shadow flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-gray-700 text-center">Clothes</p>
                  <p className="text-xs text-gray-500 text-center">Fashion</p>
                </div>
              </div>

              {/* Arts Card */}
              <div className="absolute bottom-8 right-44 transform -rotate-6 hover:-rotate-3 transition-transform duration-300">
                <div className="bg-white border-2 border-green-200 rounded-2xl p-6 w-32 h-40 shadow-lg hover:shadow-2xl transition-shadow flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" strokeWidth={2} />
                      <circle cx="12" cy="12" r="3" fill="currentColor" />
                      <circle cx="12" cy="7" r="1.5" fill="currentColor" />
                      <circle cx="12" cy="17" r="1.5" fill="currentColor" />
                      <circle cx="7" cy="12" r="1.5" fill="currentColor" />
                      <circle cx="17" cy="12" r="1.5" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-gray-700 text-center">Arts</p>
                </div>
              </div>

              {/* Science Card */}
              <div className="absolute bottom-0 right-8 transform rotate-3 hover:rotate-1 transition-transform duration-300">
                <div className="bg-white border-2 border-green-200 rounded-2xl p-6 w-32 h-40 shadow-lg hover:shadow-2xl transition-shadow flex flex-col items-center justify-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-10 h-10 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                      />
                    </svg>
                  </div>
                  <p className="text-sm font-semibold text-gray-700 text-center">Science</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
