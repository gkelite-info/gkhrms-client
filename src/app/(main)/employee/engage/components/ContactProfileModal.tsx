"use client"

import React, { useState } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import {
  X,
  IdentificationCard,
  EnvelopeSimple,
  Phone,
  Users,
  ChatCircleDots,
  Paperclip,
  PaperPlaneTilt,
} from "phosphor-react"

export interface ContactProfile {
  id: string
  name: string
  avatar: string
  role?: string
  employeeId?: string
  email?: string
  phone?: string
  reportingTo?: string
  isOnline?: boolean
}

interface ChatMessage {
  id: string
  sender: "me" | "them"
  text: string
  time: string
}

interface ContactProfileModalProps {
  contact: ContactProfile | null
  onClose: () => void
}

export default function ContactProfileModal({
  contact,
  onClose,
}: ContactProfileModalProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [messageInput, setMessageInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m0",
      sender: "them",
      text: "Hey! Did you check the updated design specs?",
      time: "9:30 AM",
    },
    {
      id: "m1",
      sender: "me",
      text: "Yes, reviewing now. Looks great!",
      time: "9:32 AM",
    },
    {
      id: "m2",
      sender: "them",
      text: "Great! I'll share the agenda before that.",
      time: "9:36 AM",
    },
    {
      id: "m3",
      sender: "me",
      text: "Perfect, thanks!",
      time: "9:40 AM",
    },
  ])

  if (!contact) return null

  const displayName = contact.name || "Alexander"
  const displayRole = contact.role || "UIUX Designer"
  const displayEmployeeId = contact.employeeId || "154356"
  const displayEmail = contact.email || "alexander@gmail.com"
  const displayPhone = contact.phone || "909890978"
  const displayReportingTo = contact.reportingTo || "Rajiv Sharma"
  const displayAvatar = contact.avatar || "/images/alexander.png"

  const handleOpenFullChat = () => {
    onClose()
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.set("chat", contact.id || "alexander")
    params.set("view", "chat")
    params.delete("tab")
    params.delete("profile")
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    const text = messageInput.trim()
    if (!text) return

    const now = new Date()
    const timeStr = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    })

    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: "me",
        text,
        time: timeStr,
      },
    ])
    setMessageInput("")
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/35 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-[550px] sm:max-w-[570px] max-h-[92vh] overflow-y-auto custom-scrollbar p-6 sm:p-7 relative flex flex-col gap-4 select-none animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100/90 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex items-center gap-5 pt-1">
          <div className="relative shrink-0">
            <img
              src={displayAvatar}
              alt={displayName}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-2 ring-gray-100 shadow-sm"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                target.src = "/images/alexander.png"
              }}
            />
            <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full ring-2 ring-white" />
          </div>

          <div className="flex flex-col flex-1 min-w-0">
            <h3 className="text-2xl sm:text-[26px] font-bold text-[#111827] tracking-tight">
              {displayName}
            </h3>
            <span className="inline-block mt-1 bg-[#EDE9FE] text-[#6D28D9] text-xs sm:text-[13px] font-semibold px-2.5 py-1 rounded-md w-fit">
              {displayRole}
            </span>

            <div className="mt-3 flex flex-col gap-1.5 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <span className="text-[#6D28D9] font-medium w-34 sm:w-36 flex items-center gap-2 shrink-0 whitespace-nowrap">
                  <IdentificationCard size={18} weight="regular" className="shrink-0" />
                  <span>Employee ID</span>
                </span>
                <span className="text-gray-800 font-medium">: {displayEmployeeId}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#6D28D9] font-medium w-34 sm:w-36 flex items-center gap-2 shrink-0 whitespace-nowrap">
                  <EnvelopeSimple size={18} weight="regular" className="shrink-0" />
                  <span>Mail ID</span>
                </span>
                <span className="text-gray-800 font-medium truncate">: {displayEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#6D28D9] font-medium w-34 sm:w-36 flex items-center gap-2 shrink-0 whitespace-nowrap">
                  <Phone size={18} weight="regular" className="shrink-0" />
                  <span>Mobile Number</span>
                </span>
                <span className="text-gray-800 font-medium">: {displayPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#6D28D9] font-medium w-34 sm:w-36 flex items-center gap-2 shrink-0 whitespace-nowrap">
                  <Users size={18} weight="regular" className="shrink-0" />
                  <span>Reporting to</span>
                </span>
                <span className="text-gray-800 font-medium">: {displayReportingTo}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-gray-200/90 rounded-2xl overflow-hidden flex flex-col bg-white shadow-2xs mt-1">
          <div
            onClick={handleOpenFullChat}
            className="px-4 py-2.5 border-b border-gray-100 flex items-center justify-between bg-white cursor-pointer hover:bg-gray-50/80 transition-colors"
            title={`Open full chat with ${displayName}`}
          >
            <div className="flex items-center gap-2 text-sm font-bold text-gray-800">
              <ChatCircleDots
                size={18}
                weight="bold"
                className="text-[#5B50EC]"
              />
              <span>Chat with {displayName}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              <span>Online</span>
            </div>
          </div>

          <div className="p-4 flex flex-col gap-3 min-h-[140px] max-h-[175px] overflow-y-auto custom-scrollbar bg-gray-50/20 pr-3">
            {messages.map((msg) => {
              const isMe = msg.sender === "me"
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${
                    isMe ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isMe && (
                    <img
                      src={displayAvatar}
                      alt={displayName}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-200 shrink-0 mb-3"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/images/alexander.png"
                      }}
                    />
                  )}
                  <div
                    className={`flex flex-col ${
                      isMe ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`text-[13px] sm:text-sm px-4 py-2.5 rounded-2xl shadow-2xs font-normal leading-relaxed ${
                        isMe
                          ? "bg-[#E0E7FF] text-[#1E1B4B] rounded-tr-xs"
                          : "bg-white border border-gray-200 text-gray-800 rounded-tl-xs"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span
                      className={`text-[11px] text-gray-400 mt-1 ${
                        isMe ? "pr-1" : "pl-1"
                      }`}
                    >
                      {msg.time}
                    </span>
                  </div>
                  {isMe && (
                    <img
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80"
                      alt="Eleanor Vance"
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-200 shrink-0 mb-3"
                    />
                  )}
                </div>
              )
            })}
          </div>

          <form
            onSubmit={handleSendMessage}
            className="px-3.5 py-2.5 border-t border-gray-100 flex items-center gap-2.5 bg-white"
          >
            <button
              type="button"
              className="p-1.5 text-gray-400 hover:text-gray-600 rounded transition-colors cursor-pointer"
              title="Attach file"
            >
              <Paperclip size={18} weight="bold" />
            </button>
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={`Type a message to ${displayName}...`}
              className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-xs"
              aria-label="Send message"
            >
              <PaperPlaneTilt size={15} weight="fill" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
