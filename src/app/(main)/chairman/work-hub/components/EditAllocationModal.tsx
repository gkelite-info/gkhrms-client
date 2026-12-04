"use client"

import React, { useState, useEffect } from "react"
import {
  X,
  PencilSimple,
  CalendarBlank,
  CaretDown,
  Check,
} from "phosphor-react"

export interface AllocationFormData {
  projectManager: string
  responsibilityTitle: string
  startDate: string
  endDate: string
  workScope: string
  expectedOutcome: string
  priority: "High" | "Medium" | "Low"
}

interface EditAllocationModalProps {
  isOpen: boolean
  initialData: AllocationFormData
  availableManagers?: string[]
  portalRole?: "chairman" | "productmanager" | "manager"
  onClose: () => void
  onSave: (updated: AllocationFormData) => void
}

const MANAGER_AVATARS: Record<string, string> = {
  "Priya Shah":
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  "Arjun Rao":
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  "Devipriya Sairi":
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
  "Pundlik Borse":
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
}

const DEFAULT_MANAGERS = [
  "Priya Shah",
  "Arjun Rao",
  "Devipriya Sairi",
  "Pundlik Borse",
]

const PRIORITY_STYLES: Record<
  AllocationFormData["priority"],
  { bg: string; text: string }
> = {
  High: { bg: "bg-[#FEE2E2]", text: "text-[#EF4444]" },
  Medium: { bg: "bg-[#FEF3C7]", text: "text-[#D97706]" },
  Low: { bg: "bg-[#DCFCE7]", text: "text-[#16A34A]" },
}

export default function EditAllocationModal({
  isOpen,
  initialData,
  availableManagers,
  portalRole = "chairman",
  onClose,
  onSave,
}: EditAllocationModalProps) {
  const [formData, setFormData] = useState<AllocationFormData>(initialData)
  const [managerDropdownOpen, setManagerDropdownOpen] = useState(false)
  const [priorityDropdownOpen, setPriorityDropdownOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setFormData(initialData)
      setManagerDropdownOpen(false)
      setPriorityDropdownOpen(false)
    }
  }, [isOpen, initialData])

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
    new Set([
      ...(availableManagers || []),
      ...DEFAULT_MANAGERS,
      formData.projectManager,
    ].filter(Boolean))
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(formData)
  }

  const selectedAvatar = MANAGER_AVATARS[formData.projectManager]
  const priorityStyle = PRIORITY_STYLES[formData.priority]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-[740px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-7 z-10 space-y-5"
      >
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
            <PencilSimple size={20} weight="regular" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
              Edit Allocation
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Update the selected work allocation for this Project Manager.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              {portalRole === "manager" ? "Team Lead" : "Project Manager"}{" "}
              <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setManagerDropdownOpen((prev) => !prev)
                  setPriorityDropdownOpen(false)
                }}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 hover:border-gray-300 focus:outline-none focus:border-[#5B50EC] cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  {selectedAvatar ? (
                    <img
                      src={selectedAvatar}
                      alt={formData.projectManager}
                      className="w-6 h-6 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-[#EDE9FE] text-[#5B50EC] text-[10px] font-bold flex items-center justify-center shrink-0">
                      {formData.projectManager
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                  )}
                  <span className="truncate">{formData.projectManager}</span>
                </span>
                <CaretDown size={13} className="text-gray-400 shrink-0" />
              </button>

              {managerDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-30 max-h-48 overflow-y-auto space-y-0.5">
                  {managers.map((manager) => {
                    const avatar = MANAGER_AVATARS[manager]
                    const isSelected = formData.projectManager === manager
                    return (
                      <button
                        key={manager}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            projectManager: manager,
                          }))
                          setManagerDropdownOpen(false)
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-left cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {avatar ? (
                            <img
                              src={avatar}
                              alt={manager}
                              className="w-5 h-5 rounded-full object-cover shrink-0"
                            />
                          ) : (
                            <span className="w-5 h-5 rounded-full bg-[#EDE9FE] text-[#5B50EC] text-[9px] font-bold flex items-center justify-center shrink-0">
                              {manager.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <span className="truncate">{manager}</span>
                        </span>
                        {isSelected && <Check size={12} weight="bold" />}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Responsibility Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.responsibilityTitle}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  responsibilityTitle: e.target.value,
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Start Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <CalendarBlank
                size={15}
                weight="regular"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C3AED] pointer-events-none"
              />
              <input
                type="text"
                required
                value={formData.startDate}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, startDate: e.target.value }))
                }
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              End Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <CalendarBlank
                size={15}
                weight="regular"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C3AED] pointer-events-none"
              />
              <input
                type="text"
                required
                value={formData.endDate}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, endDate: e.target.value }))
                }
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Work Scope <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={5}
              value={formData.workScope}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, workScope: e.target.value }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-700 leading-relaxed focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC] resize-y"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Expected Outcome <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={5}
              value={formData.expectedOutcome}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  expectedOutcome: e.target.value,
                }))
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-700 leading-relaxed focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC] resize-y"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-700">
              Priority <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setPriorityDropdownOpen((prev) => !prev)
                  setManagerDropdownOpen(false)
                }}
                className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-white text-xs font-medium text-gray-800 hover:border-gray-300 focus:outline-none focus:border-[#5B50EC] cursor-pointer"
              >
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${priorityStyle.bg} ${priorityStyle.text}`}
                >
                  {formData.priority}
                </span>
                <CaretDown size={13} className="text-gray-400 shrink-0" />
              </button>

              {priorityDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-30 space-y-0.5">
                  {(["High", "Medium", "Low"] as const).map((level) => {
                    const style = PRIORITY_STYLES[level]
                    const isSelected = formData.priority === level
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, priority: level }))
                          setPriorityDropdownOpen(false)
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                          isSelected ? "bg-[#5B50EC]/10" : "hover:bg-gray-50"
                        }`}
                      >
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${style.bg} ${style.text}`}
                        >
                          {level}
                        </span>
                        {isSelected && (
                          <Check
                            size={12}
                            weight="bold"
                            className="text-[#5B50EC]"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  )
}
