"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Volume2, X, BookOpen, Languages } from "lucide-react"
import Image from "next/image"

// Mock data for the lesson
const lessonData: Record<string, any> = {
  "1": {
    title: "Hello and Goodbye",
    words: [
      {
        word: "hello",
        pronunciation: "/həˈloʊ/ or /hɛ.loʊ/",
        partOfSpeech: "interjection",
        definition: "a word we say when we meet someone or answer the phone",
        synonyms: ["hi", "what's up", "greetings"],
        examples: ["Hello, I am the new student and my name is Sarah.", "Hello, I'm new here. Can you show me around?"],
        image: "/person-waving-hello-illustration.jpg",
      },
      {
        word: "goodbye",
        pronunciation: "/ɡʊdˈbaɪ/",
        partOfSpeech: "interjection",
        definition: "a word we say when we leave someone or end a conversation",
        synonyms: ["bye", "see you", "farewell"],
        examples: ["Goodbye! Have a nice day.", "I have to go now. Goodbye!"],
        image: "/person-waving-goodbye-illustration.jpg",
      },
      {
        word: "hi",
        pronunciation: "/haɪ/",
        partOfSpeech: "interjection",
        definition: "an informal way to greet someone",
        synonyms: ["hello", "hey"],
        examples: ["Hi! How are you today?", "Hi there! Nice to meet you."],
        image: "/casual-greeting-illustration.jpg",
      },
      {
        word: "bye",
        pronunciation: "/baɪ/",
        partOfSpeech: "interjection",
        definition: "an informal way to say goodbye",
        synonyms: ["goodbye", "see you"],
        examples: ["Bye! See you tomorrow.", "I need to leave. Bye!"],
        image: "/casual-goodbye-illustration.jpg",
      },
      {
        word: "good morning",
        pronunciation: "/ɡʊd ˈmɔːrnɪŋ/",
        partOfSpeech: "phrase",
        definition: "a greeting used in the morning",
        synonyms: ["morning", "good day"],
        examples: ["Good morning! Did you sleep well?", "Good morning, class. Please take your seats."],
        image: "/morning-sun-illustration.jpg",
      },
      {
        word: "good afternoon",
        pronunciation: "/ɡʊd ˌæftərˈnuːn/",
        partOfSpeech: "phrase",
        definition: "a greeting used in the afternoon",
        synonyms: ["afternoon"],
        examples: ["Good afternoon! How is your day going?", "Good afternoon, welcome to our store."],
        image: "/afternoon-illustration.jpg",
      },
      {
        word: "good evening",
        pronunciation: "/ɡʊd ˈiːvnɪŋ/",
        partOfSpeech: "phrase",
        definition: "a greeting used in the evening",
        synonyms: ["evening"],
        examples: ["Good evening! Would you like to join us for dinner?", "Good evening, ladies and gentlemen."],
        image: "/evening-sunset-illustration.jpg",
      },
      {
        word: "good night",
        pronunciation: "/ɡʊd naɪt/",
        partOfSpeech: "phrase",
        definition: "said when leaving someone or going to bed at night",
        synonyms: ["night", "sleep well"],
        examples: ["Good night! Sleep tight.", "Good night everyone. See you in the morning."],
        image: "/night-moon-stars-illustration.jpg",
      },
      {
        word: "thank you",
        pronunciation: "/θæŋk juː/",
        partOfSpeech: "phrase",
        definition: "an expression of gratitude",
        synonyms: ["thanks", "many thanks"],
        examples: ["Thank you for your help!", "Thank you very much for the gift."],
        image: "/gratitude-thank-you-illustration.jpg",
      },
    ],
  },
}

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const lessonId = params.lessonId as string
  const lesson = lessonData[lessonId]

  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [showTranslation, setShowTranslation] = useState(false)

  if (!lesson) {
    return <div>Lesson not found</div>
  }

  const currentWord = lesson.words[currentWordIndex]
  const totalWords = lesson.words.length

  const goToPrevious = () => {
    if (currentWordIndex > 0) {
      setCurrentWordIndex(currentWordIndex - 1)
    }
  }

  const goToNext = () => {
    if (currentWordIndex < totalWords - 1) {
      setCurrentWordIndex(currentWordIndex + 1)
    }
  }

  const playAudio = () => {
    // Audio playback functionality would go here
    console.log("[v0] Playing audio for:", currentWord.word)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600" />
                <span className="font-semibold text-gray-900">Review</span>
              </div>
              <div className="text-sm text-gray-500">A1 Level Wordlist / {lesson.title}</div>
            </div>

            {/* Progress Bar */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300"
                    style={{ width: `${((currentWordIndex + 1) / totalWords) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                  {currentWordIndex + 1} / {totalWords}
                </span>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Volume2 className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <BookOpen className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={() => router.back()}>
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Word Navigation Pills */}
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {lesson.words.map((word: any, index: number) => (
              <button
                key={index}
                onClick={() => setCurrentWordIndex(index)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  index === currentWordIndex ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {index + 1}- {word.word}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Word Details */}
          <div className="space-y-8">
            {/* Word Title */}
            <div className="flex items-center gap-4">
              <h1 className="text-5xl font-bold text-gray-900">{currentWord.word}</h1>
              <button onClick={playAudio} className="p-2 hover:bg-gray-100 rounded-full">
                <Volume2 className="w-6 h-6 text-gray-700" />
              </button>
              <span className="text-sm text-gray-500 capitalize">{currentWord.partOfSpeech}</span>
            </div>

            {/* Pronunciation */}
            <div className="bg-gray-100 rounded-lg p-4 flex items-center gap-3">
              <Image src="https://flagcdn.com/us.svg" alt="US Flag" width={24} height={16} className="rounded" />
              <span className="text-gray-700 font-mono">{currentWord.pronunciation}</span>
              <button className="ml-auto text-gray-500 hover:text-gray-700">
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Language Selector */}
            <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
              <Languages className="w-5 h-5" />
              Select Your Language
            </Button>

            {/* Definition */}
            <div>
              <p className="text-lg text-gray-700 leading-relaxed">{currentWord.definition}</p>
            </div>

            {/* Synonyms */}
            <div className="flex flex-wrap gap-2">
              {currentWord.synonyms.map((synonym: string, index: number) => (
                <div key={index} className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg">
                  <span className="text-green-600">≈</span>
                  <span>{synonym}</span>
                </div>
              ))}
            </div>

            {/* Examples */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" />
                </svg>
                <span className="font-semibold">Example</span>
              </div>
              <div className="space-y-3">
                {currentWord.examples.map((example: string, index: number) => (
                  <div key={index} className="flex items-start gap-3 bg-orange-50 p-4 rounded-lg">
                    <span className="text-orange-500 mt-1">•</span>
                    <p className="text-gray-700 flex-1">
                      <span className="font-semibold">{currentWord.word}</span>
                      {example.replace(new RegExp(currentWord.word, "i"), "")}
                    </p>
                    <button className="text-gray-400 hover:text-gray-600">
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Illustration */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square bg-gray-100 rounded-2xl overflow-hidden">
              <Image
                src={currentWord.image || "/placeholder.svg"}
                alt={currentWord.word}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        disabled={currentWordIndex === 0}
        className="fixed left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={goToNext}
        disabled={currentWordIndex === totalWords - 1}
        className="fixed right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  )
}
