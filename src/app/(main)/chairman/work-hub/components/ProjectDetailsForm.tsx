"use client"

import React, { useState } from "react"
import {
  CalendarBlank,
  CaretDown,
  User,
  Clock,
  X,
  Plus,
  FolderSimplePlus,
  Sparkle,
  ArrowRight,
  CirclesFour,
} from "phosphor-react"
import { TeamMemberAssignment } from "./types"

interface ProjectDetailsFormProps {
  teamMembers: TeamMemberAssignment[]
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMemberAssignment[]>>
  startDate: string
  setStartDate: (val: string) => void
  endDate: string
  setEndDate: (val: string) => void
  priority: string
  setPriority: (val: string) => void
  teamSize: number | string
  setTeamSize: (val: number | string) => void
  onOpenAddMemberModal?: () => void
}

const AVAILABLE_ROLES = [
  "Project Manager",
  "Manager (Development)",
  "Manager (QA)",
  "Employee (UI/UX)",
  "Frontend Developer",
  "Backend Developer",
  "DevOps Engineer",
]

export default function ProjectDetailsForm({
  teamMembers,
  setTeamMembers,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  priority,
  setPriority,
  teamSize,
  setTeamSize,
  onOpenAddMemberModal,
}: ProjectDetailsFormProps) {
  const [projectName, setProjectName] = useState("GK Gym Life Revamp")
  const [clientName, setClientName] = useState("GK Gym Life")
  const [secondaryTeamSize, setSecondaryTeamSize] = useState("25")
  const [projectHours, setProjectHours] = useState("800 hrs")
  const [categories, setCategories] = useState<string[]>([
    "Mobile Application",
    "Web Application",
  ])
  const [projectSummary, setProjectSummary] = useState(
    "Revamp the GK Gym Life application with an improved user experience, membership management, trainer booking, payments, and analytics."
  )

  const handleRemoveCategory = (cat: string) => {
    setCategories((prev) => prev.filter((c) => c !== cat))
  }

  const handleRemoveMember = (id: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== id))
  }

  const handleRoleChange = (id: string, newRole: string) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, role: newRole } : m))
    )
  }

  const handleCapacityChange = (
    id: string,
    newCapacity: "High" | "Medium" | "Low"
  ) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, workCapacity: newCapacity } : m))
    )
  }

  const handleAddMember = () => {
    if (onOpenAddMemberModal) {
      onOpenAddMemberModal()
      return
    }
    const newMember: TeamMemberAssignment = {
      id: `tm-${Date.now()}`,
      name: "Sneha Rao",
      avatar:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
      role: "Employee (UI/UX)",
      workCapacity: "Medium",
    }
    setTeamMembers((prev) => [...prev, newMember])
  }

  return (
    <div className="space-y-7">
      <div className="flex items-start gap-3">
        <div className="w-7 h-7 rounded-full bg-[#5B50EC] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
          1
        </div>
        <div>
          <h3 className="text-base font-bold text-gray-900 tracking-tight">
            Project Details
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Provide the basic information about the project.
          </p>
        </div>
      </div>

      <div className="space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Project Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              placeholder="e.g. GK Gym Life Revamp"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Client Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              placeholder="e.g. GK Gym Life"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Start Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <CalendarBlank
                size={17}
                className="absolute left-3.5 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              End Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <CalendarBlank
                size={17}
                className="absolute left-3.5 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Priority <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full appearance-none px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 bg-white focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC] cursor-pointer"
              >
                <option value="High">● High</option>
                <option value="Medium">● Medium</option>
                <option value="Low">● Low</option>
              </select>
              <CaretDown
                size={14}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-gray-700 mb-1.5">
              <CirclesFour size={14} className="text-[#5B50EC]" weight="bold" />
              <span>Project Category</span>
            </label>
            <div className="flex flex-wrap items-center gap-1.5 min-h-[42px] p-1.5 rounded-xl border border-gray-200 bg-white">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gray-100 text-xs text-gray-700 font-medium"
                >
                  {cat}
                  <button
                    type="button"
                    onClick={() => handleRemoveCategory(cat)}
                    className="text-gray-400 hover:text-gray-700 cursor-pointer"
                  >
                    <X size={12} weight="bold" />
                  </button>
                </span>
              ))}
              <div className="ml-auto pr-2 text-gray-400">
                <CaretDown size={14} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Expected Team Size <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <User
                size={17}
                className="absolute left-3.5 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1.5">
              Expected Team Size <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex items-center">
              <User
                size={17}
                className="absolute left-3.5 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={secondaryTeamSize}
                onChange={(e) => setSecondaryTeamSize(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1.5">
            Estimated Project Hours
          </label>
          <div className="relative flex items-center">
            <Clock
              size={17}
              className="absolute left-3.5 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={projectHours}
              onChange={(e) => setProjectHours(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h4 className="text-xs sm:text-sm font-bold text-gray-900 leading-snug">
              Team Assignment <span className="text-rose-500">*</span>
            </h4>
            <p className="text-[11px] text-gray-400 mt-0.5">
              Select people, assign their role, and set their work capacity for this project.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddMember}
            className="self-start sm:self-auto inline-flex items-center gap-1 border border-[#5B50EC] text-[#5B50EC] hover:bg-[#5B50EC]/5 rounded-full px-3.5 py-1 text-xs font-semibold cursor-pointer transition-colors"
          >
            <Plus size={13} weight="bold" />
            <span>Add Team Member</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60 text-[11px] font-semibold text-gray-500">
                <th className="py-2.5 px-4 font-semibold">Team Member</th>
                <th className="py-2.5 px-4 font-semibold">Role</th>
                <th className="py-2.5 px-4 font-semibold">Work Capacity</th>
                <th className="py-2.5 px-4 font-semibold w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {teamMembers.map((member) => (
                <tr
                  key={member.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-100 shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/images/alexander.png"
                        }}
                      />
                      <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">
                        {member.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="relative max-w-[220px]">
                      <select
                        value={member.role}
                        onChange={(e) =>
                          handleRoleChange(member.id, e.target.value)
                        }
                        className="w-full appearance-none px-3 py-1.5 rounded-lg border border-gray-200 text-xs text-gray-700 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        {AVAILABLE_ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <CaretDown
                        size={12}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="relative inline-block">
                      <select
                        value={member.workCapacity}
                        onChange={(e) =>
                          handleCapacityChange(
                            member.id,
                            e.target.value as "High" | "Medium" | "Low"
                          )
                        }
                        className={`appearance-none pl-5 pr-6 py-1 rounded-md text-xs font-semibold border cursor-pointer ${
                          member.workCapacity === "High"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                            : member.workCapacity === "Medium"
                            ? "bg-amber-50 border-amber-200 text-amber-700"
                            : "bg-rose-50 border-rose-200 text-rose-700"
                        }`}
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                      <span
                        className={`absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full pointer-events-none ${
                          member.workCapacity === "High"
                            ? "bg-emerald-500"
                            : member.workCapacity === "Medium"
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                      />
                      <CaretDown
                        size={11}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(member.id)}
                      className="p-1 text-gray-400 hover:text-rose-500 transition-colors cursor-pointer"
                      aria-label={`Remove ${member.name}`}
                    >
                      <X size={14} weight="bold" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="space-y-1.5 pt-2">
        <label className="block text-xs font-semibold text-gray-700">
          Project Summary <span className="text-rose-500">*</span>
        </label>
        <textarea
          rows={3}
          value={projectSummary}
          onChange={(e) => setProjectSummary(e.target.value)}
          maxLength={2000}
          className="w-full px-4 py-3 rounded-2xl border border-gray-200 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC] leading-relaxed resize-none"
        />
        <div className="text-right text-[11px] text-gray-400">
          {projectSummary.length} / 2000
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
        <button
          type="button"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold transition-colors shadow-xs cursor-pointer"
        >
          <FolderSimplePlus size={16} weight="bold" />
          <span>Add New Project</span>
        </button>

        <button
          type="button"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#6366F1] to-[#4F46E5] hover:from-[#4F46E5] hover:to-[#4338CA] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer"
        >
          <Sparkle size={15} weight="fill" />
          <span>Continue to AI Assistant</span>
          <ArrowRight size={14} weight="bold" />
        </button>
      </div>
    </div>
  )
}
