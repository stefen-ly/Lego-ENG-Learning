import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ success: false, error: "Email and password are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, error: "Invalid email format" }, { status: 400 })
    }

    // Hash the provided password
    const encoder = new TextEncoder()
    const data = encoder.encode(password)
    const hashBuffer = await crypto.subtle.digest("SHA-256", data)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    const passwordHash = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")

    // In a real application, you would check against a database
    // For now, we'll check localStorage simulation via headers
    const usersHeader = request.headers.get("x-users-db")
    const users = usersHeader ? JSON.parse(usersHeader) : []

    const existingUser = users.find((u: any) => u.email === email)

    if (!existingUser) {
      return NextResponse.json(
        { success: false, error: "No account found with this email. Please sign up first." },
        { status: 401 },
      )
    }

    if (existingUser.passwordHash !== passwordHash) {
      return NextResponse.json({ success: false, error: "Incorrect password. Please try again." }, { status: 401 })
    }

    // Create user session object
    const user = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
      image: existingUser.image,
    }

    return NextResponse.json({ success: true, user })
  } catch (error) {
    console.error("Auth error:", error)
    return NextResponse.json({ success: false, error: "Authentication failed" }, { status: 500 })
  }
}
