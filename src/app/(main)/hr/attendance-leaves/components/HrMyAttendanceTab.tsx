"use client"

import { useState, useCallback, useRef } from "react"
import { User, DownloadSimple } from "phosphor-react"
import HrAttendanceOverviewCards from "./HrAttendanceOverviewCards"
import LeaveBalanceSection from "../../../teamlead/components/LeaveBalanceSection"
import HrAttendanceLogSection from "./HrAttendanceLogSection"
import {
  AttendanceRecord,
  initialAttendanceRecords,
} from "@/app/(main)/teamlead/components/attendanceData"
import {
  downloadMyAttendancePdf,
  LeaveBalancePdfItem,
} from "./downloadMyAttendancePdf"

interface HrMyAttendanceTabProps {
  basePath?: string
  userName?: string
  employeeId?: string
  department?: string
  requestsHref?: string
}

const LEAVE_BALANCES_PDF: LeaveBalancePdfItem[] = [
  { label: "Sick Leaves", count: "3/6", fillPercent: 52, color: [80, 70, 229] },
  { label: "Paid Leaves", count: "6/12", fillPercent: 58, color: [244, 114, 182] },
  { label: "Holidays", count: "2/4", fillPercent: 54, color: [245, 158, 11] },
  { label: "Unpaid Leaves", count: "0/2", fillPercent: 60, color: [239, 68, 68] },
  { label: "Vacation", count: "1/3", fillPercent: 66, color: [132, 204, 22] },
]

export default function HrMyAttendanceTab({
  basePath = "/hr/attendance",
  userName = "Sarah Jenkins",
  employeeId = "HR001",
  department = "Human Resources",
  requestsHref,
}: HrMyAttendanceTabProps) {
  const effectiveRequestsHref = requestsHref || `${basePath}?tab=attendance-requests`
  const [isDownloading, setIsDownloading] = useState(false)

  const cardStateRef = useRef({
    period: "Last Week",
    avgHrs: "2h",
    avgPercent: "25%",
    currentTime: "07:18:08 PM",
    isCheckedIn: true,
  })

  const tableDataRef = useRef<{
    records: AttendanceRecord[]
    dateFilterLabel: string
  }>({
    records: initialAttendanceRecords.slice(0, 20),
    dateFilterLabel: "All Records",
  })

  const handleCardStateChange = useCallback(
    (state: {
      period: string
      avgHrs: string
      avgPercent: string
      currentTime: string
      isCheckedIn: boolean
    }) => {
      cardStateRef.current = state
    },
    []
  )

  const handleFilteredDataChange = useCallback(
    (data: { records: AttendanceRecord[]; dateFilterLabel: string }) => {
      tableDataRef.current = data
    },
    []
  )

  const handleDownload = () => {
    setIsDownloading(true)
    window.requestAnimationFrame(() => {
      try {
        downloadMyAttendancePdf({
          userName,
          employeeId,
          department,
          attendancePercent: 95,
          performanceScore: 95,
          totalRequests: 3,
          pendingRequests: 2,
          statsPeriod: cardStateRef.current.period,
          avgHrs: cardStateRef.current.avgHrs,
          avgPercent: cardStateRef.current.avgPercent,
          currentTime: cardStateRef.current.currentTime,
          isCheckedIn: cardStateRef.current.isCheckedIn,
          shiftLabel: "Today (10:30 AM - 7:00 PM)",
          shiftDuration: "6h 0m",
          breakMinutes: "60 min",
          actionDate: "Fri 22 Aug 2025",
          lastLoginDuration: "5h : 8m",
          leaveBalances: LEAVE_BALANCES_PDF,
          dateFilterLabel: tableDataRef.current.dateFilterLabel,
          records: tableDataRef.current.records,
        })
      } finally {
        setIsDownloading(false)
      }
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0 transition-all">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#EEF2FF] text-[#5B50EC] flex items-center justify-center shrink-0">
            <User size={24} weight="bold" />
          </div>
          <div className="flex flex-col min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight break-words">
              My Attendance
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 font-medium mt-0.5 break-words">
              Track your personal attendance records, daily timings, and leave balance overview.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4d42e0] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <DownloadSimple size={16} weight="bold" />
          <span>{isDownloading ? "Downloading..." : "Download"}</span>
        </button>
      </div>

      <HrAttendanceOverviewCards
        userName={userName}
        employeeId={employeeId}
        department={department}
        attendancePercent={95}
        performanceScore={95}
        totalRequests={3}
        pendingRequests={2}
        requestsHref={effectiveRequestsHref}
        onStateChange={handleCardStateChange}
      />

      <LeaveBalanceSection showCounts={true} />
      <HrAttendanceLogSection onFilteredDataChange={handleFilteredDataChange} />
    </div>
  )
}
