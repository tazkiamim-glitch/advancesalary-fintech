"use client"

import type { Screen } from "@/app/page"

interface StickyBottomNavProps {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}

export function StickyBottomNav({ currentScreen, onNavigate }: StickyBottomNavProps) {
  const navItems = [
    { id: "home" as Screen, icon: "🏠", label: "হোম" },
    { id: "ewa-dashboard" as Screen, icon: "💰", label: "EWA" },
    { id: "spending-insights" as Screen, icon: "📊", label: "বিশ্লেষণ" },
    { id: "ai-chatbot" as Screen, icon: "🤖", label: "চ্যাট" },
  ]

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-200 z-50">
      <div className="grid grid-cols-4 py-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`flex flex-col items-center py-2 transition-colors ${
              currentScreen === item.id
                ? "text-[#E2136E]"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            <div className="text-xl mb-1">{item.icon}</div>
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
