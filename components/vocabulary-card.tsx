import { Card, CardContent, CardHeader, CardTitle } from "@/components/card"
import { Badge } from "@/components/badge"
import type { VocabularyItem } from "@/lib/api"
import { Volume2 } from "lucide-react"

interface VocabularyCardProps {
  item: VocabularyItem
}

export default function VocabularyCard({ item }: VocabularyCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <CardTitle className="text-2xl text-foreground mb-2">{item.word}</CardTitle>
            <p className="text-sm text-muted-foreground flex items-center gap-2">
              <Volume2 size={16} className="text-primary" />
              {item.pronunciation}
            </p>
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
        <div>
          <p className="text-sm font-semibold text-muted-foreground mb-1">Definition</p>
          <p className="text-foreground">{item.definition}</p>
        </div>
        <div className="bg-muted p-3 rounded-lg">
          <p className="text-sm font-semibold text-muted-foreground mb-1">Example</p>
          <p className="text-sm text-foreground italic">{item.example}</p>
        </div>
      </CardContent>
    </Card>
  )
}
