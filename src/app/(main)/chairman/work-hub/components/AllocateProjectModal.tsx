"use client"

import React, { useState, useEffect } from "react"
import {
  X,
  Stack,
  User,
  UsersThree,
  Briefcase,
  CaretDown,
  Check,
} from "phosphor-react"

interface TeamOption {
  id: string
  name: string
  createdBy: string
  members: number
  project: string
}

const PROJECT_MANAGERS = [
  "Priya Shah",
  "Arjun Rao",
  "Devipriya Sairi",
  "Pundlik Borse",
]

const TEAM_OPTIONS: TeamOption[] = [
  {
    id: "team-1",
    name: "GK Gym Life – Product Team",
    createdBy: "Priya Shah",
    members: 12,
    project: "GK Gym Life",
  },
  {
    id: "team-2",
    name: "HRMS Core Engineering Team",
    createdBy: "Arjun Rao",
    members: 16,
    project: "HRMS Portal",
  },
  {
    id: "team-3",
    name: "UI/UX & Design Squad",
    createdBy: "Devipriya Sairi",
    members: 8,
    project: "GK Gym Life",
  },
]

interface AllocateProjectModalProps {
  isOpen: boolean
  availableManagers?: string[]
  portalRole?: "chairman" | "productmanager" | "manager"
  onClose: () => void
  onAllocate: (result: {
    mode: "manager" | "team"
    assignee: string
  }) => void
}

export default function AllocateProjectModal({
  isOpen,
  availableManagers,
  portalRole = "chairman",
  onClose,
  onAllocate,
}: AllocateProjectModalProps) {
  const [mode, setMode] = useState<"manager" | "team">("manager")
  const [selectedManager, setSelectedManager] = useState("")
  const [selectedTeamId, setSelectedTeamId] = useState(TEAM_OPTIONS[0].id)
  const [managerDropdownOpen, setManagerDropdownOpen] = useState(false)
  const [teamDropdownOpen, setTeamDropdownOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setMode("manager")
      setSelectedManager("")
      setSelectedTeamId(TEAM_OPTIONS[0].id)
      setManagerDropdownOpen(false)
      setTeamDropdownOpen(false)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown)
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const managers = Array.from(
    new Set([...(availableManagers || []), ...PROJECT_MANAGERS])
  )
  const selectedTeam =
    TEAM_OPTIONS.find((t) => t.id === selectedTeamId) || TEAM_OPTIONS[0]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (mode === "manager") {
      if (!selectedManager) return
      onAllocate({ mode: "manager", assignee: selectedManager })
    } else {
      onAllocate({ mode: "team", assignee: selectedTeam.name })
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-[520px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 sm:p-7 z-10 space-y-5"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex items-center gap-3.5 pr-8">
          <div className="w-11 h-11 rounded-2xl bg-[#F3F0FF] border border-[#E9D5FF]/70 text-[#5B50EC] flex items-center justify-center shrink-0">
            <Stack size={20} weight="regular" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
              Allocate Project
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              {portalRole === "manager"
                ? "Assign this project to a Team Lead or an existing Team."
                : "Assign this project to a Project Manager or an existing Team."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setMode("manager")
              setTeamDropdownOpen(false)
            }}
            className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              mode === "manager"
                ? "border-[#5B50EC] bg-[#FAF8FF] text-gray-900"
                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                mode === "manager" ? "border-[#5B50EC]" : "border-gray-300"
              }`}
            >
              {mode === "manager" && (
                <span className="w-2 h-2 rounded-full bg-[#5B50EC]" />
              )}
            </span>
            <User
              size={15}
              className={mode === "manager" ? "text-[#5B50EC]" : "text-gray-400"}
            />
            <span>{portalRole === "manager" ? "Team Lead" : "Project Manager"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("team")
              setManagerDropdownOpen(false)
            }}
            className={`flex items-center gap-2.5 px-3.5 py-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
              mode === "team"
                ? "border-[#5B50EC] bg-[#FAF8FF] text-gray-900"
                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                mode === "team" ? "border-[#5B50EC]" : "border-gray-300"
              }`}
            >
              {mode === "team" && (
                <span className="w-2 h-2 rounded-full bg-[#5B50EC]" />
              )}
            </span>
            <UsersThree
              size={15}
              className={mode === "team" ? "text-[#5B50EC]" : "text-gray-400"}
            />
            <span>Team</span>
          </button>
        </div>

        {mode === "manager" ? (
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              {portalRole === "manager" ? "Project Team Lead" : "Project Manager"}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setManagerDropdownOpen((prev) => !prev)}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium hover:border-gray-300 focus:outline-none focus:border-[#5B50EC] cursor-pointer"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <User size={15} className="text-gray-400 shrink-0" />
                  <span
                    className={
                      selectedManager ? "text-gray-800" : "text-gray-400"
                    }
                  >
                    {selectedManager ||
                      (portalRole === "manager"
                        ? "Select Team Leads"
                        : "Select Project Manager")}
                  </span>
                </span>
                <CaretDown size={13} className="text-gray-400 shrink-0" />
              </button>

              {managerDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-30 max-h-44 overflow-y-auto space-y-0.5">
                  {managers.map((manager) => (
                    <button
                      key={manager}
                      type="button"
                      onClick={() => {
                        setSelectedManager(manager)
                        setManagerDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left cursor-pointer ${
                        selectedManager === manager
                          ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{manager}</span>
                      {selectedManager === manager && (
                        <Check size={12} weight="bold" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Team <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setTeamDropdownOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 hover:border-gray-300 focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <UsersThree
                      size={15}
                      className="text-gray-500 shrink-0"
                    />
                    <span className="truncate">{selectedTeam.name}</span>
                  </span>
                  <CaretDown size={13} className="text-gray-400 shrink-0" />
                </button>

                {teamDropdownOpen && (
                  <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-30 max-h-44 overflow-y-auto space-y-0.5">
                    {TEAM_OPTIONS.map((team) => (
                      <button
                        key={team.id}
                        type="button"
                        onClick={() => {
                          setSelectedTeamId(team.id)
                          setTeamDropdownOpen(false)
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left cursor-pointer ${
                          selectedTeamId === team.id
                            ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span className="truncate">{team.name}</span>
                        {selectedTeamId === team.id && (
                          <Check size={12} weight="bold" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-[#EDE9FE] bg-[#FAF8FF] p-3.5 grid grid-cols-3 gap-3">
              <div className="flex items-start gap-2 min-w-0">
                <User
                  size={15}
                  className="text-[#5B50EC] shrink-0 mt-0.5"
                />
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400">Created By</p>
                  <p className="text-xs font-bold text-gray-900 truncate mt-0.5">
                    {selectedTeam.createdBy}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 min-w-0">
                <UsersThree
                  size={15}
                  className="text-[#5B50EC] shrink-0 mt-0.5"
                />
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400">Members</p>
                  <p className="text-xs font-bold text-gray-900 mt-0.5">
                    {selectedTeam.members}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 min-w-0">
                <Briefcase
                  size={15}
                  className="text-[#5B50EC] shrink-0 mt-0.5"
                />
                <div className="min-w-0">
                  <p className="text-[10px] text-gray-400">Project</p>
                  <p className="text-xs font-bold text-gray-900 truncate mt-0.5">
                    {selectedTeam.project}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={mode === "manager" && !selectedManager}
            className="px-5 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] disabled:opacity-50 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            Allocate
          </button>
        </div>
      </form>
    </div>
  )
}
