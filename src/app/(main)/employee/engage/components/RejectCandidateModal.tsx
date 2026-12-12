'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { CaretDown, X, XCircle } from 'phosphor-react'

export const REJECTION_REASONS = [
  'Insufficient Experience',
  'Not a Role Fit',
  'Evaluation Score - Below Threshold',
  'Withdrawn by Candidate',
  'Not a Cultural Fit',
  'Position Filled',
  'Salary Expectations Mismatch',
] as const

export interface RejectCandidateTarget {
  id: string
  initials: string
  name: string
  jobTitle: string
  experience: string
  stageLabel: string
  initialRemarks?: string
}

export interface RejectCandidatePayload {
  candidateId: string
  reason: string
  remarks: string
}

interface RejectCandidateModalProps {
  candidate: RejectCandidateTarget | null
  onClose: () => void
  onSubmit: (payload: RejectCandidatePayload) => void
}

export default function RejectCandidateModal({
  candidate,
  onClose,
  onSubmit,
}: RejectCandidateModalProps) {
  const [reason, setReason] = useState('')
  const [remarks, setRemarks] = useState('')

  useEffect(() => {
    if (!candidate) return
    setReason('')
    setRemarks(candidate.initialRemarks || '')
  }, [candidate])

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!reason) return

    onSubmit({
      candidateId: candidate.id,
      reason,
      remarks: remarks.trim(),
    })
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reject-candidate-modal-title"
        className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 pt-5 pb-3.5 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center shrink-0">
              <XCircle size={20} weight="regular" />
            </div>
            <div className="min-w-0">
              <h2
                id="reject-candidate-modal-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Reject Candidate
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Move this candidate to the Rejected stage with a reason.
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

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-5 py-4 space-y-4 text-xs">
            <div className="bg-[#F8F7FC] border border-[#EAE7F5] rounded-xl px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-white border border-[#EAE7F5] text-[#5B50EC] text-xs font-bold flex items-center justify-center shrink-0">
                  {candidate.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#1A1625] truncate">{candidate.name}</p>
                  <p className="text-[11px] text-[#6B667D] truncate">
                    {candidate.jobTitle} &middot; {candidate.experience} Experience
                  </p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold shrink-0">
                {candidate.stageLabel}
              </span>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="rejection-reason-select"
                className="block font-semibold text-[#1A1625]"
              >
                Rejection Reason <span className="text-[#EF4444]">*</span>
              </label>
              <div className="relative">
                <select
                  id="rejection-reason-select"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2.5 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  <option value="">Select a reason</option>
                  {REJECTION_REASONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <CaretDown
                  size={14}
                  weight="bold"
                  className="text-[#5C5870] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="rejection-remarks-textarea"
                className="block font-semibold text-[#1A1625]"
              >
                Remarks (Optional)
              </label>
              <textarea
                id="rejection-remarks-textarea"
                rows={4}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add additional context or feedback for future reference..."
                className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2.5 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
              />
            </div>
          </div>

          <div className="px-5 py-3.5 border-t border-[#EFEDF7] bg-white flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FE] text-xs font-semibold text-[#3D3850] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <XCircle size={14} weight="regular" />
              <span>Reject Candidate</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
