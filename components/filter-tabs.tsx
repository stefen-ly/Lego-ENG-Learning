"use client"

import { useState } from "react"

interface FilterTabsProps {
  tabs: string[]
  onTabChange: (tab: string) => void
  activeTab?: string
}

export default function FilterTabs({ tabs, onTabChange, activeTab }: FilterTabsProps) {
  const [selected, setSelected] = useState(activeTab || tabs[0])

  const handleClick = (tab: string) => {
    setSelected(tab)
    onTabChange(tab)
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => handleClick(tab)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selected === tab
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-muted text-muted-foreground hover:bg-border"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
