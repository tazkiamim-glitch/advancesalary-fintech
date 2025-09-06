"use client"

import { useState } from "react"
import { HomeScreen } from "@/components/home-screen"
import { EWADashboard } from "@/components/ewa-dashboard"
import { WithdrawalAmountScreen } from "@/components/withdrawal-amount-screen"
import { WithdrawalConfirmScreen } from "@/components/withdrawal-confirm-screen"
import { AIChatbotScreen } from "@/components/ai-chatbot-screen"
import { SpendingInsightsScreen } from "@/components/spending-insights-screen"
import { MobileFrame } from "@/components/mobile-frame"
import { AppHeader } from "@/components/AppHeader"
import { BottomNav } from "@/components/BottomNav"

export type Screen =
  | "home"
  | "ewa-dashboard"
  | "withdrawal-amount"
  | "withdrawal-confirm"
  | "ai-chatbot"
  | "spending-insights"

export default function MobileApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home")
  const [withdrawalAmount, setWithdrawalAmount] = useState("")

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen)
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "home":
        return <HomeScreen onNavigate={navigateToScreen} />
      case "ewa-dashboard":
        return <EWADashboard onNavigate={navigateToScreen} />
      case "withdrawal-amount":
        return (
          <WithdrawalAmountScreen
            onNavigate={navigateToScreen}
            amount={withdrawalAmount}
            setAmount={setWithdrawalAmount}
          />
        )
      case "withdrawal-confirm":
        return <WithdrawalConfirmScreen onNavigate={navigateToScreen} amount={withdrawalAmount} />
      case "ai-chatbot":
        return <AIChatbotScreen onNavigate={navigateToScreen} />
      case "spending-insights":
        return <SpendingInsightsScreen onNavigate={navigateToScreen} />
      default:
        return <HomeScreen onNavigate={navigateToScreen} />
    }
  }

  return (
    <MobileFrame>
      <div className="flex flex-col h-full">
        {/* Fixed Header */}
        <AppHeader currentScreen={currentScreen} onNavigate={navigateToScreen} />
        
        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto">
          {renderScreen()}
        </main>
        
        {/* Fixed Bottom Navigation */}
        <BottomNav currentScreen={currentScreen} onNavigate={navigateToScreen} />
      </div>
    </MobileFrame>
  )
}
