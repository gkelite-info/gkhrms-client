"use client"

import React, { useEffect, useState } from "react"
import {
  X,
  PencilSimple,
  Warning,
  Stack,
  TreeStructure,
  UsersThree,
  CalendarBlank,
  Trash,
  Plus,
  CaretDown,
} from "phosphor-react"

export interface TeamStructureMember {
  id: string
  name: string
  role: "Project Manager" | "Manager" | "Team Lead" | "Employee"
  avatar: string
}

export interface SavedStructureItem {
  id: string
  name: string
  structureName: string
  membersCount: number
  createdAt: string
  updatedAt: string
  members?: TeamStructureMember[]
}

const DEFAULT_STRUCTURE_MEMBERS: TeamStructureMember[] = [
  {
    id: "esm-1",
    name: "Rizwan Ahmed",
    role: "Project Manager",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "esm-2",
    name: "Ayesha Rahman",
    role: "Manager",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "esm-3",
    name: "Arif Hossain",
    role: "Manager",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "esm-4",
    name: "Nisha Kapoor",
    role: "Team Lead",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "esm-5",
    name: "Megha Sen",
    role: "Team Lead",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
  },
]

const AVAILABLE_MEMBERS_TO_ADD: Omit<TeamStructureMember, "id" | "role">[] = [
  {
    name: "Salman Ali",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
  },
  {
    name: "Tanvir Hasan",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
  },
  {
    name: "Sneha Rao",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    name: "Priya Shah",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
]

const ROLE_OPTIONS: TeamStructureMember["role"][] = [
  "Project Manager",
  "Manager",
  "Team Lead",
  "Employee",
]

interface EditTeamStructureModalProps {
  item: SavedStructureItem | null
  onClose: () => void
  onSave: (updated: SavedStructureItem) => void
}

export function EditTeamStructureModal({
  item,
  onClose,
  onSave,
}: EditTeamStructureModalProps) {
  const [name, setName] = useState("")
  const [structureName, setStructureName] = useState("")
  const [membersCount, setMembersCount] = useState("0")
  const [createdAt, setCreatedAt] = useState("")
  const [members, setMembers] = useState<TeamStructureMember[]>([])
  const [newMemberName, setNewMemberName] = useState(
    AVAILABLE_MEMBERS_TO_ADD[0].name
  )
  const [newMemberRole, setNewMemberRole] =
    useState<TeamStructureMember["role"]>("Employee")

  useEffect(() => {
    if (!item) return
    setName(item.name)
    setStructureName(item.structureName)
    setMembersCount(String(item.membersCount))
    setCreatedAt(item.createdAt)
    setMembers(item.members ?? DEFAULT_STRUCTURE_MEMBERS)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  const handleAddMember = () => {
    const template =
      AVAILABLE_MEMBERS_TO_ADD.find((m) => m.name === newMemberName) ??
      AVAILABLE_MEMBERS_TO_ADD[0]
    setMembers((prev) => [
      ...prev,
      {
        id: `esm-${Date.now()}`,
        name: template.name,
        role: newMemberRole,
        avatar: template.avatar,
      },
    ])
    setMembersCount((prev) => String((Number(prev) || 0) + 1))
  }

  const handleMemberRoleChange = (
    id: string,
    role: TeamStructureMember["role"]
  ) => {
    setMembers((prev) =>
      prev.map((member) => (member.id === id ? { ...member, role } : member))
    )
  }

  const handleRemoveMember = (id: string) => {
    setMembers((prev) => prev.filter((member) => member.id !== id))
    setMembersCount((prev) => String(Math.max(1, (Number(prev) || 1) - 1)))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!name.trim() || !structureName.trim()) return

    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })

    onSave({
      ...item,
      name: name.trim(),
      structureName: structureName.trim(),
      membersCount: Math.max(1, Number(membersCount) || members.length || 1),
      createdAt: createdAt.trim() || item.createdAt,
      updatedAt: today,
      members,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl max-h-[84vh] bg-white rounded-3xl border border-gray-100 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 pt-5 pb-3">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <PencilSimple size={19} weight="bold" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
                Edit
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Update the details and members for this team structure.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit modal"
            className="w-8 h-8 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-4 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Team Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Structure Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={structureName}
                onChange={(e) => setStructureName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Members Count <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <UsersThree
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type="number"
                  min={1}
                  value={membersCount}
                  onChange={(e) => setMembersCount(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Created Date <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <CalendarBlank
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={createdAt}
                  onChange={(e) => setCreatedAt(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
                <UsersThree
                  size={15}
                  weight="bold"
                  className="text-[#5B50EC]"
                />
                <span>Team Members ({members.length})</span>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <div className="relative flex-1 min-w-[160px]">
                <select
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  className="w-full appearance-none px-3 py-2 pr-8 rounded-xl border border-gray-200 bg-gray-50/40 text-xs text-gray-800 font-medium focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  {AVAILABLE_MEMBERS_TO_ADD.map((candidate) => (
                    <option key={candidate.name} value={candidate.name}>
                      {candidate.name}
                    </option>
                  ))}
                </select>
                <CaretDown
                  size={12}
                  weight="bold"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>

              <div className="relative w-36 shrink-0">
                <select
                  value={newMemberRole}
                  onChange={(e) =>
                    setNewMemberRole(
                      e.target.value as TeamStructureMember["role"]
                    )
                  }
                  className="w-full appearance-none px-3 py-2 pr-8 rounded-xl border border-gray-200 bg-gray-50/40 text-xs text-gray-800 font-medium focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  {ROLE_OPTIONS.map((roleOpt) => (
                    <option key={roleOpt} value={roleOpt}>
                      {roleOpt}
                    </option>
                  ))}
                </select>
                <CaretDown
                  size={12}
                  weight="bold"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>

              <button
                type="button"
                onClick={handleAddMember}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#5B50EC]/30 bg-[#F3F1FE] text-[#5B50EC] hover:bg-[#EAE6FD] text-xs font-semibold shrink-0 cursor-pointer"
              >
                <Plus size={13} weight="bold" />
                <span>Add</span>
              </button>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {members.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-200 py-4 text-center text-xs text-gray-400">
                  No members in this team structure.
                </div>
              ) : (
                members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl border border-gray-100 bg-white"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-7 h-7 rounded-full object-cover border border-gray-200 shrink-0"
                      />
                      <span className="text-xs font-semibold text-gray-900 truncate">
                        {member.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="relative">
                        <select
                          value={member.role}
                          onChange={(e) =>
                            handleMemberRoleChange(
                              member.id,
                              e.target.value as TeamStructureMember["role"]
                            )
                          }
                          className="appearance-none px-2.5 py-1 pr-6 rounded-lg border border-gray-200 bg-gray-50/50 text-[11px] font-medium text-gray-700 focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                        >
                          {ROLE_OPTIONS.map((roleOpt) => (
                            <option key={roleOpt} value={roleOpt}>
                              {roleOpt}
                            </option>
                          ))}
                        </select>
                        <CaretDown
                          size={10}
                          weight="bold"
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveMember(member.id)}
                        aria-label={`Remove ${member.name}`}
                        className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Trash size={14} weight="bold" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 px-6 py-3.5 border-t border-gray-100 flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-xs font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold shadow-xs cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}

interface DeleteTeamStructureModalProps {
  item: SavedStructureItem | null
  onClose: () => void
  onConfirmDelete: (id: string) => void
}

export function DeleteTeamStructureModal({
  item,
  onClose,
  onConfirmDelete,
}: DeleteTeamStructureModalProps) {
  useEffect(() => {
    if (!item) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md bg-white rounded-3xl border border-gray-100 shadow-2xl p-6 space-y-5 animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
              <Warning size={20} weight="bold" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900">
                Delete Team Structure
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                Are you sure you want to delete this team structure? This action
                cannot be undone.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close delete modal"
            className="w-7 h-7 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-gray-50/40 p-4 space-y-3 text-xs">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-gray-500 font-medium">
              <Stack size={14} className="text-[#5B50EC]" />
              <span>Team Name</span>
            </span>
            <span className="font-bold text-gray-900 text-right truncate max-w-[210px]">
              {item.name}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
            <span className="inline-flex items-center gap-2 text-gray-500 font-medium">
              <TreeStructure size={14} className="text-[#5B50EC]" />
              <span>Structure Name</span>
            </span>
            <span className="font-semibold text-gray-800 text-right">
              {item.structureName}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
            <span className="inline-flex items-center gap-2 text-gray-500 font-medium">
              <UsersThree size={14} className="text-[#5B50EC]" />
              <span>Members</span>
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold">
              {item.membersCount} Members
            </span>
          </div>
        </div>

        <div className="rounded-2xl bg-rose-50/70 border border-rose-200/70 p-3.5 flex items-start gap-2.5 text-xs text-rose-600">
          <Warning size={16} weight="bold" className="shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            Deleting this team structure will permanently remove the saved team
            map and reporting hierarchy.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-xs font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirmDelete(item.id)}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-semibold shadow-xs cursor-pointer"
          >
            <Trash size={14} weight="bold" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  )
}
