'use client'

import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Info, UserPlus, X } from 'phosphor-react'

export interface ConvertToEmployeeCandidate {
  id: string
  initials: string
  name: string
  jobTitle: string
  department: string
}

interface ConvertToEmployeeModalProps {
  candidate: ConvertToEmployeeCandidate | null
  onClose: () => void
  onConfirm: (candidateId: string) => void
}

export default function ConvertToEmployeeModal({
  candidate,
  onClose,
  onConfirm,
}: ConvertToEmployeeModalProps) {
  useEffect(() => {
    if (!candidate || typeof document === 'undefined') return
    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [candidate, onClose])

  if (!candidate || typeof document === 'undefined') return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="convert-employee-modal-title"
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-5 pb-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-[#5B50EC] text-white flex items-center justify-center shrink-0">
              <UserPlus size={20} weight="bold" />
            </div>
            <div className="min-w-0">
              <h2
                id="convert-employee-modal-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Convert to Employee
              </h2>
              <p className="text-xs text-[#6B667D] mt-1 leading-relaxed">
                Are you sure you want to convert this candidate to an employee?
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#6B667D] hover:text-[#1A1625] hover:bg-[#F5F3FF] transition cursor-pointer shrink-0"
          >
            <X size={16} weight="bold" />
          </button>
        </div>

        <div className="px-5 py-2 space-y-3 text-xs">
          <div className="bg-[#F8F7FC] border border-[#EAE7F5] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white border border-[#EAE7F5] text-[#5B50EC] text-xs font-bold flex items-center justify-center shrink-0">
                {candidate.initials}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#1A1625] truncate">{candidate.name}</p>
                <p className="text-[11px] text-[#6B667D] truncate">
                  {candidate.jobTitle} &middot; {candidate.department} Department
                </p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-semibold shrink-0">
              Selected
            </span>
          </div>

          <div className="bg-[#F5F3FF] border border-[#E6E0FA] rounded-xl px-3.5 py-2.5 flex items-start gap-2.5 text-[11px] text-[#3D3850] leading-relaxed">
            <Info size={15} weight="regular" className="text-[#5B50EC] shrink-0 mt-0.5" />
            <span>
              You&apos;ll be redirected to the employee registration flow to complete the
              onboarding.
            </span>
          </div>
        </div>

        <div className="px-5 py-4 mt-1 border-t border-[#EFEDF7] bg-white flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FE] text-xs font-semibold text-[#3D3850] transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm(candidate.id)
              onClose()
            }}
            className="px-4 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <UserPlus size={14} weight="bold" />
            <span>Continue to Registration</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
