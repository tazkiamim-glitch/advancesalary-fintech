"use client"

interface ServiceIconProps {
  icon: string
  label: string
  color: string
  isNew?: boolean
  onClick: () => void
}

export function ServiceIcon({ icon, label, color, isNew, onClick }: ServiceIconProps) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 p-2 relative">
      <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center relative`}>
        {isNew ? (
          <div className="w-full h-full bg-[#E2136E] rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
              />
            </svg>
          </div>
        ) : (
          <span className="text-gray-700 text-xl">{icon}</span>
        )}
        {isNew && (
          <div className="absolute -top-1 -right-1 bg-[#E2136E] text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
            নতুন
          </div>
        )}
      </div>
      <div className="text-center">
        <p className="text-xs font-medium text-[#212529] leading-tight">{label}</p>
      </div>
    </button>
  )
}
