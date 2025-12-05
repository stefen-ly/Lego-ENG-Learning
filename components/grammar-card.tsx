"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/card"
import { Badge } from "@/components/badge"
import type { GrammarTopic } from "@/lib/api"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

interface GrammarCardProps {
  item: GrammarTopic
}

export default function GrammarCard({ item }: GrammarCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card className="hover:shadow-lg transition-all h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-xl text-foreground">{item.topic}</CardTitle>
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
        <p className="text-foreground">{item.description}</p>

        <div className="bg-muted p-3 rounded-lg">
          <p className="text-sm font-semibold text-muted-foreground mb-2">Rule</p>
          <p className="text-sm text-foreground font-mono">{item.rule}</p>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-primary hover:text-primary/80 font-medium text-sm transition-colors w-full"
        >
          <ChevronDown size={16} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          {expanded ? "Hide Examples" : "Show Examples"}
        </button>

        {expanded && (
          <div className="space-y-3 pt-2 border-t border-border">
            {item.examples.map((example, idx) => (
              <div key={idx} className="text-sm">
                <p className="text-foreground italic">{example}</p>
              </div>
            ))}

            <div className="bg-accent/10 p-3 rounded-lg mt-4">
              <p className="text-sm font-semibold text-muted-foreground mb-1">Common Mistake</p>
              <p className="text-sm text-foreground">{item.commonMistakes}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
