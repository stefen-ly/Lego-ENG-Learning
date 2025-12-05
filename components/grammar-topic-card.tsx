"use client"

import { Bookmark } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

interface GrammarTopicCardProps {
  title: string
  articleCount: number
  description: string
  bgColor: string
  imageSrc?: string
  imageAlt?: string
}

export function GrammarTopicCard({
  title,
  articleCount,
  description,
  bgColor,
  imageSrc,
  imageAlt = "",
}: GrammarTopicCardProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)

  return (
    <div
      className={`relative ${bgColor} rounded-2xl p-6 transition-shadow duration-200 hover:shadow-md group cursor-pointer overflow-hidden`}
    >
      <button
        onClick={(e) => {
          e.stopPropagation()
          setIsBookmarked(!isBookmarked)
        }}
        className="absolute top-5 right-5 w-9 h-9 bg-white rounded-md border border-gray-300 flex items-center justify-center transition-colors hover:bg-gray-50 z-10"
        aria-label="Bookmark topic"
      >
        <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-gray-900" : ""}`} strokeWidth={2} />
      </button>

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-gray-900 mb-2 pr-10">{title}</h3>
        <p className="text-indigo-600 font-medium text-sm mb-3">{articleCount} Articles</p>
        <p className="text-gray-600 text-sm leading-relaxed mb-2">{description}</p>
      </div>

      {imageSrc && (
        <div className="relative w-full h-40 mt-4 flex items-end justify-center overflow-hidden">
          <div className="relative w-full h-full transition-all duration-500 ease-out group-hover:scale-105">
            <Image
              src={imageSrc || "/placeholder.svg"}
              alt={imageAlt}
              fill
              className="object-contain object-bottom drop-shadow-sm"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={false}
            />
          </div>
        </div>
      )}
    </div>
  )
}
