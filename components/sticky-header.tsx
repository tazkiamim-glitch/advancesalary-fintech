"use client"

import { ArrowLeft } from "lucide-react"
import type { Screen } from "@/app/page"

interface StickyHeaderProps {
  title: string
  subtitle?: string
  onBack?: () => void
  showBackButton?: boolean
  backgroundColor?: string
  textColor?: string
}

export function StickyHeader({ 
  title, 
  subtitle, 
  onBack, 
  showBackButton = true,
  backgroundColor = "bg-[#E2136E]",
  textColor = "text-white"
}: StickyHeaderProps) {
  return (
    <div className={`sticky top-0 z-40 ${backgroundColor} ${textColor} px-4 py-4 border-b border-gray-200`}>
      <div className="flex items-center gap-3">
        {showBackButton && onBack && (
          <button onClick={onBack} className="flex-shrink-0">
            <ArrowLeft className="w-6 h-6" />
          </button>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-lg font-semibold truncate">{title}</h1>
          {subtitle && (
            <p className="text-sm opacity-90 truncate">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  )
}
