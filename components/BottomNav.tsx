"use client"

import type { Screen } from "@/app/page"

interface BottomNavProps {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: "home" as Screen, icon: "🏠", label: "হোম" },
    { id: "ewa-dashboard" as Screen, icon: "💰", label: "EWA" },
    { id: "spending-insights" as Screen, icon: "📊", label: "বিশ্লেষণ" },
    { id: "ai-chatbot" as Screen, icon: "🤖", label: "চ্যাট" },
  ]

  return (
    <footer className="w-full bg-white border-t border-gray-200 sticky bottom-0 z-50">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-col items-center justify-center w-full transition-colors ${
                isActive ? "text-[#E2136E]" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </footer>
  )
}
