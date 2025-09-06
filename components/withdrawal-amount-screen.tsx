"use client"

import { useState } from "react"
import type { Screen } from "@/app/page"
import { toBanglaNumber, fromBanglaNumber } from "@/lib/utils"

interface WithdrawalAmountScreenProps {
  onNavigate: (screen: Screen) => void
  amount: string
  setAmount: (amount: string) => void
}

export function WithdrawalAmountScreen({ onNavigate, amount, setAmount }: WithdrawalAmountScreenProps) {
  const [error, setError] = useState("")

  const handleNext = () => {
    const englishAmount = fromBanglaNumber(amount)
    const numAmount = Number.parseFloat(englishAmount)
    if (!amount || numAmount <= 0) {
      setError("দয়া করে একটি বৈধ পরিমাণ লিখুন")
      return
    }
    if (numAmount > 3000) {
      setError("পরিমাণ আপনার সীমা ৳ ৩,০০০ অতিক্রম করেছে")
      return
    }
    setError("")
    onNavigate("withdrawal-confirm")
  }

  return (
    <div className="bg-[#F5F7FA] min-h-full p-4">
        {/* Amount Input Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#212529] mb-2">অ্যাডভান্স পরিমাণ লিখুন</h2>

          <div className="mb-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">৳</span>
              <input
                type="text"
                value={amount}
                onChange={(e) => {
                  const englishValue = fromBanglaNumber(e.target.value)
                  const banglaValue = toBanglaNumber(englishValue)
                  setAmount(banglaValue)
                }}
                placeholder="০"
                className="w-full pl-12 pr-4 py-4 text-2xl font-bold border-2 border-[#E2136E] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E2136E]/20"
              />
            </div>
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
          </div>

          <p className="text-sm text-gray-500 mb-6">আপনার সর্বোচ্চ সীমা ৳ ৩,০০০</p>

          {/* Quick Amount Buttons */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[500, 1000, 1500].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(toBanglaNumber(quickAmount))}
                className="py-3 px-4 border border-[#E2136E] text-[#E2136E] rounded-lg font-medium hover:bg-[#E2136E] hover:text-white transition-colors"
              >
                ৳ {toBanglaNumber(quickAmount)}
              </button>
            ))}
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 rounded-xl p-4 mb-6">
          <div className="flex gap-3">
            <div className="text-blue-600 text-xl">ℹ️</div>
            <div>
              <h3 className="font-medium text-blue-800 mb-1">আর্নিং অ্যাডভান্স কীভাবে কাজ করে</h3>
              <p className="text-sm text-blue-700">
                বেতনের দিনের আগেই আপনার অর্জিত মজুরি অ্যাক্সেস করুন। একটি ছোট সেবা ফি প্রযোজ্য, এবং পরিমাণটি আপনার পরবর্তী বেতন থেকে
                স্বয়ংক্রিয়ভাবে কাটা হবে।
              </p>
            </div>
          </div>
        </div>

        {/* Next Button */}
        <button onClick={handleNext} className="w-full bg-[#E2136E] text-white font-semibold py-4 rounded-full">
          পরবর্তী
        </button>
    </div>
  )
}
