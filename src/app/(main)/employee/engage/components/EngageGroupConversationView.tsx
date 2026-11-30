"use client"

import React, { useState, useRef, useEffect } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import {
  UsersThree,
  Info,
  ChatCircleDots,
  User,
  FileText,
  Gear,
  Paperclip,
  Smiley,
  PaperPlaneTilt,
  Checks,
  DownloadSimple,
  Bell,
  ShieldCheck,
  Trash,
  ArrowLeft,
} from "phosphor-react"
import ContactInfoModal from "./ContactInfoModal"
import { ConversationContact } from "./EngageGroupChatView"

interface GroupMessage {
  id: string
  sender: "me" | "them"
  senderName?: string
  senderRole?: string
  avatar?: string
  text?: string
  time: string
  status?: "sent" | "delivered" | "read"
  attachment?: {
    name: string
    size: string
    type: "pdf"
  }
}

const INITIAL_GROUP_MESSAGES: GroupMessage[] = [
  {
    id: "gm-1",
    sender: "them",
    senderName: "Priya Shah",
    senderRole: "Admin",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    text: "Good morning, team! The updated design mockups for the Owner Portal are ready for review. It includes the latest changes based on the feedback.",
    time: "10:02 AM",
  },
  {
    id: "gm-2",
    sender: "me",
    senderName: "Eleanor Vance",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    text: "Thanks, Priya. Please share the files here so we can go through them.",
    time: "10:18 AM",
    status: "read",
  },
  {
    id: "gm-3",
    sender: "them",
    senderName: "Rohan Malhotra",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    attachment: {
      name: "OwnerPortal_Design_v2.pdf",
      size: "4.2 MB",
      type: "pdf",
    },
    text: "Here are the updated design screens along with the change summary.",
    time: "10:45 AM",
  },
  {
    id: "gm-4",
    sender: "them",
    senderName: "Sneha Rao",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    text: "The flow looks good. I've added a few comments on the file for minor updates.",
    time: "10:47 AM",
  },
]

const GROUP_MEMBERS_LIST = [
  {
    id: "gm-m1",
    name: "Priya Shah",
    role: "Admin",
    designation: "Lead Product Designer",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "gm-m2",
    name: "Rohan Malhotra",
    role: "Admin",
    designation: "UI Architect",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "gm-m3",
    name: "Sneha Rao",
    role: "Member",
    designation: "Design Researcher",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "gm-m4",
    name: "Alexander",
    role: "Member",
    designation: "UIUX Designer",
    avatar: "/images/alexander.png",
  },
  {
    id: "gm-m5",
    name: "Meera Das",
    role: "Member",
    designation: "Frontend Lead",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "gm-m6",
    name: "Arjun Verma",
    role: "Member",
    designation: "Design Systems Engineer",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
  },
]

const GROUP_FILES_LIST = [
  {
    id: "gf-1",
    name: "OwnerPortal_Design_v2.pdf",
    size: "4.2 MB",
    date: "Today, 10:45 AM",
    sharedBy: "Rohan Malhotra",
    ext: "PDF",
  },
  {
    id: "gf-2",
    name: "HRMS_Design_Tokens_2026.pdf",
    size: "3.1 MB",
    date: "Yesterday, 3:15 PM",
    sharedBy: "Priya Shah",
    ext: "PDF",
  },
  {
    id: "gf-3",
    name: "User_Feedback_Sprint4.xlsx",
    size: "1.4 MB",
    date: "Jan 25, 11:30 AM",
    sharedBy: "Sneha Rao",
    ext: "XLSX",
  },
]

interface EngageGroupConversationViewProps {
  groupName?: string
  memberCount?: number
  adminCount?: number
}

export default function EngageGroupConversationView({
  groupName = "Product Design Team",
  memberCount = 12,
  adminCount = 2,
}: EngageGroupConversationViewProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [activeTab, setActiveTab] = useState<
    "Chat" | "Members" | "Shared Files" | "Group Settings"
  >("Chat")
  const [messages, setMessages] = useState<GroupMessage[]>(INITIAL_GROUP_MESSAGES)
  const [messageInput, setMessageInput] = useState("")
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleBackToTree = () => {
    const params = new URLSearchParams(
      searchParams ? Array.from(searchParams.entries()) : []
    )
    params.delete("group")
    params.delete("chat")
    params.delete("view")
    router.push(`${pathname}${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    })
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

    const newMsg: GroupMessage = {
      id: `gm-${Date.now()}`,
      sender: "me",
      senderName: "Eleanor Vance",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
      text,
      time: timeStr,
      status: "sent",
    }

    setMessages((prev) => [...prev, newMsg])
    setMessageInput("")
  }

  const groupContactForModal: ConversationContact = {
    id: "g-product-design",
    name: groupName,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    role: "Product Design",
    roleCategory: "Team Leads",
    department: "Design & UX",
    team: groupName,
    lastMessage: "The flow looks good. I've added a few comments on the file.",
    time: "10:47 AM",
    isOnline: true,
    reportingTo: "Priya Shah (Lead)",
    project: groupName,
    isGroup: true,
  }

  return (
    <div className="w-full h-full min-h-0 flex-1 bg-white rounded-3xl border border-gray-100 shadow-2xs flex flex-col overflow-hidden select-none">
      <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between shrink-0 bg-white">
        <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
          <button
            type="button"
            onClick={handleBackToTree}
            className="flex items-center gap-1.5 text-xs font-bold text-gray-700 hover:text-[#5B50EC] transition-colors cursor-pointer py-1 px-2 -ml-2 rounded-xl hover:bg-gray-100/80 shrink-0"
            title="Back to Tree"
          >
            <ArrowLeft size={16} weight="bold" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="h-5 w-px bg-gray-200 shrink-0 hidden sm:block" />

          <div
            onClick={() => setIsInfoModalOpen(true)}
            className="flex items-center gap-3 min-w-0 cursor-pointer group"
            title={`View ${groupName} info`}
          >
            <div className="w-10 h-10 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0 ring-2 ring-transparent group-hover:ring-[#5B50EC]/30 transition-all">
              <UsersThree size={20} weight="bold" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate group-hover:text-[#5B50EC] transition-colors">
                  {groupName}
                </h3>
                <span className="bg-[#EDE9FE] text-[#6D28D9] text-xs font-semibold px-2 py-0.5 rounded-md shrink-0">
                  Group
                </span>
              </div>
              <p className="text-xs text-gray-400 font-medium truncate mt-0.5">
                {memberCount} Members &bull; {adminCount} Admins
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsInfoModalOpen(true)}
          className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer shrink-0"
          title="Group Information"
          aria-label="Group Information"
        >
          <Info size={17} />
        </button>
      </div>

      <div className="px-5 border-b border-gray-100 flex items-center gap-6 text-xs font-semibold overflow-x-auto custom-scrollbar whitespace-nowrap shrink-0 bg-white">
        <button
          type="button"
          onClick={() => setActiveTab("Chat")}
          className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
            activeTab === "Chat"
              ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
              : "text-gray-500 hover:text-gray-900 font-medium"
          }`}
        >
          <ChatCircleDots
            size={16}
            weight={activeTab === "Chat" ? "bold" : "regular"}
          />
          <span>Chat</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Members")}
          className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
            activeTab === "Members"
              ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
              : "text-gray-500 hover:text-gray-900 font-medium"
          }`}
        >
          <User
            size={16}
            weight={activeTab === "Members" ? "bold" : "regular"}
          />
          <span>Members ({memberCount})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Shared Files")}
          className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
            activeTab === "Shared Files"
              ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
              : "text-gray-500 hover:text-gray-900 font-medium"
          }`}
        >
          <FileText
            size={16}
            weight={activeTab === "Shared Files" ? "bold" : "regular"}
          />
          <span>Shared Files</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("Group Settings")}
          className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
            activeTab === "Group Settings"
              ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
              : "text-gray-500 hover:text-gray-900 font-medium"
          }`}
        >
          <Gear
            size={16}
            weight={activeTab === "Group Settings" ? "bold" : "regular"}
          />
          <span>Group Settings</span>
        </button>
      </div>

      {activeTab === "Chat" && (
        <>
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-5 space-y-4 bg-white">
            <div className="flex justify-center">
              <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs font-medium">
                Today
              </span>
            </div>

            {messages.map((msg) => {
              const isMe = msg.sender === "me"
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    isMe ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isMe && (
                    <img
                      src={msg.avatar || "/images/alexander.png"}
                      alt={msg.senderName || "Member"}
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200 shrink-0 mt-0.5"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/images/alexander.png"
                      }}
                    />
                  )}

                  <div
                    className={`flex flex-col ${
                      isMe ? "items-end" : "items-start"
                    } max-w-[78%] sm:max-w-[70%]`}
                  >
                    {!isMe && msg.senderName && (
                      <div className="flex items-center gap-1.5 mb-1 ml-1">
                        <span className="text-xs font-bold text-gray-900">
                          {msg.senderName}
                        </span>
                        {msg.senderRole && (
                          <span className="bg-[#EDE9FE] text-[#5B50EC] text-[10px] font-semibold px-1.5 py-0.2 rounded">
                            {msg.senderRole}
                          </span>
                        )}
                      </div>
                    )}

                    <div
                      className={`rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                        isMe
                          ? "bg-[#EDE9FE] text-[#1E1B4B] rounded-tr-xs"
                          : "bg-[#F8F9FA] border border-gray-100 text-gray-800 rounded-tl-xs"
                      }`}
                    >
                      {msg.attachment && (
                        <div className="mb-2 p-2.5 rounded-xl bg-white border border-gray-200/60 flex items-center justify-between gap-3 min-w-[210px] shadow-2xs">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="bg-red-50 text-red-600 font-bold text-[10px] px-2 py-1 rounded-md shrink-0">
                              PDF
                            </span>
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-gray-800 truncate">
                                {msg.attachment.name}
                              </p>
                              <span className="text-[10px] text-gray-400">
                                {msg.attachment.size}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            title="Download file"
                          >
                            <DownloadSimple size={15} weight="bold" />
                          </button>
                        </div>
                      )}

                      {msg.text && <p>{msg.text}</p>}
                    </div>

                    <div className="flex items-center gap-1 mt-1 px-1">
                      <span className="text-[10px] text-gray-400">
                        {msg.time}
                      </span>
                      {isMe && (
                        <Checks
                          size={14}
                          weight="bold"
                          className={
                            msg.status === "read"
                              ? "text-[#5B50EC]"
                              : "text-gray-400"
                          }
                        />
                      )}
                    </div>
                  </div>

                  {isMe && (
                    <img
                      src={
                        msg.avatar ||
                        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"
                      }
                      alt="Me"
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200 shrink-0 mt-0.5"
                    />
                  )}
                </div>
              )
            })}
            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSendMessage}
            className="p-3.5 sm:p-4 border-t border-gray-100 flex items-center gap-2.5 bg-white shrink-0"
          >
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer shrink-0"
              title="Attach file"
            >
              <Paperclip size={18} />
            </button>
            <button
              type="button"
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer shrink-0"
              title="Emoji"
            >
              <Smiley size={18} />
            </button>

            <input
              type="text"
              placeholder={`Type a message to ${groupName}...`}
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              className="flex-1 bg-gray-50/80 border border-gray-200/90 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#5B50EC]"
            />

            <button
              type="submit"
              disabled={!messageInput.trim()}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer ${
                messageInput.trim()
                  ? "bg-[#5B50EC] text-white shadow-2xs hover:bg-[#4E43D8]"
                  : "bg-[#C4B5FD]/40 text-white cursor-not-allowed"
              }`}
              title="Send message"
            >
              <PaperPlaneTilt size={16} weight="fill" />
            </button>
          </form>
        </>
      )}

      {activeTab === "Members" && (
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-900">
              {memberCount} Group Members
            </span>
            <span className="text-[11px] font-semibold text-[#5B50EC] bg-[#EDE9FE] px-2.5 py-0.5 rounded-full">
              {adminCount} Admins
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {GROUP_MEMBERS_LIST.map((member) => (
              <div
                key={member.id}
                className="p-3 rounded-2xl border border-gray-100 bg-white hover:bg-gray-50/60 transition-colors flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-10 h-10 rounded-full object-cover ring-1 ring-gray-200 shrink-0"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/images/alexander.png"
                    }}
                  />
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-gray-900 truncate">
                      {member.name}
                    </h5>
                    <p className="text-[11px] text-gray-400 truncate mt-0.5">
                      {member.designation}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md shrink-0 ${
                    member.role === "Admin"
                      ? "bg-[#EDE9FE] text-[#6D28D9]"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Shared Files" && (
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-5 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100">
            <span className="text-xs font-bold text-gray-900">
              Shared Documents ({GROUP_FILES_LIST.length})
            </span>
            <span className="text-[11px] font-semibold text-gray-500">
              All attachments
            </span>
          </div>

          <div className="space-y-2.5">
            {GROUP_FILES_LIST.map((file) => (
              <div
                key={file.id}
                className="p-3.5 rounded-2xl border border-gray-100 bg-white hover:bg-gray-50/60 transition-colors flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="bg-red-50 text-red-600 font-bold text-[10px] px-2 py-1 rounded-md shrink-0">
                    {file.ext}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-900 truncate">
                      {file.name}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Shared by {file.sharedBy} &bull; {file.date} &bull;{" "}
                      {file.size}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer shrink-0"
                  title="Download file"
                >
                  <DownloadSimple size={16} weight="bold" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Group Settings" && (
        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-5 space-y-4">
          <div className="p-4 rounded-2xl border border-gray-100 bg-white space-y-3 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Bell size={18} className="text-[#5B50EC]" weight="bold" />
                <div>
                  <h5 className="text-xs font-bold text-gray-900">
                    Chat Notifications
                  </h5>
                  <p className="text-[11px] text-gray-400">
                    Receive alerts when new messages arrive
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-[#5B50EC] rounded accent-[#5B50EC] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  size={18}
                  className="text-[#5B50EC]"
                  weight="bold"
                />
                <div>
                  <h5 className="text-xs font-bold text-gray-900">
                    End-to-End Encryption
                  </h5>
                  <p className="text-[11px] text-gray-400">
                    Messages and attachments are secured
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                Enabled
              </span>
            </div>
          </div>

          <div className="p-4 rounded-2xl border border-rose-100 bg-rose-50/20 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-2.5">
              <Trash size={18} className="text-rose-500" weight="bold" />
              <div>
                <h5 className="text-xs font-bold text-gray-900">
                  Clear Chat History
                </h5>
                <p className="text-[11px] text-gray-400">
                  Remove messages from local storage
                </p>
              </div>
            </div>
            <button
              type="button"
              className="px-3 py-1.5 text-xs font-semibold text-rose-600 border border-rose-200 rounded-xl hover:bg-rose-50 transition-colors cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      <ContactInfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        contact={groupContactForModal}
      />
    </div>
  )
}
