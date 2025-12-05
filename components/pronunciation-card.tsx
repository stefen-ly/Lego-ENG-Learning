import { Card, CardContent, CardHeader, CardTitle } from "@/components/card"
import type { PronunciationItem } from "@/lib/api"
import { Volume2, AlertCircle, Lightbulb } from "lucide-react"

interface PronunciationCardProps {
  item: PronunciationItem
}

export default function PronunciationCard({ item }: PronunciationCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow h-full">
      <CardHeader>
        <CardTitle className="text-2xl text-foreground">{item.word}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Correct Pronunciation */}
        <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Volume2 size={18} className="text-primary" />
            <p className="text-sm font-semibold text-foreground">Correct Pronunciation</p>
          </div>
          <p className="text-lg font-mono text-primary font-semibold">{item.correctPronunciation}</p>
        </div>

        {/* Common Mistake */}
        <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle size={18} className="text-destructive" />
            <p className="text-sm font-semibold text-foreground">Common Mistake</p>
          </div>
          <p className="text-sm text-foreground italic">{item.commonMistake}</p>
        </div>

        {/* Tip */}
        <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb size={18} className="text-accent" />
            <p className="text-sm font-semibold text-foreground">Pro Tip</p>
          </div>
          <p className="text-sm text-foreground">{item.tips}</p>
        </div>

        {/* Example */}
        <div className="bg-muted p-4 rounded-lg">
          <p className="text-sm font-semibold text-muted-foreground mb-2">Example Sentence</p>
          <p className="text-sm text-foreground italic">{item.example}</p>
        </div>
      </CardContent>
    </Card>
  )
}
