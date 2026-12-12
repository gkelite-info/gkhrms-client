'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Briefcase,
  CalendarBlank,
  CaretDown,
  CheckCircle,
  CloudArrowUp,
  FilePdf,
  FileText,
  X,
} from 'phosphor-react'

export type OfferStatusType = 'Offer Sent' | 'Pending' | 'Accepted' | 'Declined'

export interface OfferDetailsCandidate {
  id: string
  initials: string
  name: string
  jobTitle: string
  department: string
  experience: string
  employmentType?: string
  offerStatus?: OfferStatusType
  annualCtc?: string
  offerLetterName?: string
  joiningDate?: string
  reportingTo?: string
  remarks?: string
}

export interface OfferDetailsPayload {
  candidateId: string
  department: string
  designation: string
  employmentType: string
  offerStatus: OfferStatusType
  annualCtc: string
  offerLetterName: string
  joiningDate: string
  reportingTo: string
  remarks: string
}

interface OfferDetailsModalProps {
  candidate: OfferDetailsCandidate | null
  onClose: () => void
  onSubmit: (payload: OfferDetailsPayload) => void
}

const DEPARTMENTS = ['Design', 'Technology', 'Human Resources', 'Product', 'Finance', 'Marketing']
const DESIGNATIONS = [
  'UI/UX Designer',
  'Frontend Developer',
  'QA Analyst',
  'HR Executive',
  'Product Analyst',
  'Finance Executive',
]
const EMPLOYMENT_TYPES = ['Full Time', 'Contract', 'Part Time', 'Internship']
const OFFER_STATUSES: OfferStatusType[] = ['Offer Sent', 'Pending', 'Accepted', 'Declined']
const REPORTING_MANAGERS = [
  'John Carter – Design Lead',
  'Eleanor Vance – HR Manager',
  'Marcus Reed – Engineering Manager',
  'Priya Nair – Tech Lead',
  'Sarah Jenkins – Product Head',
]

export default function OfferDetailsModal({
  candidate,
  onClose,
  onSubmit,
}: OfferDetailsModalProps) {
  const [department, setDepartment] = useState('Design')
  const [designation, setDesignation] = useState('UI/UX Designer')
  const [employmentType, setEmploymentType] = useState('Full Time')
  const [offerStatus, setOfferStatus] = useState<OfferStatusType>('Offer Sent')
  const [annualCtc, setAnnualCtc] = useState('12,00,000')
  const [offerLetterName, setOfferLetterName] = useState('')
  const [joiningDate, setJoiningDate] = useState('2027-01-04')
  const [reportingTo, setReportingTo] = useState(REPORTING_MANAGERS[0])
  const [remarks, setRemarks] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!candidate) return
    const safeName = candidate.name.replace(/\s+/g, '')
    setDepartment(candidate.department || 'Design')
    setDesignation(candidate.jobTitle || 'UI/UX Designer')
    setEmploymentType(candidate.employmentType || 'Full Time')
    setOfferStatus(candidate.offerStatus || 'Offer Sent')
    setAnnualCtc(candidate.annualCtc || '12,00,000')
    setOfferLetterName(candidate.offerLetterName || `Offer_Letter_${safeName}.pdf (1.2 MB)`)
    setJoiningDate('2027-01-04')
    setReportingTo(candidate.reportingTo || REPORTING_MANAGERS[0])
    setRemarks(candidate.remarks || '')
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

  const handleFileChange = (file: File | undefined) => {
    if (!file) return
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1)
    setOfferLetterName(`${file.name} (${sizeMb} MB)`)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!department || !designation || !employmentType || !offerStatus || !annualCtc.trim()) return

    onSubmit({
      candidateId: candidate.id,
      department,
      designation,
      employmentType,
      offerStatus,
      annualCtc: annualCtc.trim(),
      offerLetterName:
        offerLetterName || `Offer_Letter_${candidate.name.replace(/\s+/g, '')}.pdf`,
      joiningDate,
      reportingTo,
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
        aria-labelledby="offer-details-modal-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <FileText size={20} weight="fill" />
            </div>
            <div className="min-w-0">
              <h2
                id="offer-details-modal-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Offer &amp; Joining Details
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Add offer information and joining details for the selected candidate.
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
              <span className="px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-semibold shrink-0">
                Selected
              </span>
            </div>

            <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                <Briefcase size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <h3 className="text-xs font-bold text-[#1A1625]">Job &amp; Offer Information</h3>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label htmlFor="offer-dept-select" className="block font-semibold text-[#1A1625]">
                    Department <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="offer-dept-select"
                      required
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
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
                    htmlFor="offer-designation-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Designation <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="offer-designation-select"
                      required
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      {DESIGNATIONS.map((role) => (
                        <option key={role} value={role}>
                          {role}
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
                    htmlFor="offer-employment-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Employment Type <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="offer-employment-select"
                      required
                      value={employmentType}
                      onChange={(e) => setEmploymentType(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      {EMPLOYMENT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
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
                    htmlFor="offer-status-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Offer Status <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="offer-status-select"
                      required
                      value={offerStatus}
                      onChange={(e) => setOfferStatus(e.target.value as OfferStatusType)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      {OFFER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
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
                  <label htmlFor="offer-ctc-input" className="block font-semibold text-[#1A1625]">
                    Annual CTC (₹) <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    id="offer-ctc-input"
                    type="text"
                    required
                    value={annualCtc}
                    onChange={(e) => setAnnualCtc(e.target.value)}
                    placeholder="e.g., 12,00,000"
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block font-semibold text-[#1A1625]">
                    Offer Letter <span className="text-[#EF4444]">*</span>
                  </span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => handleFileChange(e.target.files?.[0])}
                    className="hidden"
                  />
                  {offerLetterName ? (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[#E2DFF0] bg-[#FAF9FD]">
                      <div className="flex items-center gap-2 min-w-0">
                        <FilePdf size={16} weight="fill" className="text-[#DC2626] shrink-0" />
                        <span className="font-medium text-[#1A1625] truncate">
                          {offerLetterName}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setOfferLetterName('')
                          if (fileInputRef.current) fileInputRef.current.value = ''
                        }}
                        aria-label="Remove offer letter"
                        className="p-0.5 rounded text-[#6B667D] hover:text-[#DC2626] transition cursor-pointer shrink-0"
                      >
                        <X size={13} weight="bold" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl border border-dashed border-[#C7BDF7] bg-[#FAF8FF] hover:border-[#5B50EC] text-[#5B50EC] font-semibold transition cursor-pointer"
                    >
                      <CloudArrowUp size={15} weight="fill" />
                      <span>Upload Offer Letter</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                <CalendarBlank size={15} weight="fill" className="text-[#5B50EC] shrink-0" />
                <h3 className="text-xs font-bold text-[#1A1625]">Joining Details</h3>
              </div>

              <div className="p-4 space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="offer-joining-date-input"
                      className="block font-semibold text-[#1A1625]"
                    >
                      Proposed Joining Date <span className="text-[#EF4444]">*</span>
                    </label>
                    <div className="relative">
                      <CalendarBlank
                        size={15}
                        weight="regular"
                        className="text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      />
                      <input
                        id="offer-joining-date-input"
                        type="date"
                        required
                        value={joiningDate}
                        onChange={(e) => setJoiningDate(e.target.value)}
                        className="w-full border border-[#E2DFF0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="offer-reporting-select"
                      className="block font-semibold text-[#1A1625]"
                    >
                      Reporting To
                    </label>
                    <div className="relative">
                      <select
                        id="offer-reporting-select"
                        value={reportingTo}
                        onChange={(e) => setReportingTo(e.target.value)}
                        className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        {REPORTING_MANAGERS.map((mgr) => (
                          <option key={mgr} value={mgr}>
                            {mgr}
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
                  <label
                    htmlFor="offer-remarks-textarea"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Remarks (Optional)
                  </label>
                  <textarea
                    id="offer-remarks-textarea"
                    rows={3}
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Add any additional notes (e.g., onboarding requirements, documents, etc.)..."
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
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
              <span>Save Details</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
