"use client"

import React, { useState, useEffect, useRef } from "react"
import {
  X,
  UserPlus,
  Briefcase,
  MagnifyingGlass,
  Info,
  ChartLineUp,
  ChartLine,
  CaretDown,
  Check,
} from "phosphor-react"
import { TeamMemberAssignment } from "./types"

function ChartLineDown({
  size = 15,
  weight = "bold",
  className = "",
}: {
  size?: number
  weight?: string
  className?: string
}) {
  const strokeWidth = weight === "bold" ? 24 : 16
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 256 256"
      className={className}
    >
      <rect width="256" height="256" fill="none" />
      <polyline
        points="224 208 32 208 32 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
      <polyline
        points="32 80 96 136 128 112 208 184"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
      <polyline
        points="168 184 208 184 208 144"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
      />
    </svg>
  )
}

const AVAILABLE_ROLES = [
  "Project Manager",
  "Manager (Development)",
  "Manager (QA)",
  "Employee (UI/UX)",
  "Employee (Frontend)",
  "Employee (Backend)",
  "QA Engineer",
  "Product Designer",
  "Tech Lead",
  "DevOps Engineer",
]

const AVAILABLE_EMPLOYEES = [
  {
    id: "emp-1",
    name: "Sneha Rao",
    email: "sneha.rao@company.com",
    role: "Employee (UI/UX)",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-2",
    name: "Priya Shah",
    email: "priya.shah@company.com",
    role: "Project Manager",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-3",
    name: "Ravi Kumar",
    email: "ravi.kumar@company.com",
    role: "Tech Lead",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-4",
    name: "Arjun Rao",
    email: "arjun.rao@company.com",
    role: "Manager (Development)",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-5",
    name: "Anjali Mehta",
    email: "anjali.mehta@company.com",
    role: "Product Designer",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-6",
    name: "Rohan Gupta",
    email: "rohan.gupta@company.com",
    role: "Employee (Frontend)",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-7",
    name: "Meera Das",
    email: "meera.das@company.com",
    role: "QA Engineer",
    avatar:
      "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-8",
    name: "Alexander",
    email: "alexander@company.com",
    role: "Employee (UI/UX)",
    avatar: "/images/alexander.png",
  },
]

interface AddTeamMemberModalProps {
  isOpen: boolean
  onClose: () => void
  onAddMember: (member: TeamMemberAssignment) => void
}

export default function AddTeamMemberModal({
  isOpen,
  onClose,
  onAddMember,
}: AddTeamMemberModalProps) {
  const [selectedRole, setSelectedRole] = useState("")
  const [selectedEmployeeId, setSelectedEmployeeId] = useState("")
  const [employeeSearch, setEmployeeSearch] = useState("")
  const [workCapacity, setWorkCapacity] = useState<"High" | "Medium" | "Low">(
    "High"
  )

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false)
  const [employeeDropdownOpen, setEmployeeDropdownOpen] = useState(false)

  const roleRef = useRef<HTMLDivElement>(null)
  const employeeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    const handleClickOutside = (e: MouseEvent) => {
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) {
        setRoleDropdownOpen(false)
      }
      if (
        employeeRef.current &&
        !employeeRef.current.contains(e.target as Node)
      ) {
        setEmployeeDropdownOpen(false)
      }
    }

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown)
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const selectedEmployee = AVAILABLE_EMPLOYEES.find(
    (emp) => emp.id === selectedEmployeeId
  )

  const filteredEmployees = AVAILABLE_EMPLOYEES.filter(
    (emp) =>
      emp.name.toLowerCase().includes(employeeSearch.toLowerCase()) ||
      emp.email.toLowerCase().includes(employeeSearch.toLowerCase())
  )

  const handleSelectEmployee = (emp: (typeof AVAILABLE_EMPLOYEES)[0]) => {
    setSelectedEmployeeId(emp.id)
    if (!selectedRole && emp.role) {
      setSelectedRole(emp.role)
    }
    setEmployeeDropdownOpen(false)
    setEmployeeSearch("")
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const employee =
      AVAILABLE_EMPLOYEES.find((emp) => emp.id === selectedEmployeeId) ||
      AVAILABLE_EMPLOYEES[0]

    const newMember: TeamMemberAssignment = {
      id: `tm-${Date.now()}`,
      name: employee.name,
      avatar: employee.avatar,
      role: selectedRole || employee.role,
      workCapacity,
    }

    onAddMember(newMember)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-2xs transition-opacity"
      />

      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-7 space-y-6 z-10 transition-all">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <UserPlus size={20} weight="bold" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
                Add Team Member
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Add a team member, assign their role, and set their work capacity
                for this project.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div ref={roleRef} className="relative">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Role <span className="text-rose-500">*</span>
              </label>
              <div
                onClick={() => {
                  setRoleDropdownOpen((prev) => !prev)
                  setEmployeeDropdownOpen(false)
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-800 cursor-pointer hover:border-gray-300 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Briefcase size={16} className="text-[#5B50EC] shrink-0" />
                  <span
                    className={`truncate ${
                      selectedRole ? "font-medium text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {selectedRole || "Select role"}
                  </span>
                </div>
                <CaretDown
                  size={14}
                  className={`text-gray-400 shrink-0 transition-transform ${
                    roleDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {roleDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 z-20 bg-white rounded-xl shadow-lg border border-gray-100 max-h-48 overflow-y-auto custom-scrollbar p-1.5 space-y-0.5">
                  {AVAILABLE_ROLES.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        setSelectedRole(role)
                        setRoleDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-left cursor-pointer transition-colors ${
                        selectedRole === role
                          ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{role}</span>
                      {selectedRole === role && (
                        <Check size={14} weight="bold" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div ref={employeeRef} className="relative">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                Select Employee <span className="text-rose-500">*</span>
              </label>
              <div
                onClick={() => {
                  setEmployeeDropdownOpen((prev) => !prev)
                  setRoleDropdownOpen(false)
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-800 cursor-pointer hover:border-gray-300 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MagnifyingGlass
                    size={16}
                    className="text-gray-400 shrink-0"
                  />
                  {selectedEmployee ? (
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={selectedEmployee.avatar}
                        alt={selectedEmployee.name}
                        className="w-5 h-5 rounded-full object-cover shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/images/alexander.png"
                        }}
                      />
                      <span className="font-medium text-gray-900 truncate">
                        {selectedEmployee.name}
                      </span>
                    </div>
                  ) : (
                    <span className="text-gray-400 truncate">
                      Search employee by name, email o...
                    </span>
                  )}
                </div>
                <CaretDown
                  size={14}
                  className={`text-gray-400 shrink-0 transition-transform ${
                    employeeDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {employeeDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 z-20 bg-white rounded-xl shadow-lg border border-gray-100 max-h-52 overflow-y-auto custom-scrollbar p-2 space-y-1">
                  <div className="relative mb-2">
                    <MagnifyingGlass
                      size={14}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
                    />
                    <input
                      type="text"
                      value={employeeSearch}
                      onChange={(e) => setEmployeeSearch(e.target.value)}
                      placeholder="Type to filter..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-[#5B50EC]"
                      autoFocus
                    />
                  </div>

                  {filteredEmployees.map((emp) => (
                    <button
                      key={emp.id}
                      type="button"
                      onClick={() => handleSelectEmployee(emp)}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-left cursor-pointer transition-colors ${
                        selectedEmployeeId === emp.id
                          ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                          : "hover:bg-gray-50 text-gray-800"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-6 h-6 rounded-full object-cover shrink-0"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement
                            target.src = "/images/alexander.png"
                          }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">
                            {emp.name}
                          </p>
                          <p className="text-[10px] text-gray-400 truncate">
                            {emp.email}
                          </p>
                        </div>
                      </div>
                      {selectedEmployeeId === emp.id && (
                        <Check
                          size={14}
                          weight="bold"
                          className="text-[#5B50EC] shrink-0"
                        />
                      )}
                    </button>
                  ))}
                  {filteredEmployees.length === 0 && (
                    <p className="text-xs text-gray-400 text-center py-3">
                      No employees found
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <label className="text-xs font-semibold text-gray-700">
                Work Capacity <span className="text-rose-500">*</span>
              </label>
              <Info size={14} className="text-gray-400" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div
                onClick={() => setWorkCapacity("High")}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  workCapacity === "High"
                    ? "border-2 border-[#10B981] bg-white shadow-2xs"
                    : "border border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E6F4EA] text-[#0F9D58] font-bold text-xs">
                    <ChartLineUp size={15} weight="bold" />
                    <span>High</span>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      workCapacity === "High"
                        ? "border-[#0F9D58]"
                        : "border-gray-300"
                    }`}
                  >
                    {workCapacity === "High" && (
                      <div className="w-2 h-2 rounded-full bg-[#0F9D58]" />
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Can take a larger workload
                </p>
              </div>

              <div
                onClick={() => setWorkCapacity("Medium")}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  workCapacity === "Medium"
                    ? "border-2 border-amber-500 bg-white shadow-2xs"
                    : "border border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FEF7E0] text-[#B06000] font-bold text-xs">
                    <ChartLine size={15} weight="bold" />
                    <span>Medium</span>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      workCapacity === "Medium"
                        ? "border-amber-500"
                        : "border-gray-300"
                    }`}
                  >
                    {workCapacity === "Medium" && (
                      <div className="w-2 h-2 rounded-full bg-amber-500" />
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Can take a moderate workload
                </p>
              </div>

              <div
                onClick={() => setWorkCapacity("Low")}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                  workCapacity === "Low"
                    ? "border-2 border-rose-500 bg-white shadow-2xs"
                    : "border border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FCE8E6] text-[#C5221F] font-bold text-xs">
                    <ChartLineDown size={15} weight="bold" />
                    <span>Low</span>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      workCapacity === "Low"
                        ? "border-rose-500"
                        : "border-gray-300"
                    }`}
                  >
                    {workCapacity === "Low" && (
                      <div className="w-2 h-2 rounded-full bg-rose-500" />
                    )}
                  </div>
                </div>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Limited capacity, assign lighter work
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl border border-[#5B50EC] text-[#5B50EC] bg-white hover:bg-[#5B50EC]/5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4E43E5] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#5B50EC]/25 transition-all cursor-pointer"
            >
              + Add Member
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
