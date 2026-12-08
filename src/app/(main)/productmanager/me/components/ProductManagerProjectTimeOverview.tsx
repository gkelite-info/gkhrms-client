"use client"

import React, { useMemo, useState } from "react"
import { Calendar, ChevronDown, Clock, Coins, Search } from "lucide-react"

interface ProjectTimeEntry {
  id: string
  name: string
  projectCode: string
  status: "Current" | "Previous"
  startDate: string
  endDate: string
  totalDurationHours: string
  billableHours: string
  billablePay: string
  billablePercent: number
  nonBillableHours: string
  nonBillablePay: string
  nonBillablePercent: number
  rangeKey: string
}

const PROJECT_TIME_ENTRIES: ProjectTimeEntry[] = [
  {
    id: "pt-1",
    name: "GKELite",
    projectCode: "HRMS",
    status: "Current",
    startDate: "18 Aug 2025",
    endDate: "24 Aug 2025",
    totalDurationHours: "6,657 Hours",
    billableHours: "3,000",
    billablePay: "50,000",
    billablePercent: 75,
    nonBillableHours: "1,000",
    nonBillablePay: "30,000",
    nonBillablePercent: 55,
    rangeKey: "18 Aug 2025 – 24 Aug 2025",
  },
  {
    id: "pt-2",
    name: "HRMS Employee Portal",
    projectCode: "HRMS",
    status: "Previous",
    startDate: "01 Jul 2025",
    endDate: "17 Aug 2025",
    totalDurationHours: "5,200 Hours",
    billableHours: "4,000",
    billablePay: "80,000",
    billablePercent: 82,
    nonBillableHours: "1,200",
    nonBillablePay: "36,000",
    nonBillablePercent: 40,
    rangeKey: "01 Jul 2025 – 17 Aug 2025",
  },
  {
    id: "pt-3",
    name: "Attendance Revamp",
    projectCode: "Attendance",
    status: "Previous",
    startDate: "15 Jun 2025",
    endDate: "30 Jun 2025",
    totalDurationHours: "3,480 Hours",
    billableHours: "2,500",
    billablePay: "62,500",
    billablePercent: 68,
    nonBillableHours: "980",
    nonBillablePay: "24,500",
    nonBillablePercent: 52,
    rangeKey: "15 Jun 2025 – 30 Jun 2025",
  },
  {
    id: "pt-4",
    name: "Payroll Automation",
    projectCode: "Payroll",
    status: "Previous",
    startDate: "01 May 2025",
    endDate: "14 Jun 2025",
    totalDurationHours: "4,960 Hours",
    billableHours: "3,200",
    billablePay: "96,000",
    billablePercent: 72,
    nonBillableHours: "1,760",
    nonBillablePay: "52,800",
    nonBillablePercent: 48,
    rangeKey: "01 May 2025 – 14 Jun 2025",
  },
]

const DATE_RANGES = [
  "18 Aug 2025 – 24 Aug 2025",
  "01 Jul 2025 – 17 Aug 2025",
  "15 Jun 2025 – 30 Jun 2025",
  "01 May 2025 – 14 Jun 2025",
  "All Dates",
] as const

export default function ProductManagerProjectTimeOverview() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRange, setSelectedRange] = useState<string>(DATE_RANGES[0])

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return PROJECT_TIME_ENTRIES.filter((project) => {
      const matchesQuery =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.projectCode.toLowerCase().includes(query) ||
        project.totalDurationHours.toLowerCase().includes(query) ||
        project.billableHours.toLowerCase().includes(query) ||
        project.nonBillableHours.toLowerCase().includes(query)

      if (!matchesQuery) return false

      if (selectedRange !== "All Dates" && selectedRange !== DATE_RANGES[0]) {
        return project.rangeKey === selectedRange
      }

      return true
    })
  }, [searchQuery, selectedRange])

  return (
    <div className="w-full max-w-full flex flex-col gap-4">
      <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
        Project Time Overview
      </h1>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects , Project duration , Billable Hours.........."
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl text-slate-700 placeholder:text-slate-400 shadow-2xs focus:outline-none focus:border-[#5B50EC]"
          />
        </div>

        <div className="relative inline-flex items-center shrink-0">
          <Calendar
            size={15}
            className="absolute left-3.5 text-slate-600 pointer-events-none"
          />
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
            className="appearance-none bg-white border border-gray-200 rounded-xl pl-9 pr-9 py-2.5 text-xs sm:text-sm font-medium text-slate-700 shadow-2xs focus:outline-none focus:border-[#5B50EC] cursor-pointer"
          >
            {DATE_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          <ChevronDown
            size={15}
            className="absolute right-3 text-slate-500 pointer-events-none"
          />
        </div>
      </div>

      <div className="flex flex-col gap-3.5">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="w-full bg-white rounded-2xl shadow-xs border border-gray-100 p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-center"
          >
            <div className="lg:col-span-3 flex flex-col items-start gap-1.5">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                {project.name}
              </h2>
              <p className="text-xs text-slate-500">
                Project : {project.projectCode}
              </p>
              <span
                className={`mt-1 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-semibold ${
                  project.status === "Current"
                    ? "bg-[#EFEBFD] text-[#5B50EC]"
                    : "bg-gray-100 text-slate-600"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    project.status === "Current"
                      ? "bg-[#5B50EC]"
                      : "bg-slate-400"
                  }`}
                />
                {project.status}
              </span>
            </div>

            <div className="lg:col-span-3 flex flex-col items-start gap-1.5">
              <p className="text-xs font-semibold text-slate-800">
                Project Duration
              </p>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={13} className="text-slate-400 shrink-0" />
                <span>Start Date : {project.startDate}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={13} className="text-slate-400 shrink-0" />
                <span>End Date : {project.endDate}</span>
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEBFD] text-[#5B50EC] text-[11px] font-semibold">
                <Clock size={12} />
                Total Duration : {project.totalDurationHours}
              </span>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-1.5">
              <p className="text-xs font-semibold text-slate-800">
                Billable Hours
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg sm:text-xl font-bold text-slate-900">
                  {project.billableHours}
                </span>
                <span className="text-xs text-slate-500">Hours</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Coins size={13} className="text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-800">
                  {project.billablePay}
                </span>
                <span className="text-slate-500">Pay</span>
              </div>
              <div className="w-full h-1.5 bg-[#EFEBFD] rounded-full overflow-hidden mt-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#5B50EC] to-[#D946EF]"
                  style={{ width: `${project.billablePercent}%` }}
                />
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col gap-1.5">
              <p className="text-xs font-semibold text-slate-800">
                Non-Billable Hours
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg sm:text-xl font-bold text-slate-900">
                  {project.nonBillableHours}
                </span>
                <span className="text-xs text-slate-500">Hours</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <Coins size={13} className="text-slate-400 shrink-0" />
                <span className="font-semibold text-slate-800">
                  {project.nonBillablePay}
                </span>
                <span className="text-slate-500">Pay</span>
              </div>
              <div className="w-full h-1.5 bg-[#EFEBFD] rounded-full overflow-hidden mt-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#5B50EC] to-[#D946EF]"
                  style={{ width: `${project.nonBillablePercent}%` }}
                />
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="w-full bg-white rounded-2xl border border-gray-100 p-8 text-center text-sm text-slate-400">
            No project time entries found.
          </div>
        )}
      </div>
    </div>
  )
}
