"use client"

import { useState } from "react"
import type { Screen } from "@/app/page"
import { toBanglaNumber, fromBanglaNumber } from "@/lib/utils"
import { TermsAndConditionsModal } from "./terms-and-conditions-modal"

interface WithdrawalConfirmScreenProps {
  onNavigate: (screen: Screen) => void
  amount: string
}

export function WithdrawalConfirmScreen({ onNavigate, amount }: WithdrawalConfirmScreenProps) {
  const [agreed, setAgreed] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showTermsModal, setShowTermsModal] = useState(false)

  const englishAmount = fromBanglaNumber(amount)
  const serviceFee = Math.round(Number.parseFloat(englishAmount) * 0.02) // 2% service fee
  const totalRepayment = Number.parseFloat(englishAmount) + serviceFee
  const repaymentDate = new Date()
  repaymentDate.setDate(repaymentDate.getDate() + 14) // 14 days from now

  const handleConfirm = async () => {
    if (!agreed) return

    setIsProcessing(true)
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false)
      onNavigate("ewa-dashboard")
    }, 2000)
  }

  return (
    <div className="bg-[#F5F7FA] min-h-full p-4">
        {/* Summary Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h2 className="text-lg font-semibold text-[#212529] mb-6">Advance সারসংক্ষেপ</h2>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">Advance পরিমাণ</span>
              <span className="font-semibold text-[#212529]">৳ {amount}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">সেবা ফি (২%)</span>
              <span className="font-semibold text-[#212529]">৳ {toBanglaNumber(serviceFee)}</span>
            </div>

            <div className="flex justify-between items-center py-3 border-b border-gray-100">
              <span className="text-gray-600">মোট পরিশোধযোগ্য</span>
              <span className="font-semibold text-[#E2136E]">৳ {toBanglaNumber(totalRepayment)}</span>
            </div>

            <div className="flex justify-between items-center py-3">
              <span className="text-gray-600">পরিশোধের তারিখ</span>
              <span className="font-semibold text-[#212529]">{repaymentDate.toLocaleDateString("bn-BD")}</span>
            </div>
          </div>
        </div>

        {/* Important Info */}
        <div className="bg-yellow-50 rounded-xl p-4 mb-6">
          <div className="flex gap-3">
            <div className="text-yellow-700 text-xl">⚠️</div>
            <div>
              <h3 className="font-medium text-yellow-800 mb-1">গুরুত্বপূর্ণ</h3>
              <p className="text-sm text-yellow-700">
                নির্ধারিত তারিখে আপনার বেতন থেকে পরিশোধের পরিমাণ স্বয়ংক্রিয়ভাবে কাটা হবে। নিশ্চিত করুন যে সেই সময়ে আপনার পর্যাপ্ত আয়
                রয়েছে।
              </p>
            </div>
          </div>
        </div>

        {/* Terms Checkbox */}
        <div className="bg-white rounded-xl p-4 mb-6">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 w-5 h-5 text-[#E2136E] border-gray-300 rounded focus:ring-[#E2136E]"
            />
            <div>
              <span className="text-[#212529]">আমি </span>
              <button
                onClick={() => setShowTermsModal(true)}
                className="text-[#E2136E] underline hover:text-[#E2136E]/80 font-medium"
              >
                শর্তাবলী ও নিয়মাবলীতে
              </button>
              <span className="text-[#212529]"> সম্মত</span>
            </div>
          </label>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          disabled={!agreed || isProcessing}
          className={`w-full font-semibold py-4 rounded-full transition-colors ${
            agreed && !isProcessing ? "bg-[#E2136E] text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {isProcessing ? (
            <div className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              প্রক্রিয়াকরণ...
            </div>
          ) : (
            "নিশ্চিত করুন"
          )}
        </button>

        {/* Terms and Conditions Modal */}
        <TermsAndConditionsModal
          isOpen={showTermsModal}
          onClose={() => setShowTermsModal(false)}
        />
    </div>
  )
}
