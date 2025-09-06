"use client"

import { ServiceIcon } from "./service-icon"
import type { Screen } from "@/app/page"

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const services = [
    { icon: "💰", label: "অ্যাডভান্স স্যালারি", color: "bg-[#FFF0F5]", isEWA: true },
    { icon: "💸", label: "টাকা পাঠান", color: "bg-pink-100" },
    { icon: "📱", label: "মোবাইল রিচার্জ", color: "bg-green-100" },
    { icon: "💰", label: "ক্যাশ আউট", color: "bg-blue-100" },
    { icon: "🛍️", label: "পেমেন্ট করুন", color: "bg-orange-100" },
    { icon: "💳", label: "টাকা যোগ করুন", color: "bg-purple-100" },
    { icon: "💡", label: "বিল পরিশোধ", color: "bg-yellow-100" },
    { icon: "🐷", label: "সঞ্চয়", color: "bg-pink-100" },
    { icon: "💰", label: "ঋণ", color: "bg-amber-100" },
    { icon: "🛡️", label: "বীমা", color: "bg-cyan-100" },
    { icon: "🏦", label: "বিকাশ টু ব্যাংক", color: "bg-pink-100" },
    { icon: "📚", label: "শিক্ষা ফি", color: "bg-green-100" },
    { icon: "🤝", label: "ক্ষুদ্রঋণ", color: "bg-blue-100" },
    { icon: "🚗", label: "টোল", color: "bg-blue-100" },
    { icon: "💸", label: "টাকা চান", color: "bg-pink-100" },
    { icon: "🌍", label: "রেমিট্যান্স", color: "bg-green-100" },
    { icon: "❤️", label: "দান", color: "bg-pink-100" },
  ]

  return (
    <div className="bg-white min-h-full">
      {/* Services Grid */}
      <div className="p-4">
        <div className="grid grid-cols-4 gap-4">
          <ServiceIcon
            icon={services[0].icon}
            label={services[0].label}
            color={services[0].color}
            isNew={true}
            onClick={() => onNavigate("ewa-dashboard")}
          />
          {services.slice(1, 4).map((service, index) => (
            <ServiceIcon
              key={index + 1}
              icon={service.icon}
              label={service.label}
              color={service.color}
              onClick={() => {}}
            />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4 mt-4">
          {services.slice(4, 8).map((service, index) => (
            <ServiceIcon
              key={index + 4}
              icon={service.icon}
              label={service.label}
              color={service.color}
              onClick={() => {}}
            />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4 mt-4">
          {services.slice(8, 12).map((service, index) => (
            <ServiceIcon
              key={index + 8}
              icon={service.icon}
              label={service.label}
              color={service.color}
              onClick={() => {}}
            />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4 mt-4">
          {services.slice(12).map((service, index) => (
            <ServiceIcon
              key={index + 12}
              icon={service.icon}
              label={service.label}
              color={service.color}
              onClick={() => {}}
            />
          ))}
        </div>

        <div className="text-center mt-4">
          <button className="text-[#E2136E] font-medium">বন্ধ করুন ▲</button>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="mx-4 mb-4">
        <div className="bg-[#E2136E] rounded-lg p-4 text-white relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">💰</div>
              <div>
                <h3 className="font-bold text-lg">চাপ করে দেখ নিন</h3>
                <p className="text-sm opacity-90">লোন লিমিট</p>
              </div>
            </div>
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-full font-medium text-sm">চাপ করুন</button>
          </div>
        </div>
      </div>

      {/* My bKash Section */}
      <div className="px-4 pb-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-semibold text-gray-800">আমার বিকাশ</h2>
          <button className="text-[#E2136E] font-medium text-sm">📝 সম্পাদনা</button>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-pink-50 rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">🎁</div>
            <h3 className="font-medium text-sm">আমার অফার</h3>
            <p className="text-xs text-gray-600">দেখতে চাপুন</p>
          </div>
          <div className="text-center">
            <div className="text-[#E2136E] text-2xl mb-1">🅱️</div>
            <p className="text-xs font-medium">01611783350</p>
          </div>
          <div className="text-center">
            <div className="text-[#E2136E] text-2xl mb-1">🅱️</div>
            <p className="text-xs font-medium">01749847191</p>
          </div>
        </div>
      </div>

    </div>
  )
}
