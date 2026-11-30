"use client"

import React, { useState, useMemo } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import {
  MagnifyingGlass,
  CaretDown,
  X,
  CheckCircle,
} from "phosphor-react"

interface JobOpening {
  id: number
  title: string
  department: string
  experience: string
  positions: string
  location: string
}

interface SubmittedReferral {
  id: string
  candidateName: string
  jobTitle: string
  date: string
  status: string
}

const INITIAL_JOBS: JobOpening[] = [
  {
    id: 1,
    title: "UI/UX Designer",
    department: "Design",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 2,
    title: "Backend Developer",
    department: "Engineer",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 3,
    title: "Marketing Manager",
    department: "Design",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 4,
    title: "Data Scientist",
    department: "Data Science",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 5,
    title: "Backend Developer",
    department: "Engineer",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 6,
    title: "Marketing Manager",
    department: "Design",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 7,
    title: "Data Scientist",
    department: "Data Science",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 8,
    title: "Marketing Manager",
    department: "Design",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
  {
    id: 9,
    title: "Data Scientist",
    department: "Data Science",
    experience: "2-4 Years",
    positions: "4 Positions",
    location: "Hyderabad",
  },
]

const DEPARTMENTS = ["Department", "Design", "Engineer", "Data Science"]
const EXPERIENCES = ["Experience", "0-2 Years", "2-4 Years", "4-6 Years", "6+ Years"]
const LOCATIONS = ["Location", "Hyderabad", "Bangalore", "Pune", "Remote"]

export default function EngageHiringView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [selectedDept, setSelectedDept] = useState("Department")
  const [selectedExp, setSelectedExp] = useState("Experience")
  const [selectedLoc, setSelectedLoc] = useState("Location")
  const [openDropdown, setOpenDropdown] = useState<"dept" | "exp" | "loc" | null>(null)
  const [searchQuery, setSearchQuery] = useState("")

  const [hiringSubTab, setHiringSubTab] = useState<"referrals" | "applications">("referrals")
  const [submittedReferrals, setSubmittedReferrals] = useState<SubmittedReferral[]>([])

  const [referModalOpen, setReferModalOpen] = useState(false)
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null)
  const [candidateName, setCandidateName] = useState("")
  const [candidateEmail, setCandidateEmail] = useState("")
  const [candidatePhone, setCandidatePhone] = useState("")
  const [referSuccess, setReferSuccess] = useState(false)

  const handleBackToOrganization = () => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.delete("tab")
    params.delete("chat")
    params.delete("view")
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ""}`, { scroll: false })
  }

  const filteredJobs = useMemo(() => {
    return INITIAL_JOBS.filter((job) => {
      if (selectedDept !== "Department" && job.department !== selectedDept) return false
      if (selectedExp !== "Experience" && job.experience !== selectedExp) return false
      if (selectedLoc !== "Location" && job.location !== selectedLoc) return false
      if (
        searchQuery.trim() &&
        !job.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !job.department.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [selectedDept, selectedExp, selectedLoc, searchQuery])

  const handleOpenRefer = (job: JobOpening) => {
    setSelectedJob(job)
    setCandidateName("")
    setCandidateEmail("")
    setCandidatePhone("")
    setReferSuccess(false)
    setReferModalOpen(true)
  }

  const handleSubmitReferral = (e: React.FormEvent) => {
    e.preventDefault()
    if (!candidateName.trim() || !candidateEmail.trim() || !selectedJob) return

    const newRef: SubmittedReferral = {
      id: `ref-${Date.now()}`,
      candidateName: candidateName.trim(),
      jobTitle: selectedJob.title,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "In Review",
    }

    setSubmittedReferrals((prev) => [newRef, ...prev])
    setReferSuccess(true)
    setTimeout(() => {
      setReferModalOpen(false)
      setReferSuccess(false)
    }, 1200)
  }

  return (
    <div className="w-full flex flex-col gap-3 h-full min-h-0 select-none">
      <div className="w-full bg-white rounded-full px-3 py-2 sm:px-4 sm:py-2.5 shadow-xs border border-gray-100/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={handleBackToOrganization}
            className="px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50"
          >
            Organization
          </button>
          <button
            type="button"
            onClick={() => {
              const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
              params.set("tab", "my-team")
              params.delete("chat")
              params.delete("view")
              router.push(`${pathname}?${params.toString()}`, { scroll: false })
            }}
            className="px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50"
          >
            My Team
          </button>
          <button
            type="button"
            className="px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#5B50EC] text-white shadow-2xs"
          >
            Hiring
          </button>
        </div>

        <div className="flex items-center gap-2.5 px-3 py-1.5 flex-1 max-w-[380px] sm:border-l sm:border-gray-100">
          <MagnifyingGlass size={16} weight="bold" className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search People or teams in engage"
            className="w-full bg-transparent text-xs text-gray-800 placeholder:text-gray-400 font-medium focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 w-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 overflow-hidden">
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-3 h-full min-h-0 overflow-hidden">
          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "dept" ? null : "dept"))}
                className="w-full bg-white border border-gray-200/90 rounded-xl px-3 py-2 flex items-center justify-between text-xs font-medium text-gray-800 hover:border-[#5B50EC] transition-colors cursor-pointer shadow-2xs"
              >
                <span className="truncate">{selectedDept}</span>
                <CaretDown
                  size={14}
                  weight="bold"
                  className={`text-gray-400 transition-transform shrink-0 ml-1 ${
                    openDropdown === "dept" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "dept" && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-100">
                  {DEPARTMENTS.map((dept) => (
                    <div
                      key={dept}
                      onClick={() => {
                        setSelectedDept(dept)
                        setOpenDropdown(null)
                      }}
                      className={`px-3 py-1.5 text-xs cursor-pointer hover:bg-purple-50 hover:text-[#5B50EC] ${
                        selectedDept === dept
                          ? "bg-purple-50 text-[#5B50EC] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {dept}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "exp" ? null : "exp"))}
                className="w-full bg-white border border-gray-200/90 rounded-xl px-3 py-2 flex items-center justify-between text-xs font-medium text-gray-800 hover:border-[#5B50EC] transition-colors cursor-pointer shadow-2xs"
              >
                <span className="truncate">{selectedExp}</span>
                <CaretDown
                  size={14}
                  weight="bold"
                  className={`text-gray-400 transition-transform shrink-0 ml-1 ${
                    openDropdown === "exp" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "exp" && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-100">
                  {EXPERIENCES.map((exp) => (
                    <div
                      key={exp}
                      onClick={() => {
                        setSelectedExp(exp)
                        setOpenDropdown(null)
                      }}
                      className={`px-3 py-1.5 text-xs cursor-pointer hover:bg-purple-50 hover:text-[#5B50EC] ${
                        selectedExp === exp
                          ? "bg-purple-50 text-[#5B50EC] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {exp}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown((prev) => (prev === "loc" ? null : "loc"))}
                className="w-full bg-white border border-gray-200/90 rounded-xl px-3 py-2 flex items-center justify-between text-xs font-medium text-gray-800 hover:border-[#5B50EC] transition-colors cursor-pointer shadow-2xs"
              >
                <span className="truncate">{selectedLoc}</span>
                <CaretDown
                  size={14}
                  weight="bold"
                  className={`text-gray-400 transition-transform shrink-0 ml-1 ${
                    openDropdown === "loc" ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openDropdown === "loc" && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-100">
                  {LOCATIONS.map((loc) => (
                    <div
                      key={loc}
                      onClick={() => {
                        setSelectedLoc(loc)
                        setOpenDropdown(null)
                      }}
                      className={`px-3 py-1.5 text-xs cursor-pointer hover:bg-purple-50 hover:text-[#5B50EC] ${
                        selectedLoc === loc
                          ? "bg-purple-50 text-[#5B50EC] font-semibold"
                          : "text-gray-700"
                      }`}
                    >
                      {loc}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar flex flex-col gap-2.5 pr-0.5">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-4 shadow-xs border border-gray-100/70 flex items-center justify-between gap-3 hover:shadow-sm transition-shadow"
              >
                <div className="min-w-0">
                  <h4 className="font-bold text-sm sm:text-base text-[#111827] truncate">
                    {job.title}
                  </h4>
                  <div className="flex items-center gap-4 text-xs text-gray-500 mt-1 font-medium">
                    <span>{job.department}</span>
                    <span>{job.experience}</span>
                    <span>{job.positions}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenRefer(job)}
                  className="bg-[#8571EE] hover:bg-[#735EE8] text-white text-xs sm:text-sm font-semibold px-6 sm:px-7 py-2 rounded-xl transition-colors cursor-pointer shadow-xs shrink-0"
                >
                  Refer
                </button>
              </div>
            ))}

            {filteredJobs.length === 0 && (
              <div className="p-8 text-center bg-white rounded-2xl border border-gray-100 text-xs text-gray-400">
                No matching job openings found.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-3 h-full min-h-0 overflow-hidden">
          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100/70 flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            <div className="w-full flex items-center justify-center gap-6 sm:gap-8 border-b border-gray-100 shrink-0 overflow-x-auto custom-scrollbar">
              <button
                type="button"
                onClick={() => setHiringSubTab("referrals")}
                className={`pb-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer relative whitespace-nowrap ${
                  hiringSubTab === "referrals"
                    ? "text-[#111827] border-b-2 border-[#111827] -mb-[1px]"
                    : "text-gray-400 hover:text-gray-700"
                }`}
              >
                My Referrals
              </button>
              <button
                type="button"
                onClick={() => setHiringSubTab("applications")}
                className={`pb-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer relative whitespace-nowrap ${
                  hiringSubTab === "applications"
                    ? "text-[#111827] border-b-2 border-[#111827] -mb-[1px]"
                    : "text-gray-400 hover:text-gray-700"
                }`}
              >
                My Applications
              </button>
            </div>

            <div className="flex-1 min-h-0 w-full flex flex-col items-center justify-center text-center p-2 overflow-x-auto overflow-y-hidden custom-scrollbar">
              {hiringSubTab === "referrals" ? (
                submittedReferrals.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center py-2">
                    <div className="w-14 h-16 sm:w-16 sm:h-18 relative flex items-center justify-center mb-2 shrink-0">
                      <svg viewBox="0 0 120 130" className="w-14 h-16 sm:w-16 sm:h-18" fill="none">
                        <rect
                          x="20"
                          y="10"
                          width="70"
                          height="95"
                          rx="8"
                          fill="#F8FAFC"
                          stroke="#CBD5E1"
                          strokeWidth="2.5"
                        />
                        <path d="M70 10 L90 30" stroke="#CBD5E1" strokeWidth="2.5" />
                        <path d="M70 10 L70 30 L90 30 Z" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1" />
                        <line x1="32" y1="36" x2="62" y2="36" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
                        <line x1="32" y1="48" x2="78" y2="48" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
                        <line x1="32" y1="60" x2="78" y2="60" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
                        <line x1="32" y1="72" x2="52" y2="72" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
                        <line x1="32" y1="84" x2="65" y2="84" stroke="#E2E8F0" strokeWidth="3" strokeLinecap="round" />
                        <circle cx="65" cy="74" r="20" fill="white" stroke="#94A3B8" strokeWidth="3" />
                        <line x1="80" y1="89" x2="96" y2="105" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
                        <text
                          x="65"
                          y="82"
                          textAnchor="middle"
                          fontSize="22"
                          fontWeight="bold"
                          fill="#64748B"
                          fontFamily="sans-serif"
                        >
                          ?
                        </text>
                      </svg>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#111827] shrink-0">
                      You haven&apos;t referred anyone yet
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5 font-medium shrink-0">
                      Start Referring and earn rewards!
                    </p>
                  </div>
                ) : (
                  <div className="w-full flex flex-col gap-2 overflow-y-auto custom-scrollbar max-h-full">
                    {submittedReferrals.map((ref) => (
                      <div
                        key={ref.id}
                        className="p-3 bg-purple-50/50 rounded-xl border border-purple-100 flex items-center justify-between"
                      >
                        <div>
                          <h5 className="font-bold text-xs text-[#111827]">{ref.candidateName}</h5>
                          <p className="text-[10px] text-gray-500">
                            {ref.jobTitle} • {ref.date}
                          </p>
                        </div>
                        <span className="text-[10px] font-semibold text-[#8571EE] bg-white px-2 py-0.5 rounded-full border border-purple-200">
                          {ref.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-4">
                  <p className="text-xs sm:text-sm font-bold text-[#111827]">
                    No internal applications submitted yet
                  </p>
                  <p className="text-[11px] text-gray-400 mt-1 font-medium">
                    Apply directly to open positions for internal transfer.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100/70 flex flex-col justify-center shrink-0 overflow-x-auto custom-scrollbar">
            <h3 className="font-bold text-base sm:text-lg text-[#111827] leading-tight">
              Refer a friend and earn
            </h3>
            <div className="flex items-baseline gap-2 my-1.5 sm:my-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#8571EE]">
                ₹ 5,000
              </span>
              <span className="text-sm sm:text-base font-semibold text-gray-700">
                upon
              </span>
            </div>
            <p className="font-bold text-base sm:text-lg text-[#111827] leading-tight">
              Successful hire!
            </p>
          </div>
        </div>
      </div>

      {referModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-3 sm:p-4">
          <div className="bg-white rounded-2xl p-5 sm:p-6 max-w-md w-full shadow-2xl flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150 relative">
            <button
              type="button"
              onClick={() => setReferModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer p-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <X size={18} weight="bold" />
            </button>

            <div className="border-b border-gray-100 pb-3 pr-8">
              <h3 className="font-bold text-base text-[#111827]">Refer Candidate</h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Position:{" "}
                <span className="font-semibold text-[#8571EE]">{selectedJob?.title}</span> (
                {selectedJob?.department})
              </p>
            </div>

            {referSuccess ? (
              <div className="py-6 flex flex-col items-center text-center gap-2">
                <CheckCircle size={44} weight="fill" className="text-emerald-500" />
                <h4 className="text-sm font-bold text-gray-900">Referral Submitted!</h4>
                <p className="text-xs text-gray-500">Thank you for referring {candidateName}.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitReferral} className="flex flex-col gap-3 text-xs">
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Candidate Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#8571EE]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Candidate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                    placeholder="e.g. rahul.sharma@gmail.com"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#8571EE]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={candidatePhone}
                    onChange={(e) => setCandidatePhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#8571EE]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => setReferModalOpen(false)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-600 hover:bg-gray-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg text-xs font-semibold bg-[#8571EE] hover:bg-[#735EE8] text-white shadow-xs cursor-pointer transition-colors"
                  >
                    Submit Referral
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
