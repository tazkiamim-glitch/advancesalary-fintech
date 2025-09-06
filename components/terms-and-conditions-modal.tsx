"use client"

import { X } from "lucide-react"

interface TermsAndConditionsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function TermsAndConditionsModal({ isOpen, onClose }: TermsAndConditionsModalProps) {
  if (!isOpen) return null

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full max-h-[70vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-[#212529]">শর্তাবলী ও নিয়মাবলী</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto max-h-[50vh]">
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <h3 className="font-semibold text-[#212529] mb-2">১. সেবার বিবরণ</h3>
              <p>
                এই সেবার মাধ্যমে আপনি আপনার অর্জিত বেতনের একটি অংশ আগাম পেতে পারবেন। 
                সেবা ফি প্রযোজ্য এবং পরিমাণটি আপনার পরবর্তী বেতন থেকে স্বয়ংক্রিয়ভাবে কাটা হবে।
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#212529] mb-2">২. সেবা ফি</h3>
              <p>
                প্রতিটি অ্যাডভান্সের জন্য ২% সেবা ফি প্রযোজ্য। সেবা ফি অ্যাডভান্সের পরিমাণের সাথে 
                যোগ করে পরিশোধ করতে হবে।
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#212529] mb-2">৩. পরিশোধের শর্ত</h3>
              <p>
                অ্যাডভান্সের পরিমাণ এবং সেবা ফি ১৪ দিনের মধ্যে পরিশোধ করতে হবে। 
                নির্ধারিত তারিখে আপনার বেতন থেকে স্বয়ংক্রিয়ভাবে কাটা হবে।
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#212529] mb-2">৪. সীমা</h3>
              <p>
                সর্বোচ্চ অ্যাডভান্সের পরিমাণ ৳ ৩,০০০। আপনার মাসিক বেতনের ৩৭.৫% এর বেশি 
                অ্যাডভান্স নিতে পারবেন না।
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#212529] mb-2">৫. দায়বদ্ধতা</h3>
              <p>
                অ্যাডভান্স নেওয়ার আগে নিশ্চিত করুন যে নির্ধারিত তারিখে আপনার পর্যাপ্ত আয় রয়েছে। 
                পরিশোধে ব্যর্থতার জন্য অতিরিক্ত ফি প্রযোজ্য হতে পারে।
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-[#212529] mb-2">৬. পরিবর্তন</h3>
              <p>
                এই শর্তাবলী যেকোনো সময় পরিবর্তন করা যেতে পারে। পরিবর্তিত শর্তাবলী 
                সেবা ব্যবহারের মাধ্যমে গ্রহণযোগ্য বলে বিবেচিত হবে।
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="w-full bg-[#E2136E] text-white font-semibold py-3 rounded-full"
          >
            বুঝেছি
          </button>
        </div>
      </div>
    </div>
  )
}
