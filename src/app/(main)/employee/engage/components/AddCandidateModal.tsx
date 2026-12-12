'use client'

import React, { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  CaretDown,
  CloudArrowUp,
  FileText,
  Plus,
  Trash,
  UserPlus,
  X,
} from 'phosphor-react'

export interface AddCandidatePayload {
  name: string
  email: string
  phone: string
  position: string
  experience: string
  currentCompany: string
  currentDesignation: string
  resumeName: string
  notes: string
}

interface AddCandidateModalProps {
  isOpen: boolean
  onClose: () => void
  jobPositions: string[]
  onSubmit: (payload: AddCandidatePayload) => void
}

const EXPERIENCE_OPTIONS = [
  'Fresher (0-1 Years)',
  '1 Year',
  '2 Years',
  '3 Years',
  '4 Years',
  '5 Years',
  '6+ Years',
]

export default function AddCandidateModal({
  isOpen,
  onClose,
  jobPositions,
  onSubmit,
}: AddCandidateModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [position, setPosition] = useState('')
  const [experience, setExperience] = useState('')
  const [currentCompany, setCurrentCompany] = useState('')
  const [currentDesignation, setCurrentDesignation] = useState('')
  const [resumeName, setResumeName] = useState('')
  const [notes, setNotes] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return
    setName('')
    setEmail('')
    setPhone('')
    setPosition('')
    setExperience('')
    setCurrentCompany('')
    setCurrentDesignation('')
    setResumeName('')
    setNotes('')
    setIsDragging(false)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || typeof document === 'undefined') return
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
  }, [isOpen, onClose])

  if (!isOpen || typeof document === 'undefined') return null

  const handleFileSelect = (file: File | undefined) => {
    if (!file) return
    setResumeName(file.name)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    handleFileSelect(file)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !phone.trim() || !position || !experience) return

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      position,
      experience,
      currentCompany: currentCompany.trim(),
      currentDesignation: currentDesignation.trim(),
      resumeName: resumeName || `${name.trim().toLowerCase().replace(/\s+/g, '_')}_resume.pdf`,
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
        aria-labelledby="add-candidate-modal-title"
        className="bg-white w-full max-w-xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <UserPlus size={20} weight="fill" />
            </div>
            <div className="min-w-0">
              <h2
                id="add-candidate-modal-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Add Candidate
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Manually add a candidate to the recruitment pipeline.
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
          <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-5 text-xs">
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#5B50EC]">Personal Information</h3>

              <div className="space-y-1.5">
                <label htmlFor="candidate-name-input" className="block font-semibold text-[#1A1625]">
                  Candidate Name <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  id="candidate-name-input"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter full name"
                  className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="candidate-email-input"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Email Address <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    id="candidate-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="candidate-phone-input"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Phone Number <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    id="candidate-phone-input"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 Enter phone number"
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-bold text-[#5B50EC]">Professional Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="candidate-position-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Position Applied For <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="candidate-position-select"
                      required
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="">Select job opening</option>
                      {jobPositions.map((job) => (
                        <option key={job} value={job}>
                          {job}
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
                    htmlFor="candidate-experience-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Experience <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="candidate-experience-select"
                      required
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="">Select experience</option>
                      {EXPERIENCE_OPTIONS.map((exp) => (
                        <option key={exp} value={exp}>
                          {exp}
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="candidate-company-input"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Current Company
                  </label>
                  <input
                    id="candidate-company-input"
                    type="text"
                    value={currentCompany}
                    onChange={(e) => setCurrentCompany(e.target.value)}
                    placeholder="Enter company name"
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="candidate-designation-input"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Current Designation
                  </label>
                  <input
                    id="candidate-designation-input"
                    type="text"
                    value={currentDesignation}
                    onChange={(e) => setCurrentDesignation(e.target.value)}
                    placeholder="Enter designation"
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block font-semibold text-[#1A1625]">
                  Upload Resume <span className="text-[#EF4444]">*</span>
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                  className="hidden"
                />
                {resumeName ? (
                  <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-[#D4CCF7] bg-[#FAF8FF]">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <FileText size={18} weight="fill" className="text-[#5B50EC] shrink-0" />
                      <span className="font-semibold text-[#1A1625] truncate">{resumeName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setResumeName('')
                        if (fileInputRef.current) fileInputRef.current.value = ''
                      }}
                      aria-label="Remove resume"
                      className="p-1 rounded-lg text-[#6B667D] hover:text-[#DC2626] hover:bg-[#FEE2E2] transition cursor-pointer shrink-0"
                    >
                      <Trash size={14} weight="bold" />
                    </button>
                  </div>
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        fileInputRef.current?.click()
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    className={`rounded-xl border border-dashed px-4 py-6 flex flex-col items-center justify-center text-center transition cursor-pointer ${
                      isDragging
                        ? 'border-[#5B50EC] bg-[#F3EEFF]'
                        : 'border-[#C7BDF7] bg-[#FAF8FF] hover:border-[#5B50EC]'
                    }`}
                  >
                    <CloudArrowUp size={22} weight="fill" className="text-[#5B50EC] mb-1.5" />
                    <p className="font-semibold text-[#5B50EC]">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-[11px] text-[#6B667D] mt-0.5">
                      PDF, DOC, DOCX (Max. 5 MB)
                    </p>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="candidate-notes-input" className="block font-semibold text-[#1A1625]">
                  Notes (Optional)
                </label>
                <textarea
                  id="candidate-notes-input"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any additional information about the candidate..."
                  className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
                />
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
              <Plus size={14} weight="bold" />
              <span>Add Candidate</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
