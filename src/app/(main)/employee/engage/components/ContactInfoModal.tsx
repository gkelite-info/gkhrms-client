"use client"

import React, { useState, useMemo } from "react"
import {
  X,
  User,
  IdentificationBadge,
  BookmarkSimple,
  Buildings,
  ArrowsClockwise,
  Image,
  FileText,
  Link as LinkIcon,
  DownloadSimple,
  ArrowSquareOut,
  UsersThree,
  MagnifyingGlass,
  ShieldCheck,
} from "phosphor-react"
import { ConversationContact } from "./EngageGroupChatView"

export interface ContactInfoModalProps {
  isOpen: boolean
  onClose: () => void
  contact: ConversationContact | null
}

export const DEFAULT_GROUP_MEMBERS = [
  {
    id: "gm-1",
    name: "Priya Shah",
    role: "Admin",
    designation: "Lead Product Designer",
    email: "priya.shah@company.com",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-2",
    name: "Rohan Malhotra",
    role: "Admin",
    designation: "UI Architect",
    email: "rohan.malhotra@company.com",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-3",
    name: "Sneha Rao",
    role: "Member",
    designation: "HR Manager",
    email: "sneha.rao@company.com",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-4",
    name: "Ravi Kumar",
    role: "Member",
    designation: "Finance Manager",
    email: "ravi.kumar@company.com",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    isOnline: false,
  },
  {
    id: "gm-5",
    name: "Anjali Mehta",
    role: "Member",
    designation: "Product Manager",
    email: "anjali.mehta@company.com",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-6",
    name: "Rohan Gupta",
    role: "Member",
    designation: "Tech Admin",
    email: "rohan.gupta@company.com",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    isOnline: false,
  },
  {
    id: "gm-7",
    name: "Meera Das",
    role: "Member",
    designation: "Team Lead",
    email: "meera.das@company.com",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-8",
    name: "Alexander",
    role: "Member",
    designation: "UIUX Designer",
    email: "alexander@company.com",
    avatar: "/images/alexander.png",
    isOnline: true,
  },
  {
    id: "gm-9",
    name: "Priya Sharma",
    role: "Member",
    designation: "Product Designer",
    email: "priya.sharma@company.com",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-10",
    name: "James",
    role: "Member",
    designation: "Engineering Lead",
    email: "james@company.com",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    isOnline: false,
  },
  {
    id: "gm-11",
    name: "Emily Davis",
    role: "Member",
    designation: "HR Specialist",
    email: "emily.davis@company.com",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
  {
    id: "gm-12",
    name: "Arjun Verma",
    role: "Member",
    designation: "Backend Lead",
    email: "arjun.verma@company.com",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
    isOnline: true,
  },
]

const MEDIA_GALLERY = [
  {
    id: "m-1",
    url: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&auto=format&fit=crop&q=80",
    alt: "Gym training barbell deadlift",
  },
  {
    id: "m-2",
    url: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&auto=format&fit=crop&q=80",
    alt: "Squat workout coaching",
  },
  {
    id: "m-3",
    url: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&auto=format&fit=crop&q=80",
    alt: "Spin cycle group class",
  },
  {
    id: "m-4",
    url: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=400&auto=format&fit=crop&q=80",
    alt: "Dumbbells fitness weights",
  },
  {
    id: "m-5",
    url: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&auto=format&fit=crop&q=80",
    alt: "Group kettlebell fitness training",
  },
  {
    id: "m-6",
    url: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&auto=format&fit=crop&q=80",
    alt: "Outdoor track athletic running",
  },
]

const DOCS_LIST = [
  {
    id: "d-1",
    name: "Q2_Hiring_Plan_v1.3.pdf",
    size: "2.8 MB",
    date: "Today, 10:45 AM",
    ext: "PDF",
  },
  {
    id: "d-2",
    name: "Design_Tokens_v2.0.pdf",
    size: "4.5 MB",
    date: "Yesterday, 4:20 PM",
    ext: "PDF",
  },
  {
    id: "d-3",
    name: "Team_Performance_Summary.xlsx",
    size: "1.2 MB",
    date: "Jan 24, 2:15 PM",
    ext: "XLSX",
  },
  {
    id: "d-4",
    name: "Architecture_Diagram_v3.pdf",
    size: "3.1 MB",
    date: "Jan 22, 11:30 AM",
    ext: "PDF",
  },
  {
    id: "d-5",
    name: "Employee_Handbook_2026.pdf",
    size: "5.0 MB",
    date: "Jan 18, 9:00 AM",
    ext: "PDF",
  },
  {
    id: "d-6",
    name: "Budget_Allocations_Q3.pdf",
    size: "1.8 MB",
    date: "Jan 15, 3:45 PM",
    ext: "PDF",
  },
]

const LINKS_LIST = [
  {
    id: "l-1",
    title: "Figma Workspace",
    url: "https://figma.com/@gkhrms-design",
    category: "Design System",
  },
  {
    id: "l-2",
    title: "GK Gym Life Jira Board",
    url: "https://jira.internal/gk-gym-life",
    category: "Project Tracking",
  },
  {
    id: "l-3",
    title: "GitHub Repository",
    url: "https://github.com/gkhrms/employee-portal",
    category: "Source Code",
  },
]

export default function ContactInfoModal({
  isOpen,
  onClose,
  contact,
}: ContactInfoModalProps) {
  const [activeMediaTab, setActiveMediaTab] = useState<
    "members" | "media" | "docs" | "links"
  >("members")
  const [memberSearchQuery, setMemberSearchQuery] = useState("")

  const filteredMembers = useMemo(() => {
    if (!memberSearchQuery.trim()) return DEFAULT_GROUP_MEMBERS
    const q = memberSearchQuery.toLowerCase()
    return DEFAULT_GROUP_MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.designation.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q)
    )
  }, [memberSearchQuery])

  if (!isOpen || !contact) return null

  const isGroup = Boolean(contact.isGroup)
  const displayName = contact.name || "Aisha Khan"
  const displayRole = contact.role || "Team Lead"
  const displayTeam = contact.team || "GK Gym Life"
  const displayDepartment = contact.department || "Product & Engineering"
  const displayReporting = contact.reportingTo || "Ravi Kumar"
  const displayStatus =
    contact.lastMessage || "The Q3 budget summary has been shared."

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-[760px] p-5 sm:p-7 relative flex flex-col gap-4.5 select-none animate-in zoom-in-95 duration-150 max-h-[92vh] overflow-y-auto custom-scrollbar"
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

        <div className="pr-10">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
            {isGroup ? "Group info" : "Contact info"}
          </h2>
          <p className="text-xs text-gray-400 font-medium mt-1 truncate">
            {displayStatus}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[290px_1fr] gap-4 sm:gap-5 items-start">
          <div className="flex flex-col gap-3 min-w-0">
            <div className="rounded-2xl border border-gray-100 p-3.5 flex items-center gap-3 bg-white shadow-2xs">
              <div className="relative shrink-0">
                {isGroup ? (
                  <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                    <UsersThree size={24} weight="bold" />
                  </div>
                ) : (
                  <img
                    src={contact.avatar}
                    alt={displayName}
                    className="w-12 h-12 rounded-full object-cover ring-1 ring-gray-100"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/images/alexander.png"
                    }}
                  />
                )}
                {contact.isOnline && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white" />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate">
                  {displayName}
                </h3>
                <span className="inline-block mt-1 bg-[#EDE9FE] text-[#6D28D9] text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md w-fit">
                  {isGroup ? "Group" : displayRole}
                </span>
                <p className="text-xs text-gray-500 font-medium mt-1 truncate">
                  {isGroup ? "12 Members • 2 Admins" : displayTeam}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200/80 p-4 bg-white shadow-2xs overflow-x-auto custom-scrollbar">
              <div className="min-w-max flex flex-col gap-4">
                <div className="flex items-center justify-between gap-6 whitespace-nowrap">
                  <div className="flex items-center gap-2.5 text-gray-500 text-xs sm:text-sm font-medium shrink-0">
                    <User size={18} weight="regular" className="shrink-0 text-gray-400" />
                    <span>{isGroup ? "Group Name" : "Name"}</span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                    {displayName}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-6 whitespace-nowrap">
                  <div className="flex items-center gap-2.5 text-gray-500 text-xs sm:text-sm font-medium shrink-0">
                    <IdentificationBadge
                      size={18}
                      weight="regular"
                      className="shrink-0 text-gray-400"
                    />
                    <span>{isGroup ? "Total Members" : "Role"}</span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                    {isGroup ? "12 Members" : displayRole}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-6 whitespace-nowrap">
                  <div className="flex items-center gap-2.5 text-gray-500 text-xs sm:text-sm font-medium shrink-0">
                    <BookmarkSimple
                      size={18}
                      weight="regular"
                      className="shrink-0 text-gray-400"
                    />
                    <span>Team / Project</span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap truncate max-w-[170px]">
                    {displayTeam}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-6 whitespace-nowrap">
                  <div className="flex items-center gap-2.5 text-gray-500 text-xs sm:text-sm font-medium shrink-0">
                    <Buildings size={18} weight="regular" className="shrink-0 text-gray-400" />
                    <span>Department</span>
                  </div>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 whitespace-nowrap">
                    {displayDepartment}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-6 whitespace-nowrap">
                  <div className="flex items-center gap-2.5 text-gray-500 text-xs sm:text-sm font-medium shrink-0 pt-0.5">
                    <ArrowsClockwise
                      size={18}
                      weight="regular"
                      className="shrink-0 text-gray-400"
                    />
                    <span>{isGroup ? "Group Admins" : "Reporting To"}</span>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <div className="text-xs sm:text-sm font-bold text-gray-900">
                      {isGroup ? "Priya, Rohan" : displayReporting}
                    </div>
                    <div className="text-[11px] text-gray-400 font-normal">
                      {isGroup ? "(2 Admins)" : "(Manager)"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-0">
            <div className="bg-gray-100/90 p-1 rounded-2xl flex items-center justify-between gap-1 shrink-0 overflow-x-auto custom-scrollbar">
              <button
                type="button"
                onClick={() => setActiveMediaTab("members")}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeMediaTab === "members"
                    ? "bg-white text-[#5B50EC] shadow-2xs font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <UsersThree
                  size={15}
                  weight={activeMediaTab === "members" ? "bold" : "regular"}
                />
                <span>Members (12)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMediaTab("media")}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeMediaTab === "media"
                    ? "bg-white text-[#5B50EC] shadow-2xs font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <Image
                  size={15}
                  weight={activeMediaTab === "media" ? "bold" : "regular"}
                />
                <span>Media (6)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMediaTab("docs")}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeMediaTab === "docs"
                    ? "bg-white text-[#5B50EC] shadow-2xs font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <FileText
                  size={15}
                  weight={activeMediaTab === "docs" ? "bold" : "regular"}
                />
                <span>Docs (8)</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMediaTab("links")}
                className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  activeMediaTab === "links"
                    ? "bg-white text-[#5B50EC] shadow-2xs font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <LinkIcon
                  size={15}
                  weight={activeMediaTab === "links" ? "bold" : "regular"}
                />
                <span>Links (3)</span>
              </button>
            </div>

            {activeMediaTab === "members" && (
              <div className="flex flex-col gap-2.5">
                <div className="relative">
                  <MagnifyingGlass
                    size={13}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={memberSearchQuery}
                    onChange={(e) => setMemberSearchQuery(e.target.value)}
                    placeholder="Search group members..."
                    className="w-full bg-gray-50 border border-gray-200/90 rounded-xl pl-8 pr-3 py-1.5 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#5B50EC]"
                  />
                </div>

                <div className="flex flex-col gap-2 overflow-y-auto custom-scrollbar pr-1 max-h-[290px]">
                  {filteredMembers.map((member) => (
                    <div
                      key={member.id}
                      className="p-2.5 rounded-xl border border-gray-100 bg-white hover:bg-purple-50/40 transition-colors flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="relative shrink-0">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-100"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = "/images/alexander.png"
                            }}
                          />
                          {member.isOnline && (
                            <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full ring-1 ring-white" />
                          )}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <p className="text-xs font-bold text-gray-900 truncate">
                              {member.name}
                            </p>
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.2 rounded shrink-0 ${
                                member.role === "Admin"
                                  ? "bg-[#EDE9FE] text-[#5B50EC]"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {member.role}
                            </span>
                          </div>
                          <span className="text-[10px] text-gray-400 truncate block">
                            {member.designation} &bull; {member.email}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeMediaTab === "media" && (
              <div className="grid grid-cols-3 gap-2.5">
                {MEDIA_GALLERY.map((img) => (
                  <div
                    key={img.id}
                    className="relative aspect-square rounded-2xl overflow-hidden shadow-2xs group cursor-pointer bg-gray-100"
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </div>
                ))}
              </div>
            )}

            {activeMediaTab === "docs" && (
              <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                {DOCS_LIST.map((doc) => (
                  <div
                    key={doc.id}
                    className="p-3 rounded-2xl border border-gray-100 bg-white hover:bg-gray-50/60 transition-colors flex items-center justify-between gap-3 shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="bg-red-50 text-red-600 font-bold text-[10px] px-2 py-1 rounded-md shrink-0">
                        {doc.ext}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">
                          {doc.name}
                        </p>
                        <span className="text-[11px] text-gray-400">
                          {doc.size} &bull; {doc.date}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer shrink-0"
                      title="Download file"
                    >
                      <DownloadSimple size={16} weight="bold" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeMediaTab === "links" && (
              <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
                {LINKS_LIST.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl border border-gray-100 bg-white hover:bg-gray-50/60 transition-colors flex items-center justify-between gap-3 shadow-2xs block"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-xl bg-purple-50 text-[#5B50EC] flex items-center justify-center shrink-0">
                        <LinkIcon size={16} weight="bold" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">
                          {link.title}
                        </p>
                        <span className="text-[11px] text-gray-400 truncate block">
                          {link.url}
                        </span>
                      </div>
                    </div>
                    <ArrowSquareOut
                      size={15}
                      className="text-gray-400 shrink-0"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
