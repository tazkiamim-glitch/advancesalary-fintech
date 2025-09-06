"use client"

import { Send } from "lucide-react"
import { useState } from "react"
import type { Screen } from "@/app/page"

interface Message {
  id: number
  text: string
  isUser: boolean
  timestamp: Date
}

interface AIChatbotScreenProps {
  onNavigate: (screen: Screen) => void
}

export function AIChatbotScreen({ onNavigate }: AIChatbotScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "প্রিয় গ্রাহক! আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [inputText, setInputText] = useState("")

  const quickReplies = [{ text: "আমার সীমা কত?" }, { text: "বাজেট টিপস" }, { text: "EWA সম্পর্কে" }]

  const handleSend = () => {
    if (!inputText.trim()) return

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputText("")

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        text: getAIResponse(inputText),
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
    }, 1000)
  }

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()

    if (lowerInput.includes("limit") || lowerInput.includes("সীমা")) {
      return "আপনার বর্তমান EWA সীমা হল ৳ ৩,০০০ যা আপনার মাসিক আয় ৳ ৮,০০০ এর উপর ভিত্তি করে।"
    }

    if (lowerInput.includes("budget") || lowerInput.includes("বাজেট")) {
      return "বাজেট টিপস: ১) প্রতিদিন খরচ ট্র্যাক করুন ২) সঞ্চয়ের জন্য ২০% আলাদা রাখুন ৩) শুধু জরুরি অবস্থায় EWA ব্যবহার করুন।"
    }

    if (lowerInput.includes("ewa") || lowerInput.includes("earned wage")) {
      return "EWA আপনাকে বেতনের দিনের আগেই আপনার অর্জিত মজুরি অ্যাক্সেস করতে দেয়। এটি অপ্রত্যাশিত খরচের জন্য একটি আর্থিক সহায়তা টুল।"
    }

    return "আমি আপনার প্রশ্ন বুঝতে পারছি। আমি আপনাকে সাহায্য করতে চাই। আপনার অ্যাকাউন্ট সম্পর্কে নির্দিষ্ট প্রশ্নের জন্য, দয়া করে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।"
  }

  const handleQuickReply = (reply: string) => {
    setInputText(reply)
  }

  return (
    <div className="bg-[#F5F7FA] min-h-full flex flex-col">
      {/* Chat Messages */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] p-3 rounded-2xl ${
                message.isUser
                  ? "bg-[#FFF0F5] text-[#212529] rounded-br-md"
                  : "bg-white text-[#212529] rounded-bl-md shadow-sm"
              }`}
            >
              <p className="text-sm leading-relaxed">{message.text}</p>
              <p className={`text-xs mt-1 ${message.isUser ? "text-[#212529]/70" : "text-gray-500"}`}>
                {message.timestamp.toLocaleTimeString("bn-BD", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Replies */}
      <div className="px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto">
          {quickReplies.map((reply, index) => (
            <button
              key={index}
              onClick={() => handleQuickReply(reply.text)}
              className="flex-shrink-0 bg-white border border-[#E2136E] text-[#E2136E] px-4 py-2 rounded-full text-sm font-medium"
            >
              {reply.text}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-gray-200">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="আপনার বার্তা লিখুন..."
              className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-[#E2136E]/20 focus:border-[#E2136E]"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!inputText.trim()}
            className={`p-3 rounded-full ${inputText.trim() ? "bg-[#E2136E] text-white" : "bg-gray-300 text-gray-500"}`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
