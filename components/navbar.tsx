"use client"

import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import {
  X,
  Search,
  BookOpen,
  Brain,
  MessageSquare,
  Volume2,
  BookMarked,
  Menu,
  Trophy,
  Moon,
  ChevronRight,
  ChevronDown,
  Smartphone,
  Crown,
  Book,
  User,
  LogOut,
  Package,
  FileText,
  Bookmark,
  CreditCard,
  BarChart3,
} from "lucide-react"
import { getUser, clearUser, type User as AuthUser } from "@/lib/auth"

export default function Navbar() {
  const [isSearchActive, setIsSearchActive] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const pathname = usePathname()
  const [language, setLanguage] = useState<"en" | "km">("en")
  const [isLearnExpanded, setIsLearnExpanded] = useState(false)
  const [isNightMode, setIsNightMode] = useState(false)
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  useEffect(() => {
    setUser(getUser())

    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      setUser(getUser())
    }

    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  const navItems = [
    { label: "Vocabulary", href: "/vocabulary", icon: BookOpen, description: "Learn English Vocabulary" },
    { label: "Grammar", href: "/grammar", icon: Brain, description: "Master English Grammar" },
    { label: "Expressions", href: "/expressions", icon: MessageSquare, description: "Common English Expressions" },
    { label: "Pronunciation", href: "/pronunciation", icon: Volume2, description: "Perfect Your Pronunciation" },
    { label: "Reading", href: "/reading", icon: BookMarked, description: "Improve Reading Skills" },
  ]

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery("")
      setIsSearchActive(false)
    }
  }

  const closeSearch = () => {
    setIsSearchActive(false)
    setSearchQuery("")
  }

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "km" : "en")
  }

  const isActive = (href: string) => pathname === href

  const handleSignOut = () => {
    clearUser()
    setUser(null)
    setIsUserMenuOpen(false)
    window.location.href = "/"
  }

  return (
    <div className="w-full sticky top-0 z-50">
      {/* Secondary Top Navbar */}
      <div className="hidden lg:block bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-12">
            {/* Left Side Links */}
            <div className="flex items-center gap-6">
              <Link
                href="/premium"
                className="text-sm text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
              >
                Premium
              </Link>
              <Link
                href="/mobile-app"
                className="text-sm text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
              >
                Mobile App
              </Link>
              <Link
                href="/dictionary"
                className="text-sm text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
              >
                Dictionary
              </Link>
            </div>

            {/* Right Side - Night Mode Toggle */}
            <button
              onClick={() => setIsNightMode(!isNightMode)}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all duration-200"
              aria-label="Toggle night mode"
            >
              <Moon size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="w-full border-b border-gray-200 bg-white shadow-sm">
        <style>{`
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-10px) scale(0.95);
            }
            to {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes slideInLeft {
            from {
              opacity: 0;
              transform: translateX(-100%);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes dropdownSlide {
            from {
              opacity: 0;
              transform: translateY(-8px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          /* Added staggered animation for menu items */
          @keyframes slideInStagger {
            from {
              opacity: 0;
              transform: translateX(-20px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          /* Added pulse animation for active states */
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }

          /* Added ripple effect */
          @keyframes ripple {
            0% {
              transform: scale(0);
              opacity: 0.6;
            }
            100% {
              transform: scale(4);
              opacity: 0;
            }
          }

          .tooltip {
            animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .mobile-menu {
            animation: slideInLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .search-expand {
            animation: fadeIn 0.2s ease-out;
          }

          .dropdown-menu {
            animation: dropdownSlide 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          }

          /* Enhanced menu item animations */
          .menu-item {
            animation: slideInStagger 0.4s cubic-bezier(0.16, 1, 0.3, 1) backwards;
          }

          .menu-item:nth-child(1) { animation-delay: 0.05s; }
          .menu-item:nth-child(2) { animation-delay: 0.1s; }
          .menu-item:nth-child(3) { animation-delay: 0.15s; }
          .menu-item:nth-child(4) { animation-delay: 0.2s; }
          .menu-item:nth-child(5) { animation-delay: 0.25s; }
          .menu-item:nth-child(6) { animation-delay: 0.3s; }
          .menu-item:nth-child(7) { animation-delay: 0.35s; }
          .menu-item:nth-child(8) { animation-delay: 0.4s; }

          .nav-link::before {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            right: 0;
            height: 2px;
            background: linear-gradient(90deg, #3b82f6, #2563eb);
            transform: scaleX(0);
            transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .nav-link:hover::before,
          .nav-link.active::before {
            transform: scaleX(1);
          }

          /* Added glassmorphism effect */
          .glass-effect {
            backdrop-filter: blur(12px);
            background: rgba(255, 255, 255, 0.95);
          }

          /* Added shine effect on hover */
          .shine-effect {
            position: relative;
            overflow: hidden;
          }

          .shine-effect::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(
              45deg,
              transparent 30%,
              rgba(255, 255, 255, 0.3) 50%,
              transparent 70%
            );
            transform: translateX(-100%) translateY(-100%);
            transition: transform 0.6s ease;
          }

          .shine-effect:hover::after {
            transform: translateX(100%) translateY(100%);
          }
        `}</style>

        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16 gap-4">
            {/* Logo - hide on mobile when search is active */}
            {!(isSearchActive && typeof window !== "undefined" && window.innerWidth < 1024) && (
              <Link href="/" className="flex-shrink-0 group">
                <div className="flex items-center">
                  <img
                    src="/lego-logo.png"
                    alt="LEGO English E-Learning"
                    className="h-10 sm:h-12 w-auto object-contain transform group-hover:scale-105 transition-all duration-300"
                  />
                </div>
              </Link>
            )}

            {/* Desktop Navigation Links */}
            {!isSearchActive && (
              <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.href)
                  return (
                    <div key={item.href} className="relative group">
                      <Link
                        href={item.href}
                        className={`nav-link flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                          active ? "text-blue-600" : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                        }`}
                      >
                        <Icon
                          size={18}
                          className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 transform group-hover:scale-110"
                        />
                        <span>{item.label}</span>
                      </Link>

                      <div className="tooltip absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none z-50">
                        <div className="bg-gray-900 text-white text-xs font-medium px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
                          {item.description}
                          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Tablet Navigation Icons */}
            {!isSearchActive && (
              <div className="hidden md:flex lg:hidden items-center gap-4 flex-1 justify-center">
                {navItems.map((item) => {
                  const Icon = item.icon
                  const active = isActive(item.href)
                  return (
                    <div key={item.href} className="relative group">
                      <Link
                        href={item.href}
                        className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-300 ${
                          active
                            ? "bg-blue-600 text-white shadow-md"
                            : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                        }`}
                        aria-label={item.label}
                      >
                        <Icon size={20} className="transform group-hover:scale-110 transition-transform duration-300" />
                      </Link>

                      <div className="tooltip absolute top-full left-1/2 transform -translate-x-1/2 mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 pointer-events-none z-50">
                        <div className="bg-gray-900 text-white text-xs font-medium px-3 py-2 rounded-lg whitespace-nowrap shadow-xl">
                          {item.label}
                          <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Search Bar */}
            {isSearchActive && (
              <form onSubmit={handleSearch} className="search-expand flex-1 flex items-center gap-3">
                <div className="relative flex-1">
                  <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search"
                    autoFocus
                    className="w-full pl-12 pr-4 py-3 lg:py-2.5 bg-gray-100 lg:bg-gray-50 text-gray-900 rounded-full lg:rounded-lg border-0 lg:border lg:border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent focus:bg-white transition-all duration-300 text-base lg:text-sm"
                  />
                </div>
              </form>
            )}

            {/* Right Actions */}
            <div className="flex items-center gap-3 flex-shrink-0">
              {/* Search Toggle */}
              {!isSearchActive ? (
                <button
                  onClick={() => setIsSearchActive(true)}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                  aria-label="Search"
                >
                  <Search size={20} />
                </button>
              ) : (
                <button
                  onClick={closeSearch}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all duration-300 transform hover:scale-110"
                  aria-label="Close search"
                >
                  <X size={20} />
                </button>
              )}

              {/* Language Selector - hidden on mobile */}
              <button
                onClick={toggleLanguage}
                className="hidden sm:flex items-center justify-center w-10 h-10 text-2xl hover:bg-gray-100 rounded-full transition-all duration-300"
                aria-label="Switch Language"
              >
                {language === "en" ? "🇬🇧" : "🇰🇭"}
              </button>

              {user ? (
                <div className="hidden lg:block relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 px-2 py-2 hover:bg-gray-50 rounded-lg transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center font-semibold text-gray-700 text-lg">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)}
                    </div>
                    <ChevronDown size={16} className="text-gray-400" />
                  </button>

                  {isUserMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setIsUserMenuOpen(false)} />
                      <div className="dropdown-menu absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden z-50">
                        {/* User profile header */}
                        <div className="px-5 py-4 border-b border-gray-100 bg-gray-50">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-14 rounded-full bg-gray-300 flex items-center justify-center font-bold text-gray-700 text-xl">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()
                                .slice(0, 2)}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-bold text-gray-900 uppercase tracking-wide">{user.name}</p>
                              <p className="text-xs text-gray-600 truncate">{user.email}</p>
                            </div>
                          </div>
                        </div>

                        {/* Menu items */}
                        <div className="py-2">
                          <Link
                            href="/daily-words"
                            className="menu-item flex items-center justify-between gap-3 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <div className="flex items-center gap-3">
                              <Package size={20} className="text-gray-600" />
                              <span className="font-medium">Daily Words</span>
                            </div>
                            <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
                              0
                            </span>
                          </Link>

                          <Link
                            href="/my-wordlists"
                            className="menu-item flex items-center justify-between gap-3 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <FileText size={20} className="text-gray-600" />
                            <span className="font-medium">My Wordlists</span>
                          </Link>

                          <Link
                            href="/bookmarks"
                            className="menu-item flex items-center justify-between gap-3 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <Bookmark size={20} className="text-gray-600" />
                            <span className="font-medium">Bookmarks</span>
                          </Link>

                          <Link
                            href="/billing"
                            className="menu-item flex items-center justify-between gap-3 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <CreditCard size={20} className="text-gray-600" />
                            <span className="font-medium">Billing</span>
                          </Link>

                          <Link
                            href="/stats"
                            className="menu-item flex items-center justify-between gap-3 px-5 py-3 text-gray-700 hover:bg-gray-50 transition-colors"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <BarChart3 size={20} className="text-gray-600" />
                            <span className="font-medium">Stats</span>
                          </Link>
                        </div>

                        {/* Sign out */}
                        <div className="border-t border-gray-100 pt-2 pb-2">
                          <button
                            onClick={handleSignOut}
                            className="menu-item w-full flex items-center gap-3 px-5 py-3 text-red-600 hover:bg-red-50 transition-colors font-medium"
                          >
                            <LogOut size={20} />
                            <span>Sign out</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  href="/signin"
                  className="hidden lg:flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all duration-300 text-sm font-medium transform hover:scale-105 hover:shadow-lg active:scale-95 shadow-md"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                  <span>Sign in</span>
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-300"
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <>
            {/* Simplified backdrop */}
            <div
              className="md:hidden fixed inset-0 bg-black/30 z-40 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
              style={{ animation: "fadeIn 0.3s ease-out" }}
            />

            {/* Simplified mobile sidebar */}
            <div className="mobile-menu md:hidden fixed top-0 left-0 right-0 bottom-0 bg-white z-50 overflow-y-auto flex flex-col">
              {/* Clean header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <Image
                    src="/lego-logo.png"
                    alt="LEGO English E-Learning"
                    width={120}
                    height={40}
                    className="h-10 w-auto"
                  />
                  <div className="text-xs text-gray-500">{language === "en" ? "English" : "ខ្មែរ"}</div>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Simplified menu content */}
              <div className="flex-1 p-4 space-y-1">
                {/* Language Selector */}
                <button
                  onClick={toggleLanguage}
                  className="menu-item flex items-center justify-between w-full px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg">
                      {language === "en" ? "🇬🇧" : "🇰🇭"}
                    </div>
                    <div className="text-left">
                      <span className="block font-medium text-gray-900">{language === "en" ? "EN" : "ខ្មែរ"}</span>
                      <span className="block text-xs text-gray-500">{language === "en" ? "English" : "Khmer"}</span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </button>

                {/* Leaderboard */}
                <button className="menu-item w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <Trophy size={20} className="text-gray-700" />
                    </div>
                    <span className="font-medium text-gray-900">Leaderboard</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <span className="text-sm">🇬🇧</span>
                  </div>
                </button>

                {/* Night Mode */}
                <div className="menu-item flex items-center justify-between p-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                      <Moon size={20} className="text-gray-700" />
                    </div>
                    <span className="font-medium text-gray-900">Night Mode</span>
                  </div>
                  <button
                    onClick={() => setIsNightMode(!isNightMode)}
                    className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
                      isNightMode ? "bg-blue-600" : "bg-gray-300"
                    }`}
                    aria-label="Toggle night mode"
                  >
                    <div
                      className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-200 ${
                        isNightMode ? "transform translate-x-7" : ""
                      }`}
                    />
                  </button>
                </div>

                <div className="h-px bg-gray-200 my-3" />

                {/* Learn Section with Dropdown */}
                <div className="menu-item">
                  <button
                    onClick={() => setIsLearnExpanded(!isLearnExpanded)}
                    className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 group"
                  >
                    <div className="flex items-center gap-3">
                      <Book size={20} className="text-gray-700" />
                      <span className="font-semibold text-gray-900">Learn</span>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-gray-400 group-hover:text-gray-600 transition-all duration-200 ${
                        isLearnExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Simplified learn items */}
                  {isLearnExpanded && (
                    <div className="mt-1 space-y-1 pl-2">
                      {navItems.map((item, index) => {
                        const Icon = item.icon
                        const active = isActive(item.href)
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`flex items-center gap-3 p-3 rounded-lg transition-colors duration-200 ${
                              active ? "bg-blue-600 text-white" : "text-gray-700 hover:bg-gray-50"
                            }`}
                            style={{
                              animation: `slideInStagger 0.3s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.05}s backwards`,
                            }}
                          >
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                                active ? "bg-white/20" : "bg-gray-100"
                              }`}
                            >
                              <Icon size={18} className={active ? "text-white" : "text-gray-700"} />
                            </div>
                            <span className={`font-medium ${active ? "text-white" : "text-gray-900"}`}>
                              {item.label}
                            </span>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>

                <button className="menu-item w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-gray-900">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Smartphone size={20} className="text-gray-700" />
                  </div>
                  <span className="font-medium">Mobile App</span>
                </button>

                <button className="menu-item w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-gray-900">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Crown size={20} className="text-gray-700" />
                  </div>
                  <span className="font-medium">Premium</span>
                </button>

                <button className="menu-item w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 text-gray-900">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <Book size={20} className="text-gray-700" />
                  </div>
                  <span className="font-medium">Dictionary</span>
                </button>

                {user && (
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    {/* User profile header */}
                    <div className="px-3 py-3 bg-gray-50 rounded-lg mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center font-semibold text-gray-700 text-lg">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()
                            .slice(0, 2)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-900 uppercase tracking-wide">{user.name}</p>
                          <p className="text-xs text-gray-600 truncate">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* User menu items */}
                    <div className="space-y-1">
                      <Link
                        href="/daily-words"
                        className="flex items-center justify-between gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <div className="flex items-center gap-3">
                          <Package size={20} className="text-gray-600" />
                          <span className="text-sm font-medium">Daily Words</span>
                        </div>
                        <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">0</span>
                      </Link>

                      <Link
                        href="/my-wordlists"
                        className="flex items-center justify-between gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <FileText size={20} className="text-gray-600" />
                        <span className="text-sm font-medium">My Wordlists</span>
                      </Link>

                      <Link
                        href="/bookmarks"
                        className="flex items-center justify-between gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Bookmark size={20} className="text-gray-600" />
                        <span className="text-sm font-medium">Bookmarks</span>
                      </Link>

                      <Link
                        href="/billing"
                        className="flex items-center justify-between gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <CreditCard size={20} className="text-gray-600" />
                        <span className="text-sm font-medium">Billing</span>
                      </Link>

                      <Link
                        href="/stats"
                        className="flex items-center justify-between gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <BarChart3 size={20} className="text-gray-600" />
                        <span className="text-sm font-medium">Stats</span>
                      </Link>

                      <button
                        onClick={handleSignOut}
                        className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                      >
                        <LogOut size={20} />
                        <span className="text-sm">Sign out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Clean login button */}
              {!user && (
                <div className="p-4 border-t border-gray-200">
                  <Link
                    href="/signin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
                  >
                    <User size={20} />
                    <span>Login</span>
                  </Link>
                </div>
              )}
            </div>
          </>
        )}
      </nav>
    </div>
  )
}
