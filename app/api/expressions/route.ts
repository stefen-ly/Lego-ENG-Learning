import { NextResponse } from "next/server"

// Fake API endpoint for expression categories
export async function GET() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const expressionCategories = [
    {
      id: 1,
      title: "Phrasal Verbs",
      description:
        "This category provides you with a list of English phrasal verbs based on their particle, such as 'off', 'down', etc.",
      bgColor: "bg-orange-50",
      illustration: "/puzzle-pieces-with-sign-and-up-words.jpg",
      link: "/expressions/phrasal-verbs",
    },
    {
      id: 2,
      title: "English Collocations",
      description: "Here you can find categorized lists of common English collocations and compound word structures.",
      bgColor: "bg-purple-50",
      illustration: "/as-much-as-text-with-plus-signs-and-arrow.jpg",
      link: "/expressions/collocations",
    },
    {
      id: 3,
      title: "English Proverbs",
      description:
        "Access our carefully compiled list of English proverbs, featuring translations and examples to aid your understanding.",
      bgColor: "bg-blue-50",
      illustration: "/placeholder.svg?height=200&width=400",
      link: "/expressions/proverbs",
    },
  ]

  return NextResponse.json(expressionCategories)
}
