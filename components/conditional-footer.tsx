"use client"

import { usePathname } from "next/navigation"
import Footer from "./footer"

export default function ConditionalFooter() {
  const pathname = usePathname()

  // Don't show footer on signin page
  if (pathname === "/signin") {
    return null
  }

  return <Footer />
}
