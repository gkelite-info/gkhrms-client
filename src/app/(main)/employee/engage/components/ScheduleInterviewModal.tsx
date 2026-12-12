'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CalendarBlank,
  CaretDown,
  Clock,
  Info,
  LinkSimple,
  MapPin,
  VideoCamera,
  X,
} from 'phosphor-react'

export interface ScheduleInterviewCandidate {
  id: string
  initials: string
  name: string
  jobTitle: string
  experience: string
  stage: string
}

export interface ScheduleInterviewPayload {
  candidateId: string
  round: string
  interviewer: string
  date: string
  time: string
  mode: 'Online' | 'In Person'
  locationOrLink: string
  notes: string
}

interface ScheduleInterviewModalProps {
  candidate: ScheduleInterviewCandidate | null
  onClose: () => void
  onSubmit: (payload: ScheduleInterviewPayload) => void
}

const INTERVIEW_ROUNDS = [
  'Technical Round',
  'HR Screening',
  'Design Review',
  'System Design',
  'Final Round',
]

const INTERVIEWERS = [
  'John Carter – Design Lead',
  'Eleanor Vance – HR Manager',
  'Marcus Reed – Engineering Manager',
  'Priya Nair – Tech Lead',
  'Sarah Jenkins – Product Head',
]

const TIME_SLOTS = [
  '10:00 AM – 11:00 AM',
  '11:30 AM – 12:30 PM',
  '02:00 PM – 03:00 PM',
  '04:00 PM – 05:00 PM',
]

export default function ScheduleInterviewModal({
  candidate,
  onClose,
  onSubmit,
}: ScheduleInterviewModalProps) {
  const [round, setRound] = useState(INTERVIEW_ROUNDS[0])
  const [interviewer, setInterviewer] = useState(INTERVIEWERS[0])
  const [date, setDate] = useState('2026-12-12')
  const [time, setTime] = useState(TIME_SLOTS[1])
  const [mode, setMode] = useState<'Online' | 'In Person'>('Online')
  const [locationOrLink, setLocationOrLink] = useState('https://meet.google.com/abc-defg-hij')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (!candidate) return
    setRound(INTERVIEW_ROUNDS[0])
    setInterviewer(INTERVIEWERS[0])
    setDate('2026-12-12')
    setTime(TIME_SLOTS[1])
    setMode('Online')
    setLocationOrLink('https://meet.google.com/abc-defg-hij')
    setNotes('')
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

  const handleModeChange = (nextMode: 'Online' | 'In Person') => {
    setMode(nextMode)
    if (nextMode === 'Online' && !locationOrLink.startsWith('http')) {
      setLocationOrLink('https://meet.google.com/abc-defg-hij')
    } else if (nextMode === 'In Person' && locationOrLink.startsWith('http')) {
      setLocationOrLink('')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!round || !interviewer || !date || !time || !locationOrLink.trim()) return

    onSubmit({
      candidateId: candidate.id,
      round,
      interviewer,
      date,
      time,
      mode,
      locationOrLink: locationOrLink.trim(),
      notes: notes.trim(),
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
        aria-labelledby="schedule-interview-modal-title"
        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <CalendarBlank size={20} weight="fill" />
            </div>
            <div className="min-w-0">
              <h2
                id="schedule-interview-modal-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Schedule Interview
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Add interview details and move the candidate to the interview stage.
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
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold shrink-0">
                {candidate.stage}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="interview-round-select"
                  className="block font-semibold text-[#1A1625]"
                >
                  Interview Round <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <select
                    id="interview-round-select"
                    required
                    value={round}
                    onChange={(e) => setRound(e.target.value)}
                    className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    {INTERVIEW_ROUNDS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="interview-interviewer-select"
                  className="block font-semibold text-[#1A1625]"
                >
                  Interviewer <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <select
                    id="interview-interviewer-select"
                    required
                    value={interviewer}
                    onChange={(e) => setInterviewer(e.target.value)}
                    className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    {INTERVIEWERS.map((person) => (
                      <option key={person} value={person}>
                        {person}
                      </option>
                    ))}
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="interview-date-input"
                  className="block font-semibold text-[#1A1625]"
                >
                  Interview Date <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <CalendarBlank
                    size={15}
                    weight="regular"
                    className="text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <input
                    id="interview-date-input"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-[#E2DFF0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="interview-time-select"
                  className="block font-semibold text-[#1A1625]"
                >
                  Interview Time <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Clock
                    size={15}
                    weight="regular"
                    className="text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                  <select
                    id="interview-time-select"
                    required
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-9 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block font-semibold text-[#1A1625]">
                Interview Mode <span className="text-[#EF4444]">*</span>
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleModeChange('Online')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    mode === 'Online'
                      ? 'border-[#5B50EC] bg-[#F5F3FF] text-[#1A1625]'
                      : 'border-[#E2DFF0] bg-white text-[#3D3850] hover:bg-[#FAF9FE]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      mode === 'Online' ? 'border-[#5B50EC]' : 'border-[#CBD5E1]'
                    }`}
                  >
                    {mode === 'Online' && <span className="w-2 h-2 rounded-full bg-[#5B50EC]" />}
                  </span>
                  <VideoCamera
                    size={15}
                    weight="regular"
                    className={mode === 'Online' ? 'text-[#5B50EC]' : 'text-[#6B667D]'}
                  />
                  <span>Online</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleModeChange('In Person')}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    mode === 'In Person'
                      ? 'border-[#5B50EC] bg-[#F5F3FF] text-[#1A1625]'
                      : 'border-[#E2DFF0] bg-white text-[#3D3850] hover:bg-[#FAF9FE]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      mode === 'In Person' ? 'border-[#5B50EC]' : 'border-[#CBD5E1]'
                    }`}
                  >
                    {mode === 'In Person' && (
                      <span className="w-2 h-2 rounded-full bg-[#5B50EC]" />
                    )}
                  </span>
                  <MapPin
                    size={15}
                    weight="regular"
                    className={mode === 'In Person' ? 'text-[#5B50EC]' : 'text-[#6B667D]'}
                  />
                  <span>In Person</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="interview-location-link-input"
                className="block font-semibold text-[#1A1625]"
              >
                {mode === 'Online' ? 'Interview Link' : 'Interview Location'}{' '}
                <span className="text-[#EF4444]">*</span>
              </label>
              <div className="relative">
                {mode === 'Online' ? (
                  <LinkSimple
                    size={15}
                    weight="regular"
                    className="text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                ) : (
                  <MapPin
                    size={15}
                    weight="regular"
                    className="text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                )}
                <input
                  id="interview-location-link-input"
                  type={mode === 'Online' ? 'url' : 'text'}
                  required
                  value={locationOrLink}
                  onChange={(e) => setLocationOrLink(e.target.value)}
                  placeholder={
                    mode === 'Online'
                      ? 'https://meet.google.com/abc-defg-hij'
                      : 'Enter office address or meeting room'
                  }
                  className="w-full border border-[#E2DFF0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>
              {mode === 'Online' && (
                <p className="flex items-center gap-1.5 text-[11px] text-[#6B667D] pt-0.5">
                  <Info size={13} weight="regular" className="shrink-0" />
                  <span>Add Google Meet, Microsoft Teams, Zoom or any meeting link.</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="interview-notes-input"
                className="block font-semibold text-[#1A1625]"
              >
                Notes (Optional)
              </label>
              <textarea
                id="interview-notes-input"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any instructions or context for the interviewer..."
                className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
              />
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
              <CalendarBlank size={14} weight="regular" />
              <span>Schedule Interview</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
