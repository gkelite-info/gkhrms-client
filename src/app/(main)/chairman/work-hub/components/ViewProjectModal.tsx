"use client"

import React, { useEffect } from "react"
import {
  X,
  Stack,
  User,
  CalendarBlank,
  Briefcase,
  Clock,
  CheckCircle,
  ListBullets,
  Target,
} from "phosphor-react"
import { WorkSplitProject } from "./WorkSplitView"
import { AllocationFormData } from "./EditAllocationModal"

interface ViewProjectModalProps {
  isOpen: boolean
  project: WorkSplitProject | null
  allocation?: AllocationFormData | null
  portalRole?: "chairman" | "productmanager" | "manager"
  onClose: () => void
  onEdit?: () => void
}

function getPriorityStyle(priority: "High" | "Medium" | "Low"): string {
  switch (priority) {
    case "High":
      return "bg-rose-50 text-rose-600 border-rose-200/70"
    case "Medium":
      return "bg-amber-50 text-amber-600 border-amber-200/70"
    case "Low":
      return "bg-[#F3F1FE] text-[#5B50EC] border-[#DDD6FE]"
  }
}

export default function ViewProjectModal({
  isOpen,
  project,
  allocation,
  portalRole = "chairman",
  onClose,
  onEdit,
}: ViewProjectModalProps) {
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

  if (!isOpen || !project) return null

  const isActive = project.status === "Active"
  const isPurple = project.themeColor === "purple"
  const managerLabel =
    portalRole === "manager" ? "Team Leads" : "Project Managers"

  const scopeLines = (allocation?.workScope || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
  const outcomeLines = (allocation?.expectedOutcome || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-[640px] max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-100 p-5 sm:p-7 z-10 space-y-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-8">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                isPurple
                  ? "bg-[#EDE9FE] text-[#5B50EC]"
                  : "bg-[#E6F7F2] text-[#10B981]"
              }`}
            >
              <Stack size={21} weight="regular" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                {project.name}
              </h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold shrink-0 self-start sm:self-center ${
              isActive
                ? "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/60"
                : "bg-[#FEFCE8] text-[#D97706] border border-[#FDE68A]/70"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                isActive ? "bg-[#10B981]" : "bg-[#F59E0B]"
              }`}
            />
            <span>{project.status}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
              <CalendarBlank size={14} className="text-[#5B50EC]" />
              <span>Project Duration</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-gray-900">
              {project.duration}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
              <Briefcase size={14} className="text-[#5B50EC]" />
              <span>Work Areas</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-gray-900">
              {project.workAreas}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
              <User size={14} className="text-[#5B50EC]" />
              <span>
                {managerLabel} ({project.projectManagers.length})
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.projectManagers.map((pm, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-gray-700 text-xs font-medium"
                >
                  <span className="w-3.5 h-3.5 rounded-full bg-[#CBD5E1] shrink-0" />
                  <span>{pm}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-gray-500">
              <Clock size={14} className="text-[#5B50EC]" />
              <span>Last Updated</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-gray-900">
              {project.lastUpdated}
            </p>
          </div>
        </div>

        {allocation && (
          <div className="rounded-2xl border border-gray-200/80 bg-white p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-100">
              <div>
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                  Responsibility Title
                </p>
                <p className="text-xs sm:text-sm font-bold text-gray-900 mt-0.5">
                  {allocation.responsibilityTitle}
                </p>
              </div>

              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full border text-xs font-semibold self-start sm:self-center ${getPriorityStyle(
                  allocation.priority
                )}`}
              >
                <span>{allocation.priority} Priority</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                  <ListBullets size={14} className="text-[#5B50EC]" />
                  <span>Work Scope</span>
                </div>
                <ul className="space-y-1.5">
                  {scopeLines.map((line, i) => (
                    <li
                      key={i}
                      className="text-xs text-gray-600 flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5B50EC] mt-1.5 shrink-0" />
                      <span>{line.replace(/^[•\-]\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                  <Target size={14} className="text-[#10B981]" />
                  <span>Expected Outcome</span>
                </div>
                <ul className="space-y-1.5">
                  {outcomeLines.map((line, i) => (
                    <li
                      key={i}
                      className="text-xs text-gray-600 flex items-start gap-2"
                    >
                      <CheckCircle
                        size={13}
                        className="text-[#10B981] mt-0.5 shrink-0"
                        weight="fill"
                      />
                      <span>{line.replace(/^[•\-]\s*/, "")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-2 border-t border-gray-100">
          {onEdit && (
            <button
              type="button"
              onClick={onEdit}
              className="w-full sm:w-auto px-4 py-2 rounded-xl border border-[#C4B5FD] bg-white hover:bg-purple-50/60 text-[#5B50EC] text-xs font-semibold transition-colors cursor-pointer"
            >
              Edit Allocation
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
