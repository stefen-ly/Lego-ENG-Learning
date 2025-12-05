"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import AuthForm from "@/components/auth-form"
import { saveUser, saveUserToDatabase, findUserByEmail, hashPassword } from "@/lib/auth"

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSignUp = async (email: string, password: string, name = "") => {
    setIsLoading(true)
    setError("")

    try {
      // Check if user already exists
      const existingUser = findUserByEmail(email)
      if (existingUser) {
        setError("An account with this email already exists. Please sign in instead.")
        setIsLoading(false)
        return
      }

      // Hash the password
      const passwordHash = await hashPassword(password)

      // Create new user
      const newUser = {
        id: `user-${Date.now()}`,
        name: name,
        email: email,
        passwordHash: passwordHash,
        image: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}`,
        createdAt: new Date().toISOString(),
      }

      // Save to database
      saveUserToDatabase(newUser)

      saveUser({
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        image: newUser.image,
      })

      console.log("[v0] User registered and auto-signed in:", email)

      // Force a hard reload to update navbar state
      window.location.href = "/"
    } catch (err) {
      setError("Failed to create account. Please try again.")
      console.error("[v0] Sign up error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16 min-h-screen">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <Link href="/" className="flex items-center justify-center gap-2 mb-4 sm:mb-6">
              <div className="relative w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg sm:text-xl">
                L
              </div>
              <div>
                <div className="font-bold text-gray-900 text-sm">LEGO</div>
                <div className="text-xs text-gray-600">English E-Learning</div>
              </div>
            </Link>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-sm sm:text-base text-gray-600">Join thousands of learners improving their English</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 sm:p-6 mb-4 sm:mb-6">
            <AuthForm type="signup" onSubmit={handleSignUp} isLoading={isLoading} />
          </div>

          {/* Features List */}
          <div className="bg-blue-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm font-semibold text-gray-900 mb-2 sm:mb-3">When you sign up, you get:</p>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Track your learning progress
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Save your favorite lessons
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                Unlock premium content
              </li>
            </ul>
          </div>

          {/* Terms */}
          <p className="text-xs text-gray-600 text-center mb-3 sm:mb-4 px-2">
            By signing up, you agree to our{" "}
            <Link href="/terms" className="text-blue-600 hover:underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-blue-600 hover:underline">
              Privacy Policy
            </Link>
          </p>

          {/* Sign In Link */}
          <div className="text-center">
            <p className="text-gray-600 text-xs sm:text-sm">
              Already have an account?{" "}
              <Link href="/signin" className="text-blue-600 hover:text-blue-700 font-semibold transition-colors">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
