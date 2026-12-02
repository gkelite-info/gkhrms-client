"use client"

import React, { useState, useEffect, useMemo } from "react"
import {
  X,
  ShareNetwork,
  Stack,
  MagnifyingGlass,
  User,
  Buildings,
  CaretDown,
  Check,
} from "phosphor-react"

export interface ShareableEmployee {
  id: string
  employeeId: string
  name: string
  email: string
  role: string
  department: string
  avatar: string
}

const COMPANY_EMPLOYEES: ShareableEmployee[] = [
  {
    id: "emp-pri",
    employeeId: "PRI0098",
    name: "Priya Shah",
    email: "priya.shah@company.com",
    role: "Project Manager",
    department: "Project Management",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-arj",
    employeeId: "ARJ0164",
    name: "Arjun Rao",
    email: "arjun.rao@company.com",
    role: "Business Analyst",
    department: "Business Analysis",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-dev",
    employeeId: "DEV0179",
    name: "Devipriya Sati",
    email: "devipriya.sati@company.com",
    role: "UI/UX Designer",
    department: "Product Design",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-pun",
    employeeId: "PUN0211",
    name: "Pundlik Borse",
    email: "pundlik.borse@company.com",
    role: "Frontend Developer",
    department: "Engineering",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-apo",
    employeeId: "APO0188",
    name: "Apoorva Jain",
    email: "apoorva.jain@company.com",
    role: "QA Engineer",
    department: "Quality Assurance",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-ama",
    employeeId: "AMA0205",
    name: "Aman Kumar",
    email: "aman.kumar@company.com",
    role: "Finance Analyst",
    department: "Finance",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
  },
]

interface ShareProjectModalProps {
  isOpen: boolean
  projectName: string
  initialSelectedIds?: string[]
  onClose: () => void
  onShare: (selectedEmployeeIds: string[]) => void
}

export default function ShareProjectModal({
  isOpen,
  projectName,
  initialSelectedIds = ["emp-pri", "emp-dev", "emp-pun"],
  onClose,
  onShare,
}: ShareProjectModalProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("All Roles")
  const [departmentFilter, setDepartmentFilter] = useState("All Departments")
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false)
  const [deptDropdownOpen, setDeptDropdownOpen] = useState(false)
  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelectedIds)

  useEffect(() => {
    if (isOpen) {
      setSearchQuery("")
      setRoleFilter("All Roles")
      setDepartmentFilter("All Departments")
      setRoleDropdownOpen(false)
      setDeptDropdownOpen(false)
      setSelectedIds(initialSelectedIds)
    }
  }, [isOpen, initialSelectedIds])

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

  const roles = useMemo(
    () => ["All Roles", ...Array.from(new Set(COMPANY_EMPLOYEES.map((e) => e.role)))],
    []
  )

  const departments = useMemo(
    () => [
      "All Departments",
      ...Array.from(new Set(COMPANY_EMPLOYEES.map((e) => e.department))),
    ],
    []
  )

  const filteredEmployees = useMemo(() => {
    return COMPANY_EMPLOYEES.filter((emp) => {
      const q = searchQuery.toLowerCase()
      const matchesSearch =
        emp.name.toLowerCase().includes(q) ||
        emp.employeeId.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q)

      const matchesRole = roleFilter === "All Roles" || emp.role === roleFilter
      const matchesDept =
        departmentFilter === "All Departments" ||
        emp.department === departmentFilter

      return matchesSearch && matchesRole && matchesDept
    })
  }, [searchQuery, roleFilter, departmentFilter])

  if (!isOpen) return null

  const allFilteredSelected =
    filteredEmployees.length > 0 &&
    filteredEmployees.every((emp) => selectedIds.includes(emp.id))

  const toggleSelectAll = () => {
    if (allFilteredSelected) {
      const filteredSet = new Set(filteredEmployees.map((e) => e.id))
      setSelectedIds((prev) => prev.filter((id) => !filteredSet.has(id)))
    } else {
      const next = new Set(selectedIds)
      filteredEmployees.forEach((e) => next.add(e.id))
      setSelectedIds(Array.from(next))
    }
  }

  const toggleEmployee = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const selectedEmployees = COMPANY_EMPLOYEES.filter((emp) =>
    selectedIds.includes(emp.id)
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-[780px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-7 z-10 space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex items-center gap-3.5 pr-8">
          <div className="w-11 h-11 rounded-2xl bg-[#F3F0FF] border border-[#E9D5FF]/70 text-[#7C3AED] flex items-center justify-center shrink-0">
            <ShareNetwork size={20} weight="regular" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
              Share Project
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Share this saved project with people in the company for visibility
              only. This will not assign work responsibility.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EDE9FE] bg-[#FAF8FF] px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#7C3AED] flex items-center justify-center shrink-0">
            <Stack size={18} weight="regular" />
          </div>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-gray-900 truncate">
              {projectName}
            </p>
            <p className="text-[11px] text-gray-400">
              Saved project • Visibility sharing only
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1">
            <MagnifyingGlass
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search employee by name, ID, or email"
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
            />
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setRoleDropdownOpen((prev) => !prev)
                  setDeptDropdownOpen(false)
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <User size={14} className="text-gray-500" weight="regular" />
                <span>{roleFilter === "All Roles" ? "Role" : roleFilter}</span>
                <CaretDown size={11} className="text-gray-400" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-30 space-y-0.5">
                  {roles.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        setRoleFilter(role)
                        setRoleDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer ${
                        roleFilter === role
                          ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="truncate">{role}</span>
                      {roleFilter === role && <Check size={11} weight="bold" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDeptDropdownOpen((prev) => !prev)
                  setRoleDropdownOpen(false)
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <Buildings
                  size={14}
                  className="text-gray-500"
                  weight="regular"
                />
                <span>
                  {departmentFilter === "All Departments"
                    ? "Department"
                    : departmentFilter}
                </span>
                <CaretDown size={11} className="text-gray-400" />
              </button>

              {deptDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-30 space-y-0.5">
                  {departments.map((dept) => (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => {
                        setDepartmentFilter(dept)
                        setDeptDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer ${
                        departmentFilter === dept
                          ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="truncate">{dept}</span>
                      {departmentFilter === dept && (
                        <Check size={11} weight="bold" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200/80 overflow-x-auto bg-white">
          <table className="w-full min-w-[540px] text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-gray-100 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                <th className="py-2.5 pl-4 pr-2 w-10">
                  <button
                    type="button"
                    onClick={toggleSelectAll}
                    aria-label="Select all employees"
                    className={`w-4 h-4 rounded-sm flex items-center justify-center transition-colors cursor-pointer ${
                      allFilteredSelected
                        ? "bg-[#5B50EC] border border-[#5B50EC] text-white"
                        : "border border-gray-300 bg-white"
                    }`}
                  >
                    {allFilteredSelected && <Check size={11} weight="bold" />}
                  </button>
                </th>
                <th className="py-2.5 px-3">Employee</th>
                <th className="py-2.5 px-3">Employee ID</th>
                <th className="py-2.5 px-3">Role</th>
                <th className="py-2.5 px-3">Department</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredEmployees.map((emp) => {
                const isSelected = selectedIds.includes(emp.id)
                return (
                  <tr
                    key={emp.id}
                    onClick={() => toggleEmployee(emp.id)}
                    className="hover:bg-gray-50/70 transition-colors cursor-pointer"
                  >
                    <td className="py-2.5 pl-4 pr-2">
                      <span
                        className={`w-4 h-4 rounded-sm flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-[#5B50EC] border border-[#5B50EC] text-white"
                            : "border border-gray-300 bg-white"
                        }`}
                      >
                        {isSelected && <Check size={11} weight="bold" />}
                      </span>
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-7 h-7 rounded-full object-cover shrink-0"
                        />
                        <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">
                          {emp.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-xs text-gray-500 whitespace-nowrap">
                      {emp.employeeId}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F3F0FF] text-[#6D28D9] text-[11px] font-medium">
                        {emp.role}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-xs text-gray-500 whitespace-nowrap">
                      {emp.department}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-gray-800">
              Selected People
            </span>
            <span className="text-[11px] text-gray-400">
              {selectedEmployees.length}{" "}
              {selectedEmployees.length === 1 ? "person" : "people"} selected
            </span>
          </div>

          {selectedEmployees.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedEmployees.map((emp) => (
                <div
                  key={emp.id}
                  className="inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full bg-white border border-gray-200/80 shadow-2xs"
                >
                  <img
                    src={emp.avatar}
                    alt={emp.name}
                    className="w-6 h-6 rounded-full object-cover shrink-0"
                  />
                  <div className="leading-tight">
                    <p className="text-[11px] font-semibold text-gray-800">
                      {emp.name}
                    </p>
                    <p className="text-[10px] text-gray-400">
                      {emp.employeeId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleEmployee(emp.id)}
                    aria-label={`Remove ${emp.name}`}
                    className="p-0.5 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X size={12} weight="bold" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400">No people selected.</p>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onShare(selectedIds)}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <ShareNetwork size={14} weight="regular" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  )
}
