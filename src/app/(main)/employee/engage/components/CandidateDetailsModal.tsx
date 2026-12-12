'use client'

import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  Briefcase,
  Buildings,
  CalendarBlank,
  CheckCircle,
  EnvelopeSimple,
  FilePdf,
  Globe,
  GraduationCap,
  Note,
  Phone,
  ThumbsUp,
  UserPlus,
  UsersThree,
  X,
  XCircle,
} from 'phosphor-react'

export interface CandidateDetailData {
  id: string
  initials: string
  name: string
  email: string
  phone?: string
  position: string
  department?: string
  source: 'Employee Referral' | 'Direct' | 'Manually Added'
  experience: string
  appliedDate: string
  stage: string
  status: string
  currentCompany?: string
  currentDesignation?: string
  resumeName?: string
  notes?: string
}

interface CandidateDetailsModalProps {
  candidate: CandidateDetailData | null
  onClose: () => void
  onShortlist?: (id: string) => void
  onMoveToInterview?: (id: string) => void
  onSelectCandidate?: (id: string) => void
  onReject?: (id: string) => void
}

const STAGE_BADGE_MAP: Record<string, string> = {
  Applied: 'bg-[#EEF2FF] text-[#4F46E5]',
  Shortlisted: 'bg-[#F3EEFF] text-[#5B50EC]',
  Interview: 'bg-[#FEF3C7] text-[#B45309]',
  Interviewing: 'bg-[#FEF3C7] text-[#B45309]',
  Selected: 'bg-[#DCFCE7] text-[#15803D]',
  Offered: 'bg-[#DCFCE7] text-[#15803D]',
  Rejected: 'bg-[#FEE2E2] text-[#DC2626]',
}

export default function CandidateDetailsModal({
  candidate,
  onClose,
  onShortlist,
  onMoveToInterview,
  onSelectCandidate,
  onReject,
}: CandidateDetailsModalProps) {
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

  const stageStyle = STAGE_BADGE_MAP[candidate.stage] || 'bg-[#F3EEFF] text-[#5B50EC]'
  const statusStyle = STAGE_BADGE_MAP[candidate.status] || 'bg-[#F1F5F9] text-[#475569]'

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="candidate-details-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-full bg-[#F3EEFF] text-[#5B50EC] font-bold text-sm flex items-center justify-center shrink-0">
              {candidate.initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="candidate-details-title"
                  className="text-base font-bold text-[#1A1625] leading-tight truncate"
                >
                  {candidate.name}
                </h2>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${stageStyle}`}>
                  {candidate.stage}
                </span>
              </div>
              <p className="text-xs text-[#6B667D] mt-0.5 truncate">
                {candidate.position}
                {candidate.department ? ` · ${candidate.department}` : ''}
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

        <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-4 text-xs">
          <div className="border border-[#EAE7F5] rounded-2xl p-4 space-y-3 bg-[#FAF9FD]">
            <h3 className="text-xs font-bold text-[#5B50EC]">Contact &amp; Application Info</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <EnvelopeSimple size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Email Address</p>
                  <p className="font-semibold text-[#1A1625] truncate">{candidate.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <Phone size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Phone Number</p>
                  <p className="font-semibold text-[#1A1625] truncate">
                    {candidate.phone || '+91 98765 43210'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <CalendarBlank size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Applied On</p>
                  <p className="font-semibold text-[#1A1625]">{candidate.appliedDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                {candidate.source === 'Employee Referral' ? (
                  <UsersThree size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                ) : candidate.source === 'Direct' ? (
                  <Globe size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                ) : (
                  <UserPlus size={15} weight="bold" className="text-[#475569] shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Source</p>
                  <p className="font-semibold text-[#1A1625]">{candidate.source}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl p-4 space-y-3 bg-white">
            <h3 className="text-xs font-bold text-[#5B50EC]">Professional Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <GraduationCap size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Total Experience</p>
                  <p className="font-semibold text-[#1A1625]">{candidate.experience}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <Briefcase size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Current Status</p>
                  <span
                    className={`inline-block mt-0.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle}`}
                  >
                    {candidate.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <Buildings size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Current Company</p>
                  <p className="font-semibold text-[#1A1625] truncate">
                    {candidate.currentCompany || 'Not specified'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <Briefcase size={15} weight="regular" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B667D]">Current Designation</p>
                  <p className="font-semibold text-[#1A1625] truncate">
                    {candidate.currentDesignation || candidate.position}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl p-4 space-y-2.5 bg-white">
            <h3 className="text-xs font-bold text-[#5B50EC]">Resume</h3>
            <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#FAF8FF] border border-[#E6E0FA]">
              <div className="flex items-center gap-2.5 min-w-0">
                <FilePdf size={20} weight="fill" className="text-[#5B50EC] shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-[#1A1625] truncate">
                    {candidate.resumeName ||
                      `${candidate.name.toLowerCase().replace(/\s+/g, '_')}_resume.pdf`}
                  </p>
                  <p className="text-[11px] text-[#6B667D]">PDF Document</p>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold shrink-0">
                Attached
              </span>
            </div>
          </div>

          {candidate.notes && (
            <div className="border border-[#EAE7F5] rounded-2xl p-4 space-y-2 bg-white">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#5B50EC]">
                <Note size={14} weight="fill" />
                <span>Notes</span>
              </div>
              <p className="text-[#3D3850] leading-relaxed">{candidate.notes}</p>
            </div>
          )}
        </div>

        <div className="px-4 sm:px-6 py-3.5 border-t border-[#EFEDF7] bg-white flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            {onShortlist && candidate.stage !== 'Shortlisted' && candidate.stage !== 'Rejected' && (
              <button
                type="button"
                onClick={() => {
                  onShortlist(candidate.id)
                  onClose()
                }}
                className="px-3 py-1.5 rounded-xl bg-[#EEF2FF] hover:bg-[#4F46E5] text-[#4F46E5] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <ThumbsUp size={13} weight="bold" />
                <span>Shortlist</span>
              </button>
            )}

            {onMoveToInterview &&
              candidate.stage !== 'Interview' &&
              candidate.stage !== 'Interviewing' &&
              candidate.stage !== 'Rejected' && (
                <button
                  type="button"
                  onClick={() => {
                    onMoveToInterview(candidate.id)
                    onClose()
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#FEF3C7] hover:bg-[#D97706] text-[#B45309] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <CalendarBlank size={13} weight="fill" />
                  <span>Move to Interview</span>
                </button>
              )}

            {onSelectCandidate &&
              candidate.stage !== 'Selected' &&
              candidate.stage !== 'Rejected' && (
                <button
                  type="button"
                  onClick={() => {
                    onSelectCandidate(candidate.id)
                    onClose()
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[#DCFCE7] hover:bg-[#16A34A] text-[#15803D] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <CheckCircle size={13} weight="fill" />
                  <span>Select</span>
                </button>
              )}

            {onReject && candidate.stage !== 'Rejected' && (
              <button
                type="button"
                onClick={() => {
                  onReject(candidate.id)
                  onClose()
                }}
                className="px-3 py-1.5 rounded-xl bg-[#FEE2E2] hover:bg-[#DC2626] text-[#DC2626] hover:text-white text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <XCircle size={13} weight="fill" />
                <span>Reject</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FE] text-xs font-semibold text-[#3D3850] transition cursor-pointer ml-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
