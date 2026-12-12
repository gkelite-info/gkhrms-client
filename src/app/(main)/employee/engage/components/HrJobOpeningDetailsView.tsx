'use client'

import React, { useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookmarkSimple,
  Briefcase,
  Buildings,
  CalendarBlank,
  CaretDown,
  CheckCircle,
  Code,
  Eye,
  FileText,
  Globe,
  ListChecks,
  MagnifyingGlass,
  MapPin,
  PaperPlaneTilt,
  Star,
  UserPlus,
  UsersThree,
} from 'phosphor-react'
import CandidateDetailsModal, { type CandidateDetailData } from './CandidateDetailsModal'

export interface JobOpeningDetailData {
  id: string
  title: string
  department: string
  roleType: string
  status: 'Open' | 'Draft' | 'Closed'
  employmentType: 'Full Time' | 'Contract' | 'Part Time' | 'Internship'
  experience: string
  location: string
  skills: string[]
  openings: number
  deadline: string
  applications: number
  referred: number
  shortlisted: number
  description: string
}

interface PositionApplicant {
  id: string
  initials: string
  name: string
  email: string
  source: 'Employee Referral' | 'Direct' | 'Manually Added'
  appliedOn: string
  experience: string
  status: 'Shortlisted' | 'Interviewing' | 'Applied' | 'Selected' | 'Rejected'
}

interface HrJobOpeningDetailsViewProps {
  job: JobOpeningDetailData
  onBack: () => void
  onNavigateOrganization: () => void
  onNavigateMyTeam: () => void
}

const SAMPLE_APPLICANTS: PositionApplicant[] = [
  {
    id: 'APP-1',
    initials: 'AR',
    name: 'Aarav Rao',
    email: 'aarav.rao@email.com',
    source: 'Employee Referral',
    appliedOn: '10 Dec 2026',
    experience: '3.5 Years',
    status: 'Shortlisted',
  },
  {
    id: 'APP-2',
    initials: 'NS',
    name: 'Nisha Sharma',
    email: 'nisha.sharma@email.com',
    source: 'Direct',
    appliedOn: '09 Dec 2026',
    experience: '2.8 Years',
    status: 'Interviewing',
  },
  {
    id: 'APP-3',
    initials: 'RV',
    name: 'Rohan Verma',
    email: 'rohan.verma@email.com',
    source: 'Manually Added',
    appliedOn: '08 Dec 2026',
    experience: '4.1 Years',
    status: 'Applied',
  },
]

const STATUS_BADGE_MAP: Record<JobOpeningDetailData['status'], { badge: string; dot: string }> = {
  Open: { badge: 'bg-[#DCFCE7] text-[#15803D]', dot: 'bg-[#16A34A]' },
  Draft: { badge: 'bg-[#FEF3C7] text-[#B45309]', dot: 'bg-[#F59E0B]' },
  Closed: { badge: 'bg-[#F1F5F9] text-[#475569]', dot: 'bg-[#64748B]' },
}

const APPLICANT_STATUS_STYLES: Record<PositionApplicant['status'], string> = {
  Shortlisted: 'bg-[#EEF2FF] text-[#4F46E5]',
  Interviewing: 'bg-[#FEF3C7] text-[#B45309]',
  Applied: 'bg-[#F3EEFF] text-[#5B50EC]',
  Selected: 'bg-[#DCFCE7] text-[#15803D]',
  Rejected: 'bg-[#FEE2E2] text-[#DC2626]',
}

export default function HrJobOpeningDetailsView({
  job,
  onBack,
  onNavigateOrganization,
  onNavigateMyTeam,
}: HrJobOpeningDetailsViewProps) {
  const [applicants, setApplicants] = useState<PositionApplicant[]>(SAMPLE_APPLICANTS)
  const [selectedApplicant, setSelectedApplicant] = useState<CandidateDetailData | null>(null)
  const [globalSearch, setGlobalSearch] = useState('')
  const [candidateSearch, setCandidateSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | PositionApplicant['status']>('All')

  const filteredApplicants = useMemo(() => {
    const q = (candidateSearch || globalSearch).trim().toLowerCase()
    return applicants.filter((app) => {
      if (statusFilter !== 'All' && app.status !== statusFilter) return false
      if (!q) return true
      return (
        app.name.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.source.toLowerCase().includes(q)
      )
    })
  }, [applicants, candidateSearch, globalSearch, statusFilter])

  const updateApplicantStatus = (id: string, nextStatus: PositionApplicant['status']) => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: nextStatus } : app))
    )
  }

  const statusStyle = STATUS_BADGE_MAP[job.status]
  const interviewingCount = Math.max(1, Math.min(job.shortlisted, 3))
  const selectedCount = job.status === 'Closed' ? 1 : job.applications > 0 ? 1 : 0

  return (
    <div className="w-full flex flex-col gap-3.5 h-full min-h-0 overflow-y-auto custom-scrollbar pr-0.5 select-none">
      <div className="w-full bg-white rounded-full px-3 py-2 sm:px-4 sm:py-2.5 shadow-xs border border-gray-100/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-hide">
          <button
            type="button"
            onClick={onNavigateOrganization}
            className="px-4 sm:px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap"
          >
            Organization
          </button>
          <button
            type="button"
            onClick={onNavigateMyTeam}
            className="px-4 sm:px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap"
          >
            My Team
          </button>
          <button
            type="button"
            onClick={onBack}
            className="px-4 sm:px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#5B50EC] text-white shadow-2xs whitespace-nowrap"
          >
            Hiring
          </button>
        </div>

        <div className="flex items-center gap-2.5 px-3 py-1.5 flex-1 max-w-[380px] sm:border-l sm:border-gray-100">
          <MagnifyingGlass size={16} weight="bold" className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search People or teams in engage"
            className="w-full bg-transparent text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to hiring list"
          className="w-9 h-9 rounded-full bg-white hover:bg-[#F3EEFF] border border-[#EAE7F5] text-[#3D3850] hover:text-[#5B50EC] flex items-center justify-center transition cursor-pointer shrink-0 shadow-2xs"
        >
          <ArrowLeft size={16} weight="bold" />
        </button>

        <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
          <Briefcase size={18} weight="fill" />
        </div>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-[#1A1625] leading-tight">
            Job Opening Details
          </h1>
          <p className="text-xs text-[#6B667D] mt-0.5">
            View complete details of the job opening, requirements, candidate pipeline, and
            applications.
          </p>
        </div>
      </div>

      <div className="bg-white border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
            <Code size={18} weight="bold" />
          </div>
          <h2 className="text-sm sm:text-base font-bold text-[#1A1625]">{job.title}</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-[#F1EFF8] text-xs">
          <div className="flex items-start gap-2 min-w-0">
            <Buildings size={15} weight="regular" className="text-[#5B50EC] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#6B667D]">Department</p>
              <p className="font-bold text-[#1A1625] truncate mt-0.5">{job.department}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 min-w-0">
            <Briefcase size={15} weight="regular" className="text-[#5B50EC] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#6B667D]">Designation</p>
              <p className="font-bold text-[#1A1625] truncate mt-0.5">{job.roleType}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 min-w-0">
            <UsersThree size={15} weight="regular" className="text-[#5B50EC] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#6B667D]">Openings</p>
              <p className="font-bold text-[#1A1625] mt-0.5">{job.openings}</p>
            </div>
          </div>

          <div className="space-y-1 min-w-0">
            <p className="text-[11px] text-[#6B667D]">Status</p>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle.badge}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
              {job.status}
            </span>
          </div>

          <div className="flex items-start gap-2 min-w-0">
            <CalendarBlank
              size={15}
              weight="regular"
              className="text-[#5B50EC] shrink-0 mt-0.5"
            />
            <div className="min-w-0">
              <p className="text-[11px] text-[#6B667D]">Deadline</p>
              <p className="font-bold text-[#1A1625] truncate mt-0.5">{job.deadline}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 min-w-0">
            <Briefcase size={15} weight="regular" className="text-[#5B50EC] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-[11px] text-[#6B667D]">Employment Type</p>
              <p className="font-bold text-[#1A1625] truncate mt-0.5">{job.employmentType}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 shrink-0">
        <div className="lg:col-span-7 bg-white border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2">
            <FileText size={16} weight="fill" className="text-[#5B50EC] shrink-0" />
            <h3 className="text-sm font-bold text-[#1A1625]">Job Information</h3>
          </div>

          <div className="divide-y divide-[#F1EFF8] text-xs">
            <div className="py-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="w-36 shrink-0 flex items-center gap-2 text-[#6B667D]">
                <Briefcase size={14} weight="regular" className="text-[#5B50EC]" />
                <span>Experience</span>
              </div>
              <span className="font-bold text-[#1A1625]">{job.experience}</span>
            </div>

            <div className="py-3 flex flex-col sm:flex-row sm:items-start gap-2">
              <div className="w-36 shrink-0 flex items-center gap-2 text-[#6B667D] pt-0.5">
                <Star size={14} weight="regular" className="text-[#5B50EC]" />
                <span>Skills</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(job.skills.length > 0
                  ? job.skills
                  : ['Figma', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems']
                ).map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="py-3 flex flex-col sm:flex-row sm:items-start gap-2">
              <div className="w-36 shrink-0 flex items-center gap-2 text-[#6B667D] pt-0.5">
                <ListChecks size={14} weight="regular" className="text-[#5B50EC]" />
                <span>Requirements</span>
              </div>
              <p className="text-[#3D3850] leading-relaxed flex-1">{job.description}</p>
            </div>

            <div className="pt-3 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="w-36 shrink-0 flex items-center gap-2 text-[#6B667D]">
                <MapPin size={14} weight="regular" className="text-[#5B50EC]" />
                <span>Location</span>
              </div>
              <span className="font-bold text-[#1A1625]">{job.location || 'Hyderabad / Hybrid'}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2">
            <UsersThree size={16} weight="fill" className="text-[#5B50EC] shrink-0" />
            <h3 className="text-sm font-bold text-[#1A1625]">Candidate Summary</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-[#F7F5FF] border border-[#EAE4FF] rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shrink-0">
                <UsersThree size={16} weight="fill" />
              </div>
              <div>
                <p className="text-[11px] text-[#6B667D]">Total Applications</p>
                <p className="text-base font-bold text-[#1A1625]">{job.applications}</p>
              </div>
            </div>

            <div className="bg-[#F7F5FF] border border-[#EAE4FF] rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shrink-0">
                <UserPlus size={16} weight="fill" />
              </div>
              <div>
                <p className="text-[11px] text-[#6B667D]">Referred</p>
                <p className="text-base font-bold text-[#1A1625]">{job.referred}</p>
              </div>
            </div>

            <div className="bg-[#FAF9FD] border border-[#EFEDF7] rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white text-[#4F46E5] flex items-center justify-center shrink-0">
                <BookmarkSimple size={16} weight="fill" />
              </div>
              <div>
                <p className="text-[11px] text-[#6B667D]">Shortlisted</p>
                <p className="text-base font-bold text-[#1A1625]">{job.shortlisted}</p>
              </div>
            </div>

            <div className="bg-[#FFF8EE] border border-[#FDE8CC] rounded-xl p-3.5 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white text-[#D97706] flex items-center justify-center shrink-0">
                <CalendarBlank size={16} weight="fill" />
              </div>
              <div>
                <p className="text-[11px] text-[#6B667D]">Interviewing</p>
                <p className="text-base font-bold text-[#1A1625]">{interviewingCount}</p>
              </div>
            </div>

            <div className="bg-[#EFFBF4] border border-[#D7F5E3] rounded-xl p-3.5 flex items-center gap-3 sm:col-span-1">
              <div className="w-8 h-8 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shrink-0">
                <CheckCircle size={16} weight="fill" />
              </div>
              <div>
                <p className="text-[11px] text-[#6B667D]">Selected</p>
                <p className="text-base font-bold text-[#1A1625]">{selectedCount}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <UsersThree size={16} weight="fill" className="text-[#5B50EC] shrink-0" />
            <h3 className="text-sm font-bold text-[#1A1625]">Applications for this Position</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <MagnifyingGlass
                size={14}
                weight="bold"
                className="text-[#6B667D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={candidateSearch}
                onChange={(e) => setCandidateSearch(e.target.value)}
                placeholder="Search by candidate name..."
                className="w-full border border-[#E2DFF0] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as 'All' | PositionApplicant['status'])
                }
                aria-label="Filter applications"
                className="appearance-none border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-1.5 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
              >
                <option value="All">Filter</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Applied">Applied</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
              <CaretDown
                size={14}
                weight="bold"
                className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>
          </div>
        </div>

        <div className="max-h-[360px] overflow-y-auto overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
          <table className="w-full min-w-[740px] text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-[#FAF9FD]">
              <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#6B667D]">
                <th className="py-3 px-4">Candidate</th>
                <th className="py-3 px-4">Source</th>
                <th className="py-3 px-4">Applied On</th>
                <th className="py-3 px-4">Experience</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFF8] text-xs">
              {filteredApplicants.map((app) => (
                <tr key={app.id} className="hover:bg-[#FAF9FE] transition">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold flex items-center justify-center shrink-0">
                        {app.initials}
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold text-[#1A1625] truncate">{app.name}</p>
                        <p className="text-[11px] text-[#6B667D] truncate">{app.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        app.source === 'Manually Added'
                          ? 'bg-[#F1F5F9] text-[#475569]'
                          : 'bg-[#EEF2FF] text-[#4F46E5]'
                      }`}
                    >
                      {app.source === 'Employee Referral' ? (
                        <UsersThree size={13} weight="fill" />
                      ) : app.source === 'Direct' ? (
                        <Globe size={13} weight="fill" />
                      ) : (
                        <UserPlus size={13} weight="bold" />
                      )}
                      {app.source}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">{app.appliedOn}</td>
                  <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">{app.experience}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        APPLICANT_STATUS_STYLES[app.status]
                      }`}
                    >
                      {app.status === 'Shortlisted' ? (
                        <BookmarkSimple size={12} weight="fill" />
                      ) : app.status === 'Interviewing' ? (
                        <CalendarBlank size={12} weight="fill" />
                      ) : (
                        <PaperPlaneTilt size={12} weight="fill" />
                      )}
                      {app.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedApplicant({
                          id: app.id,
                          initials: app.initials,
                          name: app.name,
                          email: app.email,
                          position: job.title,
                          department: job.department,
                          source: app.source,
                          experience: app.experience,
                          appliedDate: app.appliedOn,
                          stage: app.status,
                          status: app.status,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white text-[11px] font-semibold transition cursor-pointer"
                    >
                      <Eye size={12} weight="fill" />
                      <span>View</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CandidateDetailsModal
        candidate={selectedApplicant}
        onClose={() => setSelectedApplicant(null)}
        onShortlist={(id) => updateApplicantStatus(id, 'Shortlisted')}
        onMoveToInterview={(id) => updateApplicantStatus(id, 'Interviewing')}
        onSelectCandidate={(id) => updateApplicantStatus(id, 'Selected')}
        onReject={(id) => updateApplicantStatus(id, 'Rejected')}
      />
    </div>
  )
}
