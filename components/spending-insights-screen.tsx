"use client"

import type { Screen } from "@/app/page"

interface SpendingInsightsScreenProps {
  onNavigate: (screen: Screen) => void
}

export function SpendingInsightsScreen({ onNavigate }: SpendingInsightsScreenProps) {
  const spendingData = [
    { category: "খাবার ও ডাইনিং", amount: 3200, percentage: 40, color: "bg-[#E2136E]" },
    { category: "পরিবহন", amount: 1600, percentage: 20, color: "bg-blue-500" },
    { category: "বিল ও ইউটিলিটি", amount: 1200, percentage: 15, color: "bg-green-500" },
    { category: "কেনাকাটা", amount: 1000, percentage: 12.5, color: "bg-orange-500" },
    { category: "অন্যান্য", amount: 1000, percentage: 12.5, color: "bg-gray-400" },
  ]

  const totalSpending = spendingData.reduce((sum, item) => sum + item.amount, 0)

  const insights = [
    {
      title: "খাবারের খরচ বেশি হচ্ছে",
      description: "গত মাসে আপনার মোট খরচের ৪০% গেছে খাবারের পেছনে। খরচ কমাতে খাবারের জন্য সাপ্তাহিক পরিকল্পনা করতে পারেন।",
      icon: "🍽️",
    },
    {
      title: "পরিবহন খরচ একটু বেশিই",
      description: "যাতায়াতের খরচ নিয়ন্ত্রণে রাখতে সাপ্তাহিক ভ্রমণের জন্য আলাদা বাজেট রাখার কথা ভাবুন।",
      icon: "🚗",
    },
    {
      title: "বিল ব্যবস্থাপনা দারুণ হচ্ছে",
      description: "আপনার ইউটিলিটি বিল মোট খরচের ১৫% — যা যথেষ্ট ভালোভাবে নিয়ন্ত্রণে আছে। এইভাবেই চালিয়ে যান!",
      icon: "💡",
    },
  ]

  return (
    <div className="bg-gray-50 min-h-full p-4">
        {/* Overview Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">গত মাসের সারসংক্ষেপ</h2>
          <div className="text-center mb-6">
            <p className="text-3xl font-bold text-[#E2136E] mb-1">৳ {totalSpending.toLocaleString()}</p>
            <p className="text-gray-600">মোট খরচ</p>
          </div>
        </div>

        {/* Spending Breakdown */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">খরচের বিশ্লেষণ</h3>

          {/* Visual Chart */}
          <div className="mb-6">
            <div className="flex h-4 rounded-full overflow-hidden bg-gray-200">
              {spendingData.map((item, index) => (
                <div key={index} className={item.color} style={{ width: `${item.percentage}%` }} />
              ))}
            </div>
          </div>

          {/* Category List */}
          <div className="space-y-3">
            {spendingData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full ${item.color}`} />
                  <div>
                    <p className="font-medium text-gray-800">{item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800">৳ {item.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">{item.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights & Tips */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-800">এআই পরামর্শ ও টিপস</h3>

          {insights.map((insight, index) => (
            <div key={index} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex gap-3">
                <div className="text-2xl text-gray-700">{insight.icon}</div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800 mb-1">{insight.title}</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">{insight.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-6">
          <button
            onClick={() => onNavigate("ai-chatbot")}
            className="w-full bg-[#E2136E] text-white font-semibold py-4 rounded-full"
          >
            ব্যক্তিগত পরামর্শ নিন
          </button>
        </div>
    </div>
  )
}
