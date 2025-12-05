import { NextResponse } from "next/server"

// Fake API endpoint for grammar topics
export async function GET() {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  const grammarTopics = [
    {
      id: 1,
      title: "Pronouns",
      articleCount: 17,
      description:
        "Pronouns are an essential part of how we talk about people and things. They help us to refer to people and objects without repeating their names.",
      bgColor: "bg-purple-50",
      imageSrc: "/person-walking-a-dog-with-artist-painting-watercol.jpg",
      imageAlt: "Person walking a dog with artist painting illustration",
    },
    {
      id: 2,
      title: "Tenses",
      articleCount: 19,
      description:
        "Tenses in English indicate when an action occurs—past, present, or future. They help clarify the timing of events, making communication clear and precise.",
      bgColor: "bg-gray-50",
      imageSrc: "/clock-and-calendar-illustration.jpg",
      imageAlt: "Clock and calendar illustration",
    },
    {
      id: 3,
      title: "Nouns",
      articleCount: 16,
      description:
        "Nouns are words that name people, places, things, or ideas. They form the foundation of sentences and are essential for communication.",
      bgColor: "bg-purple-50",
      imageSrc: "/apple-book-and-person-illustration-with-blocks.jpg",
      imageAlt: "Apple, book, and person illustration with blocks",
    },
    {
      id: 4,
      title: "Verbs and Voices",
      articleCount: 22,
      description:
        "Verbs are action words that describe what a subject does, is, or feels. Voice indicates the relationship between the action of a verb and its participants.",
      bgColor: "bg-gray-50",
      imageSrc: "/person-running-and-jumping-action-illustration.jpg",
      imageAlt: "Person running and jumping illustration",
    },
    {
      id: 5,
      title: "Moods",
      articleCount: 12,
      description:
        "Grammatical mood is a special feature of the verbs that is used to indicate a modality. Modality represents the attitude of the speaker.",
      bgColor: "bg-purple-50",
      imageSrc: "/three-faces-showing-different-moods-and-emotions.jpg",
      imageAlt: "Faces showing different moods illustration",
    },
    {
      id: 6,
      title: "Modals and Semi-modals",
      articleCount: 25,
      description:
        "Modals and semi-modals are special verbs that express ability, necessity, possibility, and more. They help convey mood and nuance in English sentences.",
      bgColor: "bg-gray-50",
      imageSrc: "/traffic-light-and-city-street-intersection.jpg",
      imageAlt: "Traffic light and city illustration",
    },
    {
      id: 7,
      title: "Adjectives",
      articleCount: 14,
      description:
        "Adjectives are descriptive words that modify nouns and pronouns. They add detail, color, and specificity to your writing and speech.",
      bgColor: "bg-purple-50",
      imageSrc: "/colorful-shapes-and-descriptive-elements.jpg",
      imageAlt: "Colorful shapes and descriptive elements",
    },
    {
      id: 8,
      title: "Adverbs",
      articleCount: 18,
      description:
        "Adverbs modify verbs, adjectives, or other adverbs, describing how, when, where, or to what extent something happens.",
      bgColor: "bg-gray-50",
      imageSrc: "/quickly-slowly-movement-speed-illustration.jpg",
      imageAlt: "Movement and speed illustration",
    },
    {
      id: 9,
      title: "Prepositions",
      articleCount: 21,
      description:
        "Prepositions show relationships between nouns, pronouns, and other words in a sentence, often indicating location, time, or direction.",
      bgColor: "bg-purple-50",
      imageSrc: "/objects-in-spatial-relationships-on-under-beside.jpg",
      imageAlt: "Objects showing spatial relationships",
    },
    {
      id: 10,
      title: "Conjunctions",
      articleCount: 15,
      description:
        "Conjunctions connect words, phrases, or clauses together, helping to create complex and compound sentences for better flow.",
      bgColor: "bg-gray-50",
      imageSrc: "/chain-links-connecting-puzzle-pieces-together.jpg",
      imageAlt: "Connected elements illustration",
    },
    {
      id: 11,
      title: "Articles",
      articleCount: 10,
      description:
        "Articles (a, an, the) are special adjectives used before nouns to specify whether we're talking about something specific or general.",
      bgColor: "bg-purple-50",
      imageSrc: "/the-a-an-letters-with-magnifying-glass.jpg",
      imageAlt: "Articles a an the illustration",
    },
    {
      id: 12,
      title: "Determiners",
      articleCount: 13,
      description:
        "Determiners are words placed before nouns to clarify what the noun refers to, including articles, demonstratives, and quantifiers.",
      bgColor: "bg-gray-50",
      imageSrc: "/pointing-fingers-and-selection-indicators.jpg",
      imageAlt: "Pointing and selecting illustration",
    },
    {
      id: 13,
      title: "Sentence Structure",
      articleCount: 20,
      description:
        "Sentence structure refers to how words, phrases, and clauses are arranged to create meaningful sentences with proper grammar.",
      bgColor: "bg-purple-50",
      imageSrc: "/building-blocks-stacking-to-form-structure.jpg",
      imageAlt: "Building sentence structure illustration",
    },
  ]

  return NextResponse.json(grammarTopics)
}
