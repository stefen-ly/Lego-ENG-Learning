"use client"

// Simple auth helper for client-side session management
export interface User {
  id: string
  name: string
  email: string
  image?: string
}

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
}

export function saveUser(user: User) {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user))
  }
}

export function getUser(): User | null {
  if (typeof window !== "undefined") {
    const userStr = localStorage.getItem("user")
    return userStr ? JSON.parse(userStr) : null
  }
  return null
}

export function clearUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
    // Don't remove users_db - this stores all registered users
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null
}

export interface StoredUser {
  id: string
  name: string
  email: string
  passwordHash: string
  image?: string
  createdAt: string
}

export function saveUserToDatabase(user: StoredUser) {
  if (typeof window !== "undefined") {
    const usersStr = localStorage.getItem("users_db")
    const users: StoredUser[] = usersStr ? JSON.parse(usersStr) : []
    users.push(user)
    localStorage.setItem("users_db", JSON.stringify(users))
  }
}

export function findUserByEmail(email: string): StoredUser | null {
  if (typeof window !== "undefined") {
    const usersStr = localStorage.getItem("users_db")
    const users: StoredUser[] = usersStr ? JSON.parse(usersStr) : []
    return users.find((u) => u.email === email) || null
  }
  return null
}
