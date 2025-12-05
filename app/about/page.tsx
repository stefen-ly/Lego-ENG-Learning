import Image from "next/image"
import Link from "next/link"
import { Book, Users, Target, Award, Globe, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-blue-50 to-white py-20 px-4 overflow-hidden">
        {/* Decorative plus signs */}
        <div className="absolute top-8 left-8 text-blue-400 text-2xl">+</div>
        <div className="absolute top-20 left-12 text-blue-300 text-xl">+</div>
        <div className="absolute top-32 left-8 text-blue-200 text-lg">+</div>
        <div className="absolute top-8 right-8 text-blue-400 text-2xl">+</div>
        <div className="absolute top-20 right-12 text-blue-300 text-xl">+</div>
        <div className="absolute top-32 right-8 text-blue-200 text-lg">+</div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Building Blocks for <span className="text-blue-600">Language Learning</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-8 text-pretty">
            LEGO English E-Learning is dedicated to making English language learning accessible, engaging, and effective
            for learners worldwide. Just like building blocks, we help you construct your language skills piece by
            piece.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/vocabulary"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Start Learning
            </Link>
            <Link
              href="#mission"
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Our Mission
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                We believe that language learning should be structured, intuitive, and fun. Like LEGO blocks that fit
                together perfectly, our platform provides the building blocks for mastering English at your own pace.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Every lesson, word, and grammar rule is carefully designed to connect with what you already know,
                helping you build a strong foundation and expand your English skills step by step.
              </p>
              <p className="text-gray-600 leading-relaxed">
                From beginners taking their first steps with A1 vocabulary to advanced learners perfecting C2-level
                expressions, we support learners at every stage of their journey.
              </p>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/students-learning-english-online-with-colorful-blo.jpg"
                alt="Students learning English"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">What We Stand For</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Book className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Structured Learning</h3>
              <p className="text-gray-600 leading-relaxed">
                Our curriculum follows the CEFR framework, ensuring you progress through clearly defined levels with
                measurable outcomes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Personalized Experience</h3>
              <p className="text-gray-600 leading-relaxed">
                Choose your level, select topics that interest you, and learn at your own pace with content tailored to
                your needs.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Engaging Content</h3>
              <p className="text-gray-600 leading-relaxed">
                Beautiful illustrations, interactive examples, and real-world applications make learning English
                enjoyable and memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
            Comprehensive English Learning
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <Book className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Vocabulary</h3>
              <p className="text-gray-700 text-sm">
                Level-based and topic-based word lists with pronunciation, examples, and practice exercises.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Grammar</h3>
              <p className="text-gray-700 text-sm">
                Clear explanations of English grammar rules from basic to advanced levels.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expressions</h3>
              <p className="text-gray-700 text-sm">
                Idioms, phrasal verbs, collocations, and proverbs to sound more natural in English.
              </p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pronunciation</h3>
              <p className="text-gray-700 text-sm">
                Master English sounds with guides on vowels, consonants, and the phonetic alphabet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Learning By The Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Vocabulary Words</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Grammar Lessons</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">6</div>
              <div className="text-blue-100">CEFR Levels</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Access Anytime</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Start Building?</h2>
          <p className="text-lg text-gray-600 mb-8 text-pretty">
            Join thousands of learners who are building their English skills with LEGO English E-Learning. Start your
            journey today.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/signin"
              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Sign In
            </Link>
            <Link
              href="/vocabulary"
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              Explore Content
            </Link>
          </div>
        </div>
      </section>

      {/* Organized by ISTAD Section */}
      <section className="py-12 px-4 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm text-muted-foreground mb-6">Organized by</p>
          <div className="flex justify-center">
            <Image
              src="/istad-logo.png"
              alt="Institute of Science and Technology Advanced Development"
              width={160}
              height={160}
              className="w-32 h-32 md:w-40 md:h-40 hover:scale-105 transition-transform"
            />
          </div>
          <h3 className="mt-6 text-lg font-semibold text-gray-900">
            Institute of Science and Technology Advanced Development
          </h3>
          <p className="mt-2 text-sm text-gray-600 max-w-2xl mx-auto">
            ISTAD is committed to advancing education through innovative technology and science-based learning
            solutions.
          </p>
        </div>
      </section>
    </div>
  )
}
