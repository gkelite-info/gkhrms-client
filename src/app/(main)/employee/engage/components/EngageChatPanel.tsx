"use client"

import React, { useState, useMemo } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { MagnifyingGlass, X, Plus, UsersThree } from "phosphor-react"
import CreateGroupModal, { NewGroupData } from "./CreateGroupModal"

export interface ChatContact {
  id: string
  name: string
  avatar: string
  lastMessage: string
  time: string
  unreadCount?: number
  isOnline?: boolean
  role?: string
  department?: string
  team?: string
  employeeId?: string
  email?: string
  phone?: string
  reportingTo?: string
  isGroup?: boolean
  memberCount?: number
  adminCount?: number
}

export interface ChatMessage {
  id: string
  sender: "me" | "them"
  text: string
  time: string
}

export const initialContacts: ChatContact[] = [
  {
    id: "g-product-design",
    name: "Product Design Team",
    avatar: "",
    lastMessage: "Sneha Rao: The flow looks good. I've added a few comments...",
    time: "10:45 AM",
    isOnline: true,
    isGroup: true,
    memberCount: 12,
    adminCount: 2,
    role: "12 Members",
    department: "Design & UX",
    team: "Product Design Team",
  },
  {
    id: "c1",
    name: "Alexander",
    avatar: "/images/alexander.png",
    lastMessage: "Sure, I'll take care of it",
    time: "9:43 AM",
    isOnline: true,
    role: "UIUX Designer",
    department: "Design & UX",
    team: "Product Experience Team",
    employeeId: "154356",
    email: "alexander@gmail.com",
    phone: "909890978",
    reportingTo: "Rajiv Sharma",
  },
  {
    id: "c2",
    name: "Priya Sharma",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    lastMessage: "Can we meet tomorrow",
    time: "9:43 AM",
    isOnline: true,
    role: "Product Designer",
    department: "Human Resources (HR)",
    team: "People Operations Team",
    employeeId: "154357",
    email: "priya.sharma@gmail.com",
    phone: "987654321",
    reportingTo: "Sarah Johnson",
  },
  {
    id: "c3",
    name: "James",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    lastMessage: "Yes, i will join meeting",
    time: "9:43 AM",
    isOnline: false,
    role: "Engineering Lead",
    department: "Engineering",
    team: "Backend Systems Team",
    employeeId: "154358",
    email: "james@gmail.com",
    phone: "912345678",
    reportingTo: "Vikram Reddy",
  },
  {
    id: "c4",
    name: "Emily Davis",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    lastMessage: "Thank You",
    time: "9:43 AM",
    isOnline: true,
    role: "HR Specialist",
    department: "Human Resources (HR)",
    team: "Employee Relations",
    employeeId: "154359",
    email: "emily.davis@gmail.com",
    phone: "984512345",
    reportingTo: "Michael Smith",
  },
  {
    id: "c5",
    name: "John Martin",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
    lastMessage: "All good, Let me know",
    time: "9:43 AM",
    isOnline: false,
    role: "UIUX Designer",
    department: "Design & UX",
    team: "Core Interface Team",
    employeeId: "154360",
    email: "john.martin@gmail.com",
    phone: "909890978",
    reportingTo: "James",
  },
  {
    id: "c6",
    name: "Ravi Patel",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
    lastMessage: "Sure, I'll take care of it",
    time: "9:43 AM",
    isOnline: true,
    role: "Full Stack Dev",
    department: "Engineering",
    team: "Core Platform",
    employeeId: "154361",
    email: "ravi.patel@gmail.com",
    phone: "976543210",
    reportingTo: "Priya Sharma",
  },
  {
    id: "c7",
    name: "Michael",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    lastMessage: "Got it , Thanks",
    time: "9:43 AM",
    isOnline: false,
    role: "Frontend Dev",
    department: "Engineering",
    team: "Frontend Experience Team",
    employeeId: "154362",
    email: "michael@gmail.com",
    phone: "965432109",
    reportingTo: "James",
  },
  {
    id: "c8",
    name: "Riya",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    lastMessage: "Sure, I'll take care of it",
    time: "9:43 AM",
    isOnline: true,
    role: "QA Analyst",
    department: "Quality Assurance",
    team: "Testing & Automation",
    employeeId: "154363",
    email: "riya@gmail.com",
    phone: "954321098",
    reportingTo: "Emily Davis",
  },
]

export default function EngageChatPanel() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const chatParam = searchParams?.get("chat")
  const groupParam = searchParams?.get("group")

  const [contacts, setContacts] = useState<ChatContact[]>(initialContacts)
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearch, setShowSearch] = useState(false)
  const [isCreateGroupOpen, setIsCreateGroupOpen] = useState(false)

  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) return contacts
    const q = searchQuery.toLowerCase()
    return contacts.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q)
    )
  }, [contacts, searchQuery])

  const handleOpenChat = (contact?: ChatContact) => {
    const params = new URLSearchParams(
      searchParams ? Array.from(searchParams.entries()) : []
    )
    if (contact?.isGroup) {
      params.set("chat", contact.id || "g-product-design")
      params.set("view", "chat")
      params.delete("group")
      params.delete("profile")
    } else {
      params.set("chat", contact ? contact.id : "c1")
      params.set("view", "chat")
      params.delete("group")
      params.delete("profile")
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const handleOpenProfileModal = (
    contact: ChatContact,
    e?: React.MouseEvent
  ) => {
    e?.stopPropagation()
    if (contact.isGroup) {
      handleOpenChat(contact)
      return
    }
    const params = new URLSearchParams(
      searchParams ? Array.from(searchParams.entries()) : []
    )
    params.set("profile", contact.id)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const handleCreateGroup = (data: NewGroupData) => {
    const newGroupContact: ChatContact = {
      id: `g-${Date.now()}`,
      name: data.name,
      avatar: "",
      lastMessage: "Group created",
      time: "Just now",
      isOnline: true,
      isGroup: true,
      memberCount: data.members.length,
      adminCount: data.admins.length,
      role: `${data.members.length} Members`,
    }

    setContacts((prev) => [newGroupContact, ...prev])

    const params = new URLSearchParams(
      searchParams ? Array.from(searchParams.entries()) : []
    )
    params.set("chat", "g-product-design")
    params.set("view", "chat")
    params.delete("group")
    params.delete("profile")
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  return (
    <>
      <div className="relative z-30 bg-white rounded-2xl shadow-xs border border-gray-100/60 flex flex-col w-full h-[520px] xl:h-full min-h-0 overflow-hidden select-none">
        <div className="flex items-center justify-between px-3.5 sm:px-4 py-3 sm:py-3.5 border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowSearch((prev) => !prev)
                if (showSearch) setSearchQuery("")
              }}
              className="text-gray-500 hover:text-[#5B50EC] transition-colors cursor-pointer p-1 rounded-lg hover:bg-gray-100/70"
              aria-label="Search chats"
              title="Search chats"
            >
              <MagnifyingGlass size={17} weight="bold" />
            </button>
            <h2
              onClick={() => handleOpenChat()}
              className="text-base sm:text-lg font-bold text-[#1F2937] tracking-tight cursor-pointer hover:text-[#5B50EC] transition-colors"
              title="Chat"
            >
              Chat
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateGroupOpen(true)}
            className="bg-[#5B50EC] hover:bg-[#4E43D8] text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            title="Create New Group"
          >
            <Plus size={13} weight="bold" />
            <span>Create Group</span>
          </button>
        </div>

        {showSearch && (
          <div className="px-3.5 sm:px-4 py-2 bg-gray-50/70 border-b border-gray-100 flex items-center gap-2 animate-in fade-in duration-100">
            <MagnifyingGlass
              size={15}
              weight="bold"
              className="text-gray-400 shrink-0"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="bg-transparent text-xs w-full text-gray-800 placeholder:text-gray-400 focus:outline-none"
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-gray-400 hover:text-gray-600 p-0.5 cursor-pointer"
              >
                <X size={13} weight="bold" />
              </button>
            )}
          </div>
        )}

        <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-gray-50 custom-scrollbar pb-3">
          {filteredContacts.map((contact) => {
            const isSelected = contact.isGroup
              ? groupParam === contact.name
              : chatParam === contact.id
            return (
              <div
                key={contact.id}
                onClick={() => handleOpenChat(contact)}
                className={`flex items-center gap-3 px-3.5 sm:px-4 py-2.5 sm:py-3 transition-colors cursor-pointer group ${
                  isSelected ? "bg-purple-50/70" : "hover:bg-gray-50/80"
                }`}
              >
                <div
                  onClick={(e) => handleOpenProfileModal(contact, e)}
                  className="relative shrink-0 cursor-pointer rounded-full hover:ring-2 hover:ring-[#5B50EC]/40 transition-all"
                  title={
                    contact.isGroup
                      ? `Open ${contact.name}`
                      : `View ${contact.name}'s profile`
                  }
                >
                  {contact.isGroup ? (
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center ring-1 ring-purple-200 shrink-0">
                      <UsersThree size={18} weight="bold" />
                    </div>
                  ) : (
                    <img
                      src={contact.avatar}
                      alt={contact.name}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-1 ring-gray-100"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = "/images/alexander.png"
                      }}
                    />
                  )}
                  {contact.isOnline && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-0.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h4 className="text-xs sm:text-sm font-bold text-[#1F2937] truncate">
                        {contact.name}
                      </h4>
                      {contact.isGroup && (
                        <span className="bg-[#EDE9FE] text-[#6D28D9] text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0">
                          Group
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] sm:text-xs text-gray-400 font-medium shrink-0">
                      {contact.time}
                    </span>
                  </div>
                  <p className="text-[11px] sm:text-xs text-gray-600 truncate font-normal">
                    {contact.lastMessage}
                  </p>
                </div>
              </div>
            )
          })}

          {filteredContacts.length === 0 && (
            <div className="p-8 text-center text-xs text-gray-400">
              No conversations found.
            </div>
          )}
        </div>
      </div>

      <CreateGroupModal
        isOpen={isCreateGroupOpen}
        onClose={() => setIsCreateGroupOpen(false)}
        onCreateGroup={handleCreateGroup}
      />
    </>
  )
}
