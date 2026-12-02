"use client"

import React, { useEffect } from "react"
import { X, Info, ArrowRight } from "phosphor-react"

interface ProjectSavedModalProps {
  isOpen: boolean
  onClose: () => void
  onGoToWorkSplit: () => void
}

export default function ProjectSavedModal({
  isOpen,
  onClose,
  onGoToWorkSplit,
}: ProjectSavedModalProps) {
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-2xs transition-opacity"
      />

      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 p-6 sm:p-7 space-y-5 text-center z-10 transition-all">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="mx-auto w-16 h-14 relative flex items-center justify-center pt-1">
          <svg
            width="68"
            height="56"
            viewBox="0 0 68 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="18" y="4" width="32" height="24" rx="3" fill="#E0E7FF" />
            <line
              x1="23"
              y1="10"
              x2="35"
              y2="10"
              stroke="#818CF8"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="23"
              y1="15"
              x2="43"
              y2="15"
              stroke="#A5B4FC"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M6 14C6 11.7909 7.79086 10 10 10H26L31 15H58C60.2091 15 62 16.7909 62 19V46C62 48.2091 60.2091 50 58 50H10C7.79086 50 6 48.2091 6 46V14Z"
              fill="url(#folder_grad)"
            />
            <circle
              cx="34"
              cy="32"
              r="10"
              fill="white"
              fillOpacity="0.25"
            />
            <circle cx="34" cy="32" r="8.5" fill="white" />
            <path
              d="M30.5 32L33 34.5L37.5 29.5"
              stroke="#7C3AED"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient
                id="folder_grad"
                x1="6"
                y1="10"
                x2="62"
                y2="50"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#9061F9" />
                <stop offset="1" stopColor="#6C2BD9" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="space-y-1.5">
          <h3 className="text-base sm:text-lg font-bold text-gray-900 leading-snug">
            Project & Work Allocation Saved
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-sm mx-auto">
            GK Gym Life Revamp has been saved successfully. You can now review
            and share the work allocation from Work Split.
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-[#F5F3FF] border border-purple-100 flex items-start gap-2.5 text-left">
          <Info
            size={16}
            weight="fill"
            className="text-[#7C3AED] shrink-0 mt-0.5"
          />
          <p className="text-xs text-purple-900 leading-relaxed">
            <span className="font-semibold">Note:</span> The work allocation has
            been saved, but it has not been shared with the Project Managers yet.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border border-gray-200 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onGoToWorkSplit}
            className="w-full py-2.5 px-4 rounded-xl bg-[#5B50EC] hover:bg-[#4E43E5] text-white text-xs sm:text-sm font-semibold shadow-md shadow-[#5B50EC]/25 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
          >
            <span>Go to Work Split</span>
            <ArrowRight size={14} weight="bold" />
          </button>
        </div>
      </div>
    </div>
  )
}
