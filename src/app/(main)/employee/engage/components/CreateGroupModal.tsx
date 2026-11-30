"use client"

import React, { useState, useMemo } from "react"
import {
  X,
  UsersThree,
  Image as ImageIcon,
  MagnifyingGlass,
  Plus,
  CaretDown,
  Check,
  ChatCircleDots,
  FileText,
  ShieldCheck,
} from "phosphor-react"

export interface GroupMemberOption {
  id: string
  name: string
  role: string
  avatar: string
}

export interface NewGroupData {
  name: string
  photo?: string
  members: GroupMemberOption[]
  admins: GroupMemberOption[]
  whoCanSend: "Everyone" | "Admins Only"
  whoCanAdd: "Admins Only" | "Everyone"
}

interface CreateGroupModalProps {
  isOpen: boolean
  onClose: () => void
  onCreateGroup: (data: NewGroupData) => void
}

const AVAILABLE_MEMBERS_POOL: GroupMemberOption[] = [
  {
    id: "m-sneha",
    name: "Sneha Rao",
    role: "HR Manager",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-ravi",
    name: "Ravi Kumar",
    role: "Finance Manager",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-anjali",
    name: "Anjali Mehta",
    role: "Product Manager",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-rohan",
    name: "Rohan Gupta",
    role: "Tech Admin",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-alexander",
    name: "Alexander",
    role: "UIUX Designer",
    avatar: "/images/alexander.png",
  },
  {
    id: "m-priya-sharma",
    name: "Priya Sharma",
    role: "Product Designer",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-james",
    name: "James",
    role: "Engineering Lead",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
]

const INITIAL_SELECTED_MEMBERS: GroupMemberOption[] = [
  {
    id: "m-priya-shah",
    name: "Priya Shah",
    role: "HR Manager",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-meera",
    name: "Meera Das",
    role: "Team Lead",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-arjun",
    name: "Arjun Verma",
    role: "Backend Lead",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
  },
]

export default function CreateGroupModal({
  isOpen,
  onClose,
  onCreateGroup,
}: CreateGroupModalProps) {
  const [groupName, setGroupName] = useState("")
  const [searchMemberQuery, setSearchMemberQuery] = useState("")
  const [selectedMembers, setSelectedMembers] = useState<GroupMemberOption[]>(
    INITIAL_SELECTED_MEMBERS
  )
  const [selectedAdmins, setSelectedAdmins] = useState<GroupMemberOption[]>([
    INITIAL_SELECTED_MEMBERS[0],
    INITIAL_SELECTED_MEMBERS[2],
  ])
  const [isAdminDropdownOpen, setIsAdminDropdownOpen] = useState(false)
  const [whoCanSend, setWhoCanSend] = useState<"Everyone" | "Admins Only">("Everyone")
  const [whoCanAdd, setWhoCanAdd] = useState<"Admins Only" | "Everyone">("Admins Only")

  const [isSuccessStep, setIsSuccessStep] = useState(false)
  const [createdGroupData, setCreatedGroupData] = useState<NewGroupData | null>(null)

  const availableToAdd = useMemo(() => {
    const selectedIds = new Set(selectedMembers.map((m) => m.id))
    return AVAILABLE_MEMBERS_POOL.filter((m) => {
      if (selectedIds.has(m.id)) return false
      if (!searchMemberQuery.trim()) return true
      const q = searchMemberQuery.toLowerCase()
      return m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)
    })
  }, [selectedMembers, searchMemberQuery])

  if (!isOpen) return null

  const handleReset = () => {
    setIsSuccessStep(false)
    setCreatedGroupData(null)
    setGroupName("")
    setSelectedMembers(INITIAL_SELECTED_MEMBERS)
    setSelectedAdmins([INITIAL_SELECTED_MEMBERS[0], INITIAL_SELECTED_MEMBERS[2]])
    onClose()
  }

  const handleAddMember = (member: GroupMemberOption) => {
    setSelectedMembers((prev) => [...prev, member])
  }

  const handleRemoveMember = (memberId: string) => {
    setSelectedMembers((prev) => prev.filter((m) => m.id !== memberId))
    setSelectedAdmins((prev) => prev.filter((m) => m.id !== memberId))
  }

  const handleToggleAdmin = (member: GroupMemberOption) => {
    setSelectedAdmins((prev) => {
      const exists = prev.some((a) => a.id === member.id)
      if (exists) {
        return prev.filter((a) => a.id !== member.id)
      }
      return [...prev, member]
    })
  }

  const handleRemoveAdmin = (memberId: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setSelectedAdmins((prev) => prev.filter((a) => a.id !== memberId))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const name = groupName.trim() || "Product Design Team"
    const data: NewGroupData = {
      name,
      members: selectedMembers,
      admins: selectedAdmins.length ? selectedAdmins : [selectedMembers[0]],
      whoCanSend,
      whoCanAdd,
    }
    setCreatedGroupData(data)
    setIsSuccessStep(true)
  }

  const handleOpenCreatedGroup = () => {
    if (createdGroupData) {
      onCreateGroup(createdGroupData)
    }
    handleReset()
  }

  if (isSuccessStep) {
    const groupDisplayName = createdGroupData?.name || "Product Design Team"
    const membersCount = createdGroupData?.members.length ?? 12
    const adminsCount = createdGroupData?.admins.length ?? 2

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150 select-none"
        onClick={handleReset}
      >
        <div
          className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-[480px] p-6 sm:p-8 relative flex flex-col items-center text-center animate-in zoom-in-95 duration-150"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={handleReset}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-400 hover:text-gray-700 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X size={15} weight="bold" />
          </button>

          <div className="w-56 h-14 rounded-full bg-gradient-to-r from-purple-50 via-indigo-50/80 to-purple-50 flex items-center justify-center mb-5">
            <div className="w-12 h-12 rounded-full bg-[#10B981] text-white flex items-center justify-center shadow-sm ring-4 ring-white">
              <Check size={24} weight="bold" />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
            Group Created Successfully!
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium mt-1.5 mb-5 max-w-[340px]">
            The group has been created and your team can start collaborating now.
          </p>

          <div className="w-full bg-white rounded-2xl border border-gray-200/90 p-4 flex items-center gap-3.5 text-left mb-3 shadow-2xs">
            <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <UsersThree size={24} weight="bold" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-bold text-gray-900 truncate">
                {groupDisplayName}
              </h3>
              <div className="flex items-center gap-3 text-xs text-gray-500 font-medium mt-1">
                <span className="flex items-center gap-1.5">
                  <UsersThree size={13} weight="bold" className="text-[#5B50EC]" />
                  <span>{membersCount} Members</span>
                </span>
                <span className="text-gray-300">|</span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck size={13} weight="bold" className="text-[#5B50EC]" />
                  <span>{adminsCount} Admins</span>
                </span>
              </div>
            </div>
          </div>

          <div className="w-full bg-[#F5F3FF]/70 border border-purple-100/80 rounded-xl py-2 px-3 flex items-center justify-center gap-2 sm:gap-3 text-[11px] font-semibold text-[#5B50EC] mb-6">
            <span className="flex items-center gap-1">
              <ChatCircleDots size={13} weight="bold" />
              <span>Chat Instantly</span>
            </span>
            <span className="text-purple-200">|</span>
            <span className="flex items-center gap-1">
              <FileText size={13} weight="bold" />
              <span>Share Files</span>
            </span>
            <span className="text-purple-200">|</span>
            <span className="flex items-center gap-1">
              <UsersThree size={13} weight="bold" />
              <span>Collaborate with Team</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 w-full">
            <button
              type="button"
              onClick={handleReset}
              className="w-full py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleOpenCreatedGroup}
              className="w-full py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4E43D8] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Open Group
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-[720px] p-5 sm:p-7 relative flex flex-col gap-5 select-none animate-in zoom-in-95 duration-150 max-h-[92vh] overflow-y-auto custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <UsersThree size={22} weight="bold" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-tight">
              Create Group
            </h2>
            <p className="text-xs text-gray-400 font-medium mt-0.5">
              Create a new group conversation.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <div className="rounded-2xl border border-gray-100 p-4 sm:p-5 bg-white shadow-2xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-3">
              Group Details
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Group Name
                </label>
                <input
                  type="text"
                  placeholder="Enter group name (e.g., Finance Updates)"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full bg-gray-50/80 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#5B50EC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Group Photo / Icon
                </label>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-[#C4B5FD] flex items-center justify-center text-[#5B50EC] hover:bg-purple-50 transition-colors cursor-pointer shrink-0">
                    <ImageIcon size={20} weight="regular" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-gray-800 leading-tight">
                      Add group photo
                    </p>
                    <span className="text-[10px] text-gray-400">
                      JPG, PNG (max 2 MB)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 p-4 sm:p-5 bg-white shadow-2xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
              <div className="flex flex-col gap-3 min-w-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  Add Members
                </span>

                <div className="relative">
                  <MagnifyingGlass
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search & add members"
                    value={searchMemberQuery}
                    onChange={(e) => setSearchMemberQuery(e.target.value)}
                    className="w-full bg-gray-50/80 border border-gray-200 rounded-xl pl-8.5 pr-3 py-2 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#5B50EC]"
                  />
                </div>

                <div className="flex flex-col gap-2 max-h-[190px] overflow-y-auto custom-scrollbar pr-1">
                  {availableToAdd.length === 0 ? (
                    <p className="text-xs text-gray-400 py-3 text-center">
                      No members available to add.
                    </p>
                  ) : (
                    availableToAdd.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200 shrink-0"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = "/images/alexander.png"
                            }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-gray-900 truncate">
                              {member.name}
                            </p>
                            <span className="text-[10px] text-gray-400 truncate block">
                              {member.role}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddMember(member)}
                          className="px-2.5 py-1 text-xs font-semibold text-[#5B50EC] bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                        >
                          <Plus size={12} weight="bold" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 min-w-0 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-5">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  Selected Members ({selectedMembers.length})
                </span>

                <div className="flex flex-col gap-2 max-h-[225px] overflow-y-auto custom-scrollbar pr-1">
                  {selectedMembers.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-xl bg-purple-50/40 border border-purple-100/60"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={member.avatar}
                          alt={member.name}
                          className="w-7 h-7 rounded-full object-cover ring-1 ring-purple-200 shrink-0"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = "/images/alexander.png"
                          }}
                        />
                        <span className="text-xs font-bold text-gray-900 truncate">
                          {member.name}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id)}
                        className="p-1 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer rounded"
                        title="Remove member"
                      >
                        <X size={13} weight="bold" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 p-4 sm:p-5 bg-white shadow-2xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2.5">
              Group Admins
            </span>

            <div className="relative">
              <div
                onClick={() => setIsAdminDropdownOpen((prev) => !prev)}
                className="w-full min-h-[42px] bg-gray-50/80 border border-gray-200 rounded-xl p-2 flex items-center justify-between gap-2 flex-wrap cursor-pointer"
              >
                <div className="flex items-center gap-1.5 flex-wrap">
                  {selectedAdmins.map((admin) => (
                    <span
                      key={admin.id}
                      className="bg-white border border-gray-200/90 rounded-lg px-2 py-1 text-xs font-medium text-gray-800 flex items-center gap-1.5 shadow-2xs"
                    >
                      <img
                        src={admin.avatar}
                        alt={admin.name}
                        className="w-4 h-4 rounded-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/images/alexander.png"
                        }}
                      />
                      <span>{admin.name}</span>
                      <button
                        type="button"
                        onClick={(e) => handleRemoveAdmin(admin.id, e)}
                        className="text-gray-400 hover:text-gray-700 p-0.5 cursor-pointer"
                      >
                        <X size={11} weight="bold" />
                      </button>
                    </span>
                  ))}
                  <span className="text-xs text-gray-400 px-1">
                    Select Group Admin(s)
                  </span>
                </div>
                <CaretDown size={14} className="text-gray-400 shrink-0" />
              </div>

              {isAdminDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg p-2 z-20 max-h-40 overflow-y-auto custom-scrollbar">
                  {selectedMembers.map((member) => {
                    const isSelected = selectedAdmins.some((a) => a.id === member.id)
                    return (
                      <div
                        key={member.id}
                        onClick={() => handleToggleAdmin(member)}
                        className={`flex items-center justify-between p-2 rounded-lg cursor-pointer text-xs font-medium ${
                          isSelected
                            ? "bg-purple-50 text-[#5B50EC]"
                            : "hover:bg-gray-50 text-gray-700"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-5 h-5 rounded-full object-cover"
                          />
                          <span>{member.name}</span>
                        </div>
                        {isSelected && (
                          <span className="text-[10px] font-bold">Admin</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-100 p-4 sm:p-5 bg-white shadow-2xs">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-3">
              Group Settings
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50">
                <span className="text-xs font-bold text-gray-800 block mb-2.5">
                  Who can send messages
                </span>
                <div className="flex items-center gap-4 text-xs font-medium text-gray-700">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanSend"
                      value="Everyone"
                      checked={whoCanSend === "Everyone"}
                      onChange={() => setWhoCanSend("Everyone")}
                      className="accent-[#5B50EC]"
                    />
                    <span>Everyone</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanSend"
                      value="Admins Only"
                      checked={whoCanSend === "Admins Only"}
                      onChange={() => setWhoCanSend("Admins Only")}
                      className="accent-[#5B50EC]"
                    />
                    <span>Admins Only</span>
                  </label>
                </div>
              </div>

              <div className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50">
                <span className="text-xs font-bold text-gray-800 block mb-2.5">
                  Who can add members
                </span>
                <div className="flex items-center gap-4 text-xs font-medium text-gray-700">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanAdd"
                      value="Admins Only"
                      checked={whoCanAdd === "Admins Only"}
                      onChange={() => setWhoCanAdd("Admins Only")}
                      className="accent-[#5B50EC]"
                    />
                    <span>Admins Only</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="whoCanAdd"
                      value="Everyone"
                      checked={whoCanAdd === "Everyone"}
                      onChange={() => setWhoCanAdd("Everyone")}
                      className="accent-[#5B50EC]"
                    />
                    <span>Everyone</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4E43D8] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
