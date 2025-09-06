"use client"

import { MessageCircle, BarChart3, Lightbulb, ChevronRight } from "lucide-react"
import type { Screen } from "@/app/page"

interface EWADashboardProps {
  onNavigate: (screen: Screen) => void
}

export function EWADashboard({ onNavigate }: EWADashboardProps) {
  const recentTransactions = [
    { amount: 500, date: "২০ অক্টোবর", status: "Due", statusText: "৩০ অক্টোবর পরিশোধের তারিখ", isDue: true },
    { amount: 1000, date: "১৫ অক্টোবর", status: "Repaid", statusText: "২৫ অক্টোবর পরিশোধ করা হয়েছে", isDue: false },
    { amount: 750, date: "১০ অক্টোবর", status: "Repaid", statusText: "২০ অক্টোবর পরিশোধ করা হয়েছে", isDue: false },
  ]

  return (
    <div className="bg-[#F5F7FA] min-h-full p-4">
        <div className="bg-[#FFF0F5] rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-semibold mb-1 text-[#212529]">আপনার অ্যাডভান্স লিমিট</h3>

          <div className="mb-6">
            <p className="text-4xl font-bold mb-3 text-[#212529]">৳ ৩,০০০</p>
            <p className="text-sm text-[#212529] mb-3">আপনার মাসিক বেতন: ৳ ৮,০০০</p>
            <p className="text-sm text-[#6c757d] mb-4 font-medium">ফিনঅ্যাপ বেশি ব্যবহার করে আপনার লিমিট বাড়ান</p>
          </div>

          <button
            onClick={() => onNavigate("withdrawal-amount")}
            className="w-full bg-[#E2136E] text-white font-bold py-4 rounded-full text-lg"
          >
            এখনই অ্যাডভান্স নিন
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div
            className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate("spending-insights")}
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#E2136E]/10 rounded-full flex items-center justify-center mb-3">
                <BarChart3 className="w-6 h-6 text-[#E2136E]" />
              </div>
              <h4 className="font-semibold text-[#212529] text-sm mb-1">খরচের বিশ্লেষণ</h4>
            </div>
          </div>

          <div
            className="bg-white rounded-2xl p-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onNavigate("ai-chatbot")}
          >
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-[#E2136E]/10 rounded-full flex items-center justify-center mb-3">
                <Lightbulb className="w-6 h-6 text-[#E2136E]" />
              </div>
              <h4 className="font-semibold text-[#212529] text-sm mb-1">আর্থিক পরামর্শ</h4>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="font-semibold text-[#212529] mb-1">আপনার অ্যাডভান্স কার্যকলাপ</h3>

          <div className="space-y-0">
            {recentTransactions.map((transaction, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 cursor-pointer hover:bg-gray-50 -mx-4 px-4"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    {transaction.isDue ? (
                      <div className="w-8 h-8 bg-[#ffc107]/10 rounded-full flex items-center justify-center">
                        <span className="text-[#ffc107] text-sm">🕔</span>
                      </div>
                    ) : (
                      <div className="w-8 h-8 bg-[#28a745]/10 rounded-full flex items-center justify-center">
                        <span className="text-[#28a745] text-sm">✅</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="font-medium text-[#212529]">৳ {transaction.amount} অ্যাডভান্স নেয়া হয়েছে</p>
                    <p className="text-sm text-[#6c757d]">
                      {transaction.date} - {transaction.statusText}
                    </p>
                  </div>
                </div>

                <ChevronRight className="w-5 h-5 text-[#6c757d]" />
              </div>
            ))}
          </div>

          <button className="w-full text-[#E2136E] font-medium py-3 text-center border-t border-gray-100 mt-2">
            সকল হিস্টরি দেখুন
          </button>
        </div>

    </div>
  )
}
