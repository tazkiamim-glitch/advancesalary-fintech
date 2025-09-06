"use client"

import { ArrowLeft } from "lucide-react"
import { useState } from "react"
import type { Screen } from "@/app/page"

interface AppHeaderProps {
  currentScreen: Screen
  onNavigate: (screen: Screen) => void
}

export function AppHeader({ currentScreen, onNavigate }: AppHeaderProps) {
  const [showBalance, setShowBalance] = useState(false)

  const getHeaderInfo = (screen: Screen) => {
    switch (screen) {
      case "home":
        return {
          title: "তাজকিয়া মিম",
          subtitle: "🅱️ ব্যালেন্স দেখুন",
          showBack: false,
          showProfile: true
        }
      case "ewa-dashboard":
        return {
          title: "অ্যাডভান্স স্যালারি",
          subtitle: "",
          showBack: true,
          backScreen: "home" as Screen,
          showProfile: false
        }
      case "spending-insights":
        return {
          title: "Your Spending Insights",
          subtitle: "আপনার খরচের বিশ্লেষণ",
          showBack: true,
          backScreen: "ewa-dashboard" as Screen,
          showProfile: false
        }
      case "ai-chatbot":
        return {
          title: "এআই আর্থিক পরামর্শদাতা",
          subtitle: "",
          showBack: true,
          backScreen: "ewa-dashboard" as Screen,
          showProfile: false
        }
      case "withdrawal-amount":
        return {
          title: "অ্যাডভান্স পরিমাণ",
          subtitle: "কত টাকা অ্যাডভান্স নিতে চান?",
          showBack: true,
          backScreen: "ewa-dashboard" as Screen,
          showProfile: false
        }
      case "withdrawal-confirm":
        return {
          title: "নিশ্চিত করুন",
          subtitle: "অ্যাডভান্স নিশ্চিত করুন",
          showBack: true,
          backScreen: "withdrawal-amount" as Screen,
          showProfile: false
        }
      default:
        return {
          title: "তাজকিয়া মিম",
          subtitle: "🅱️ ব্যালেন্স দেখুন",
          showBack: false,
          showProfile: true
        }
    }
  }

  const headerInfo = getHeaderInfo(currentScreen)

  return (
    <header className="bg-[#E2136E] text-white px-4 py-4 border-b border-gray-200 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        {headerInfo.showBack && headerInfo.backScreen && (
          <button 
            onClick={() => onNavigate(headerInfo.backScreen!)} 
            className="flex-shrink-0"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        
        {headerInfo.showProfile && (
          <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">T</span>
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-semibold truncate">{headerInfo.title}</h1>
          {headerInfo.subtitle && currentScreen === "home" ? (
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="bg-white text-[#E2136E] px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 hover:bg-gray-100"
            >
              {showBalance ? "৳ ২,৫০০" : "🅱️ ব্যালেন্স দেখুন"}
            </button>
          ) : headerInfo.subtitle ? (
            <p className="text-sm opacity-90 truncate">{headerInfo.subtitle}</p>
          ) : null}
        </div>
      </div>
    </header>
  )
}
