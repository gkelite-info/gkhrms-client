'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CalendarBlank,
  CheckCircle,
  Clock,
  MapPin,
  Star,
  User,
  VideoCamera,
  X,
} from 'phosphor-react'

export type InterviewResultDecision =
  | 'Move to Next Round'
  | 'Select Candidate'
  | 'On Hold'
  | 'Reject Candidate'

export interface UpdateInterviewCandidate {
  id: string
  initials: string
  name: string
  jobTitle: string
  experience: string
  round: string
  dateTime: string
  mode: 'Online' | 'In Person'
  interviewer: string
}

export interface UpdateInterviewResultPayload {
  candidateId: string
  decision: InterviewResultDecision
  rating: number
  feedback: string
}

interface UpdateInterviewResultModalProps {
  candidate: UpdateInterviewCandidate | null
  onClose: () => void
  onSubmit: (payload: UpdateInterviewResultPayload) => void
}

const RESULT_OPTIONS: {
  value: InterviewResultDecision
  title: string
  description: string
}[] = [
  {
    value: 'Move to Next Round',
    title: 'Move to Next Round',
    description: 'Schedule another interview for the candidate.',
  },
  {
    value: 'Select Candidate',
    title: 'Select Candidate',
    description: 'Candidate successfully cleared all required rounds.',
  },
  {
    value: 'On Hold',
    title: 'On Hold',
    description: 'Keep the candidate in the interview stage.',
  },
  {
    value: 'Reject Candidate',
    title: 'Reject Candidate',
    description: 'Move the candidate to the Rejected tab.',
  },
]

export default function UpdateInterviewResultModal({
  candidate,
  onClose,
  onSubmit,
}: UpdateInterviewResultModalProps) {
  const [decision, setDecision] = useState<InterviewResultDecision>('Select Candidate')
  const [rating, setRating] = useState(4)
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    if (!candidate) return
    setDecision('Select Candidate')
    setRating(4)
    setFeedback('')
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

  const [datePart, timePart] = candidate.dateTime.split(',').map((s) => s.trim())

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!feedback.trim()) return

    onSubmit({
      candidateId: candidate.id,
      decision,
      rating,
      feedback: feedback.trim(),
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
        aria-labelledby="update-interview-result-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <CalendarBlank size={20} weight="fill" />
            </div>
            <div className="min-w-0">
              <h2
                id="update-interview-result-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Update Interview Result
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Add interview feedback and choose the next step for the candidate.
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
          <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-4 text-xs">
            <div className="bg-[#F8F7FC] border border-[#EAE7F5] rounded-2xl p-3.5 space-y-3">
              <div className="flex items-center justify-between gap-3">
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
                <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold shrink-0">
                  {candidate.round}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2.5 border-t border-[#EAE7F5]">
                <div className="flex items-start gap-2 min-w-0">
                  <CalendarBlank size={14} weight="regular" className="text-[#5B50EC] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] text-[#6B667D]">Interview Date</p>
                    <p className="font-semibold text-[#1A1625] truncate">{datePart || '12 Dec 2026'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 min-w-0">
                  <Clock size={14} weight="regular" className="text-[#5B50EC] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] text-[#6B667D]">Time</p>
                    <p className="font-semibold text-[#1A1625] truncate">
                      {timePart || '11:30 AM – 12:30 PM'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2 min-w-0">
                  {candidate.mode === 'Online' ? (
                    <VideoCamera size={14} weight="regular" className="text-[#5B50EC] mt-0.5 shrink-0" />
                  ) : (
                    <MapPin size={14} weight="regular" className="text-[#5B50EC] mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-[10px] text-[#6B667D]">Mode</p>
                    <p className="font-semibold text-[#1A1625] truncate">{candidate.mode}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2 min-w-0">
                  <User size={14} weight="regular" className="text-[#5B50EC] mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] text-[#6B667D]">Interviewer</p>
                    <p className="font-semibold text-[#1A1625] truncate">{candidate.interviewer}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <span className="block font-semibold text-[#1A1625]">
                  Interview Result <span className="text-[#EF4444]">*</span>
                </span>
                <div className="space-y-2">
                  {RESULT_OPTIONS.map((opt) => {
                    const isSelected = decision === opt.value
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setDecision(opt.value)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition cursor-pointer flex items-start gap-2.5 ${
                          isSelected
                            ? 'border-[#5B50EC] bg-[#F5F3FF]'
                            : 'border-[#E2DFF0] bg-white hover:bg-[#FAF9FE]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#5B50EC]' : 'border-[#CBD5E1]'
                          }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-[#5B50EC]" />}
                        </span>
                        <div className="min-w-0">
                          <p className="font-bold text-[#1A1625] leading-tight">{opt.title}</p>
                          <p className="text-[11px] text-[#6B667D] mt-0.5 leading-snug">
                            {opt.description}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="space-y-3 flex flex-col">
                <div className="space-y-1.5">
                  <span className="block font-semibold text-[#1A1625]">Rating (Optional)</span>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5`}
                        className="p-0.5 cursor-pointer transition hover:scale-110"
                      >
                        <Star
                          size={18}
                          weight={starValue <= rating ? 'fill' : 'regular'}
                          className={starValue <= rating ? 'text-[#5B50EC]' : 'text-[#94A3B8]'}
                        />
                      </button>
                    ))}
                    <span className="ml-2 px-2 py-0.5 rounded-md bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold">
                      {rating.toFixed(1)} / 5
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5 flex-1 flex flex-col">
                  <label
                    htmlFor="interview-feedback-textarea"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Interview Feedback <span className="text-[#EF4444]">*</span>
                  </label>
                  <textarea
                    id="interview-feedback-textarea"
                    required
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Good design thinking and problem-solving approach. Strong portfolio and clear communication."
                    className="w-full flex-1 min-h-[165px] border border-[#E2DFF0] rounded-xl px-3 py-2.5 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-3.5 border-t border-[#EFEDF7] bg-white flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FE] text-xs font-semibold text-[#3D3850] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <CheckCircle size={14} weight="regular" />
              <span>Save Result</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
