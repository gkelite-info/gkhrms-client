"use client"

import React, { useState, useEffect } from "react"
import { X, Stack, Check } from "phosphor-react"

interface SaveTeamStructureModalProps {
  isOpen: boolean
  initialTeamName?: string
  onClose: () => void
  onSave: (teamName: string) => void
}

export default function SaveTeamStructureModal({
  isOpen,
  initialTeamName = "GK Gym Life – Product Team Structure",
  onClose,
  onSave,
}: SaveTeamStructureModalProps) {
  const [teamName, setTeamName] = useState(initialTeamName)

  useEffect(() => {
    if (isOpen) {
      setTeamName(initialTeamName)
    }
  }, [isOpen, initialTeamName])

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!teamName.trim()) return
    onSave(teamName.trim())
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
      />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-[460px] bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-7 z-10 space-y-5"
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
          <div className="w-11 h-11 rounded-2xl bg-[#F3F0FF] border border-[#E9D5FF]/70 text-[#5B50EC] flex items-center justify-center shrink-0">
            <Stack size={20} weight="regular" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
              Save Team Structure
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Save this structure with a name so you can view or edit it later.
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-gray-800">
            Team Name
          </label>
          <input
            type="text"
            required
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            placeholder="Enter team structure name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
          />
          <p className="text-[11px] text-gray-400">
            Choose a clear name for this team structure.
          </p>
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
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Check size={14} weight="bold" />
            <span>Save</span>
          </button>
        </div>
      </form>
    </div>
  )
}
