"use client"

import React, { useEffect } from "react"
import { X, Warning, Stack, Info, Trash } from "phosphor-react"

interface DeleteProjectModalProps {
  isOpen: boolean
  projectName: string
  status: "Active" | "Pending"
  onClose: () => void
  onConfirmDelete: () => void
}

export default function DeleteProjectModal({
  isOpen,
  projectName,
  status,
  onClose,
  onConfirmDelete,
}: DeleteProjectModalProps) {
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

  const isActive = status === "Active"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <div className="relative w-full max-w-[460px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-7 z-10 space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={16} weight="bold" />
        </button>

        <div className="flex items-start gap-3.5 pr-8">
          <div className="w-11 h-11 rounded-2xl bg-[#FEF2F2] border border-[#FECACA]/70 text-[#EF4444] flex items-center justify-center shrink-0">
            <Warning size={20} weight="regular" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
              Delete Project
            </h3>
            <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">
              Are you sure you want to delete this project? This action cannot
              be undone.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-200/80 bg-[#FAFAFC] px-4 divide-y divide-gray-200/60">
          <div className="py-3 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-gray-500">
              <Stack size={15} className="text-[#5B50EC]" weight="regular" />
              <span>Project Name</span>
            </span>
            <span className="text-xs font-bold text-gray-900 text-right truncate">
              {projectName}
            </span>
          </div>

          <div className="py-3 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-gray-500">
              <Info size={15} className="text-[#5B50EC]" weight="regular" />
              <span>Current Status</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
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
              <span>{status}</span>
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#FECACA]/80 bg-[#FEF2F2]/70 px-3.5 py-3 flex items-start gap-2.5">
          <Warning
            size={16}
            className="text-[#EF4444] shrink-0 mt-0.5"
            weight="regular"
          />
          <p className="text-xs text-[#DC2626] leading-relaxed">
            Deleting this project will permanently remove the saved work
            allocation, work split details, and related project data.
          </p>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-[#C4B5FD] bg-white hover:bg-purple-50/50 text-xs font-semibold text-[#5B50EC] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirmDelete}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Trash size={14} weight="regular" />
            <span>Delete</span>
          </button>
        </div>
      </div>
    </div>
  )
}
