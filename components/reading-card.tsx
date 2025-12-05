"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/card"
import { Badge } from "@/components/badge"
import type { ReadingPassage } from "@/lib/api"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface ReadingCardProps {
  item: ReadingPassage
}

export default function ReadingCard({ item }: ReadingCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card className="hover:shadow-lg transition-all h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-xl text-foreground">{item.title}</CardTitle>
          </div>
          <Badge
            variant={
              item.difficulty === "Advanced"
                ? "destructive"
                : item.difficulty === "Intermediate"
                  ? "secondary"
                  : "default"
            }
          >
            {item.difficulty}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Preview of content */}
        <p className="text-foreground leading-relaxed line-clamp-3">{item.content}</p>

        {/* Vocabulary tags */}
        <div className="flex flex-wrap gap-2">
          {item.vocabulary.slice(0, 3).map((word) => (
            <Badge key={word} variant="secondary" className="text-xs">
              {word}
            </Badge>
          ))}
          {item.vocabulary.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{item.vocabulary.length - 3} more
            </Badge>
          )}
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-colors w-full"
        >
          <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          {expanded ? "Hide Full Text & Questions" : "Read Full Text & Questions"}
        </button>

        {expanded && (
          <div className="space-y-4 pt-4 border-t border-border">
            <div>
              <p className="text-foreground leading-relaxed text-justify">{item.content}</p>
            </div>

            <div className="bg-muted p-4 rounded-lg">
              <p className="font-semibold text-muted-foreground mb-3">Comprehension Questions</p>
              <ul className="space-y-2">
                {item.questions.map((question, idx) => (
                  <li key={idx} className="text-sm text-foreground">
                    <span className="font-semibold">{idx + 1}. </span>
                    {question}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
