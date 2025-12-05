export interface VocabularyItem {
  id: number
  word: string
  pronunciation: string
  definition: string
  example: string
  difficulty: string
  category: string
}

export interface Expression {
  id: number
  expression: string
  pronunciation: string
  meaning: string
  example: string
  difficulty: string
}

export interface GrammarTopic {
  id: number
  topic: string
  description: string
  rule: string
  examples: string[]
  difficulty: string
  commonMistakes: string
}

export interface ReadingPassage {
  id: number
  title: string
  content: string
  difficulty: string
  vocabulary: string[]
  questions: string[]
}

export interface PronunciationItem {
  id: number
  word: string
  correctPronunciation: string
  commonMistake: string
  tips: string
  example: string
}

export interface LearningData {
  vocabulary: VocabularyItem[]
  expressions: Expression[]
  grammar: GrammarTopic[]
  reading: ReadingPassage[]
  pronunciation: PronunciationItem[]
}

// Fetch data from local JSON file
export async function fetchLearningData(): Promise<LearningData> {
  const response = await fetch("/data.json")
  if (!response.ok) {
    throw new Error("Failed to fetch learning data")
  }
  return response.json()
}

// Fetch specific category data
export async function fetchCategory<T extends keyof LearningData>(category: T): Promise<LearningData[T]> {
  const data = await fetchLearningData()
  return data[category]
}

// Search functionality
export async function searchContent(query: string): Promise<{
  vocabulary: VocabularyItem[]
  expressions: Expression[]
  grammar: GrammarTopic[]
  reading: ReadingPassage[]
  pronunciation: PronunciationItem[]
}> {
  const data = await fetchLearningData()
  const lowerQuery = query.toLowerCase()

  return {
    vocabulary: data.vocabulary.filter(
      (item) =>
        item.word.toLowerCase().includes(lowerQuery) ||
        item.definition.toLowerCase().includes(lowerQuery) ||
        item.example.toLowerCase().includes(lowerQuery),
    ),
    expressions: data.expressions.filter(
      (item) =>
        item.expression.toLowerCase().includes(lowerQuery) ||
        item.meaning.toLowerCase().includes(lowerQuery) ||
        item.example.toLowerCase().includes(lowerQuery),
    ),
    grammar: data.grammar.filter(
      (item) =>
        item.topic.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery) ||
        item.examples.some((ex) => ex.toLowerCase().includes(lowerQuery)),
    ),
    reading: data.reading.filter(
      (item) => item.title.toLowerCase().includes(lowerQuery) || item.content.toLowerCase().includes(lowerQuery),
    ),
    pronunciation: data.pronunciation.filter(
      (item) => item.word.toLowerCase().includes(lowerQuery) || item.tips.toLowerCase().includes(lowerQuery),
    ),
  }
}
