'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Briefcase,
  CalendarBlank,
  CaretDown,
  CheckCircle,
  Minus,
  PaperPlaneTilt,
  Plus,
  Stack,
  X,
} from 'phosphor-react'

export type JobModalStatus = 'Open' | 'Draft' | 'Closed'
export type JobEmploymentType = 'Full Time' | 'Contract' | 'Part Time' | 'Internship'

export interface JobOpeningFormPayload {
  title: string
  department: string
  designation: string
  employmentType: JobEmploymentType
  openings: number
  experience: string
  location: string
  deadline: string
  skills: string[]
  description: string
  status: JobModalStatus
}

interface CreateJobOpeningModalProps {
  isOpen: boolean
  onClose: () => void
  initialValues?: Partial<JobOpeningFormPayload> | null
  isEditing?: boolean
  onSubmit: (payload: JobOpeningFormPayload) => void
}

const DEPARTMENTS = ['Design', 'Technology', 'Human Resources', 'Product', 'Marketing', 'Sales']
const DESIGNATIONS = ['Designer', 'Employee', 'Senior Engineer', 'Team Lead', 'Manager']
const EXPERIENCE_RANGES = ['0-1 Years', '1-3 Years', '2-4 Years', '3-5 Years', '5+ Years']
const LOCATIONS = ['Hyderabad', 'Bengaluru', 'Pune', 'Mumbai', 'Remote']
const SKILL_SUGGESTIONS = [
  'Figma',
  'UI Design',
  'User Research',
  'React',
  'TypeScript',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'QA Testing',
  'HR Operations',
]

export default function CreateJobOpeningModal({
  isOpen,
  onClose,
  initialValues,
  isEditing = false,
  onSubmit,
}: CreateJobOpeningModalProps) {
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('')
  const [designation, setDesignation] = useState('')
  const [employmentType, setEmploymentType] = useState<JobEmploymentType>('Full Time')
  const [openings, setOpenings] = useState(1)
  const [experience, setExperience] = useState('')
  const [location, setLocation] = useState('')
  const [deadline, setDeadline] = useState('')
  const [skills, setSkills] = useState<string[]>(['Figma', 'UI Design', 'User Research'])
  const [skillInput, setSkillInput] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState<JobModalStatus>('Open')

  useEffect(() => {
    if (!isOpen) return
    setTitle(initialValues?.title || '')
    setDepartment(initialValues?.department || '')
    setDesignation(initialValues?.designation || '')
    setEmploymentType(initialValues?.employmentType || 'Full Time')
    setOpenings(initialValues?.openings || 1)
    setExperience(initialValues?.experience || '')
    setLocation(initialValues?.location || '')
    setDeadline(initialValues?.deadline || '')
    setSkills(
      initialValues?.skills && initialValues.skills.length > 0
        ? initialValues.skills
        : ['Figma', 'UI Design', 'User Research']
    )
    setDescription(initialValues?.description || '')
    setStatus(initialValues?.status || 'Open')
  }, [isOpen, initialValues])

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

  const handleAddSkill = (skill: string) => {
    const trimmed = skill.trim()
    if (!trimmed) return
    if (!skills.some((s) => s.toLowerCase() === trimmed.toLowerCase())) {
      setSkills((prev) => [...prev, trimmed])
    }
    setSkillInput('')
  }

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!title.trim()) return

    onSubmit({
      title: title.trim(),
      department: department || 'Technology',
      designation: designation || 'Employee',
      employmentType,
      openings: Math.max(1, openings),
      experience: experience || '2-4 Years',
      location: location || 'Hyderabad',
      deadline: deadline || '2026-12-31',
      skills,
      description: description.trim(),
      status,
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
        aria-labelledby="create-job-opening-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Briefcase size={20} weight="regular" />
            </div>
            <div className="min-w-0">
              <h2
                id="create-job-opening-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                {isEditing ? 'Edit Job Opening' : 'Create Job Opening'}
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                {isEditing
                  ? 'Update the job opening details and requirements.'
                  : 'Add a new job opening to attract and collect applications.'}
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
          <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-4">
            <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                <Briefcase size={16} weight="fill" className="text-[#5B50EC] shrink-0" />
                <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Job Information</h3>
              </div>

              <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                <div className="space-y-1.5">
                  <label htmlFor="job-title-input" className="block font-semibold text-[#1A1625]">
                    Job Title <span className="text-[#EF4444]">*</span>
                  </label>
                  <input
                    id="job-title-input"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., UI/UX Designer"
                    className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="job-dept-select" className="block font-semibold text-[#1A1625]">
                    Department <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="job-dept-select"
                      required
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="">Select Department</option>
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
                    htmlFor="job-designation-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Designation <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="job-designation-select"
                      required
                      value={designation}
                      onChange={(e) => setDesignation(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="">Select Designation</option>
                      {DESIGNATIONS.map((desig) => (
                        <option key={desig} value={desig}>
                          {desig}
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
                  <label htmlFor="job-type-select" className="block font-semibold text-[#1A1625]">
                    Employment Type <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="job-type-select"
                      value={employmentType}
                      onChange={(e) => setEmploymentType(e.target.value as JobEmploymentType)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="Full Time">Full Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Part Time">Part Time</option>
                      <option value="Internship">Internship</option>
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
                    htmlFor="job-openings-input"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Number of Openings <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="flex items-center border border-[#E2DFF0] rounded-xl overflow-hidden bg-white">
                    <input
                      id="job-openings-input"
                      type="number"
                      min={1}
                      max={100}
                      required
                      value={openings}
                      onChange={(e) =>
                        setOpenings(Math.max(1, Number.parseInt(e.target.value, 10) || 1))
                      }
                      className="flex-1 min-w-0 px-3 py-2 text-xs font-semibold text-[#1A1625] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setOpenings((prev) => Math.max(1, prev - 1))}
                      aria-label="Decrease openings"
                      className="px-2.5 py-2 border-l border-[#EFEDF7] text-[#5C5870] hover:bg-[#FAF9FD] cursor-pointer"
                    >
                      <Minus size={12} weight="bold" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenings((prev) => prev + 1)}
                      aria-label="Increase openings"
                      className="px-2.5 py-2 border-l border-[#EFEDF7] text-[#5C5870] hover:bg-[#FAF9FD] cursor-pointer"
                    >
                      <Plus size={12} weight="bold" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="job-exp-select" className="block font-semibold text-[#1A1625]">
                    Experience Required <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="job-exp-select"
                      required
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="">Select Experience Range</option>
                      {EXPERIENCE_RANGES.map((exp) => (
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

                <div className="space-y-1.5">
                  <label
                    htmlFor="job-location-select"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Location <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="job-location-select"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="">Select Location</option>
                      {LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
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
                    htmlFor="job-deadline-input"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Application Deadline <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <CalendarBlank
                      size={15}
                      weight="regular"
                      className="text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                      id="job-deadline-input"
                      type="date"
                      required
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-full border border-[#E2DFF0] rounded-xl pl-9 pr-3 py-2 text-xs text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                <Stack size={16} weight="fill" className="text-[#5B50EC] shrink-0" />
                <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">
                  Skills &amp; Requirements
                </h3>
              </div>

              <div className="p-4 space-y-3.5 text-xs">
                <div className="space-y-1.5">
                  <label className="block font-semibold text-[#1A1625]">
                    Required Skills <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="border border-[#E2DFF0] rounded-xl p-2 flex flex-wrap items-center gap-1.5 bg-white focus-within:border-[#5B50EC]">
                    {skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold"
                      >
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveSkill(skill)}
                          aria-label={`Remove ${skill}`}
                          className="hover:text-[#1A1625] cursor-pointer"
                        >
                          <X size={11} weight="bold" />
                        </button>
                      </span>
                    ))}
                    <input
                      type="text"
                      value={skillInput}
                      onChange={(e) => setSkillInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ',') {
                          e.preventDefault()
                          handleAddSkill(skillInput)
                        }
                      }}
                      placeholder="Add skill..."
                      className="flex-1 min-w-[100px] px-1.5 py-1 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none"
                    />
                    <select
                      value=""
                      onChange={(e) => handleAddSkill(e.target.value)}
                      aria-label="Quick add skill"
                      className="text-[11px] text-[#6B667D] bg-transparent focus:outline-none cursor-pointer pr-1"
                    >
                      <option value="">+ Add</option>
                      {SKILL_SUGGESTIONS.filter((s) => !skills.includes(s)).map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="job-requirements-textarea"
                    className="block font-semibold text-[#1A1625]"
                  >
                    Job Requirements / Description <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="border border-[#E2DFF0] rounded-xl bg-[#FAF9FD] focus-within:border-[#5B50EC] overflow-hidden">
                    <textarea
                      id="job-requirements-textarea"
                      rows={3}
                      maxLength={1000}
                      required
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the key responsibilities, qualifications, and requirements for this role.."
                      className="w-full bg-transparent px-3.5 py-2.5 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none resize-none"
                    />
                    <div className="px-3.5 pb-2 text-right text-[11px] text-[#6B667D]">
                      {description.length.toLocaleString()} / 1,000
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
              <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                <CheckCircle size={16} weight="fill" className="text-[#5B50EC] shrink-0" />
                <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Job Status</h3>
              </div>

              <div className="p-4">
                <button
                  type="button"
                  onClick={() => setStatus('Open')}
                  className="w-full text-left border border-[#5B50EC] bg-[#FAF9FF] rounded-xl p-3 flex items-start gap-2.5 transition cursor-pointer"
                >
                  <span className="mt-0.5 w-4 h-4 rounded-full border-2 border-[#5B50EC] flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-[#5B50EC]" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#1A1625]">Open</p>
                    <p className="text-[11px] text-[#6B667D] mt-0.5">
                      Publish now and start receiving applications
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-3.5 border-t border-[#EFEDF7] flex flex-wrap items-center justify-end gap-2.5 shrink-0 bg-white">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FD] text-xs font-semibold text-[#3D3850] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <PaperPlaneTilt size={14} weight="fill" />
              <span>{isEditing ? 'Save Changes' : 'Publish Opening'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
