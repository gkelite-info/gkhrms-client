"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  User,
  CaretRight,
  Clock,
  CalendarBlank,
  SignOut,
  SignIn,
} from "phosphor-react"
import { ReusableDropdown } from "@/components/reusableComponents"

interface DonutGaugeProps {
  value: number
  size?: number
  strokeWidth?: number
  activeColor?: string
  trackColor?: string
  segments?: { color: string; value: number; offset: number }[]
}

function DonutGauge({
  value,
  size = 64,
  strokeWidth = 3.6,
  activeColor = "#6D5DF6",
  trackColor = "#ECEAFE",
  segments,
}: DonutGaugeProps) {
  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 36 36">
        <path
          strokeWidth={strokeWidth}
          stroke={trackColor}
          fill="none"
          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
        />
        {segments && segments.length > 0 ? (
          segments.map((seg, idx) => (
            <path
              key={idx}
              stroke={seg.color}
              strokeDasharray={`${seg.value}, 100`}
              strokeDashoffset={seg.offset}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          ))
        ) : (
          <path
            stroke={activeColor}
            strokeDasharray={`${value}, 100`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[12px] font-bold text-[#1F2433] whitespace-nowrap">
          {value} %
        </span>
      </div>
    </div>
  )
}

interface HrAttendanceOverviewCardsProps {
  userName?: string
  employeeId?: string
  department?: string
  attendancePercent?: number
  performanceScore?: number
  totalRequests?: number
  pendingRequests?: number
  requestsHref?: string
  onStateChange?: (state: {
    period: string
    avgHrs: string
    avgPercent: string
    currentTime: string
    isCheckedIn: boolean
  }) => void
}

const STATS_BY_PERIOD: Record<string, { avgHrs: string; avgPercent: string }> = {
  Today: { avgHrs: "6h", avgPercent: "75%" },
  "Last Week": { avgHrs: "2h", avgPercent: "25%" },
  "This Month": { avgHrs: "7h", avgPercent: "88%" },
  "Last Month": { avgHrs: "7.5h", avgPercent: "92%" },
}

export default function HrAttendanceOverviewCards({
  userName = "Alexander",
  employeeId = "154356",
  department = "Human Resources",
  attendancePercent = 95,
  performanceScore = 95,
  totalRequests = 3,
  pendingRequests = 2,
  requestsHref = "/hr/attendance?tab=attendance-requests",
  onStateChange,
}: HrAttendanceOverviewCardsProps) {
  const [period, setPeriod] = useState("Last Week")
  const [isCheckedIn, setIsCheckedIn] = useState(true)
  const [currentTime, setCurrentTime] = useState("07:18:08 PM")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      )
    }
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const currentStats = STATS_BY_PERIOD[period] || STATS_BY_PERIOD["Last Week"]

  useEffect(() => {
    onStateChange?.({
      period,
      avgHrs: currentStats.avgHrs,
      avgPercent: currentStats.avgPercent,
      currentTime,
      isCheckedIn,
    })
  }, [period, currentStats.avgHrs, currentStats.avgPercent, currentTime, isCheckedIn, onStateChange])
  const days = [
    { label: "M", active: false },
    { label: "T", active: false },
    { label: "W", active: true },
    { label: "T", active: false },
    { label: "F", active: false },
    { label: "S", active: false },
    { label: "S", active: false },
  ]

  return (
    <div className="flex flex-col gap-3 sm:gap-4 w-full min-w-0">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex items-center gap-3.5 sm:gap-4 min-h-[104px] sm:min-h-[112px] min-w-0 transition-shadow hover:shadow-sm">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#7C6EF6] text-white flex items-center justify-center shrink-0">
            <User size={22} weight="regular" />
          </div>
          <div className="flex flex-col min-w-0 flex-1">
            <h3 className="text-base sm:text-lg font-bold text-[#1F2433] leading-tight truncate">
              {userName}
            </h3>
            <p className="text-xs text-gray-500 font-medium mt-1 truncate">
              Employee ID : {employeeId}
            </p>
            <p className="text-xs text-gray-500 font-medium mt-0.5 whitespace-nowrap overflow-x-auto custom-scrollbar pb-1 max-w-full">
              Department : {department}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex items-center justify-between gap-3 min-h-[104px] sm:min-h-[112px] min-w-0 transition-shadow hover:shadow-sm">
          <div className="flex flex-col justify-between h-full gap-3 min-w-0">
            <div>
              <h3 className="text-sm font-bold text-[#1F2433] leading-tight">
                Attendance
              </h3>
              <p className="text-xs text-gray-400 font-medium mt-0.5">
                October Month
              </p>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-gray-600 font-medium flex-wrap">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#6D5DF6] shrink-0" />
                Present
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
                Leave
              </span>
            </div>
          </div>
          <DonutGauge value={attendancePercent} size={64} />
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex flex-col justify-between min-h-[104px] sm:min-h-[112px] min-w-0 transition-shadow hover:shadow-sm">
          <Link
            href={requestsHref}
            className="text-sm font-bold text-[#1F2433] hover:text-[#5B50EC] transition-colors w-fit"
          >
            Attendance Requests
          </Link>
          <div className="flex flex-col gap-2 mt-2">
            <Link
              href={requestsHref}
              className="flex items-center justify-between text-xs text-gray-600 hover:text-[#5B50EC] transition-colors group"
            >
              <span className="font-medium">Total Requests</span>
              <span className="flex items-center gap-1.5">
                <span className="font-bold text-[#1F2433]">{totalRequests}</span>
                <CaretRight
                  size={12}
                  weight="bold"
                  className="text-gray-400 group-hover:text-[#5B50EC]"
                />
              </span>
            </Link>
            <Link
              href={requestsHref}
              className="flex items-center justify-between text-xs text-gray-600 hover:text-[#5B50EC] transition-colors group"
            >
              <span className="font-medium">Pending</span>
              <span className="flex items-center gap-1.5">
                <span className="font-bold text-[#1F2433]">{pendingRequests}</span>
                <CaretRight
                  size={12}
                  weight="bold"
                  className="text-gray-400 group-hover:text-[#5B50EC]"
                />
              </span>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex items-center justify-between gap-3 min-h-[104px] sm:min-h-[112px] min-w-0 transition-shadow hover:shadow-sm">
          <div className="flex flex-col justify-start min-w-0">
            <h3 className="text-sm font-bold text-[#1F2433] leading-tight">
              Performance
            </h3>
            <p className="text-xs text-gray-400 font-medium mt-1">
              This Month (OCT)
            </p>
          </div>
          <DonutGauge value={performanceScore} size={64} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-3 sm:gap-4 items-stretch">
        <div className="xl:col-span-3 bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex flex-col justify-between gap-4 min-h-[136px] sm:min-h-[144px] min-w-0 transition-shadow hover:shadow-sm">
          <div>
            <h3 className="text-sm font-bold text-[#1F2433] leading-tight">
              Attendance Stats
            </h3>
            <div className="mt-1 -ml-1">
              <ReusableDropdown
                value={period}
                options={Object.keys(STATS_BY_PERIOD)}
                onChange={(val) => setPeriod(String(val))}
                buttonClassName="py-0.5 px-1 text-xs font-medium text-gray-500 border-0 bg-transparent hover:bg-gray-50 shadow-none"
                align="left"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 divide-x divide-gray-100">
            <div className="pr-3">
              <span className="text-[11px] text-gray-400 font-medium block leading-tight">
                Avg Hrs / Per Day
              </span>
              <span className="text-xl font-bold text-[#1F2433] leading-tight mt-1 block">
                {currentStats.avgHrs}
              </span>
            </div>
            <div className="pl-3">
              <span className="text-[11px] text-gray-400 font-medium block leading-tight">
                Avg % / Per Day
              </span>
              <span className="text-xl font-bold text-[#1F2433] leading-tight mt-1 block">
                {currentStats.avgPercent}
              </span>
            </div>
          </div>
        </div>

        <div className="xl:col-span-5 bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex flex-col justify-between gap-3 min-h-[136px] sm:min-h-[144px] min-w-0 transition-shadow hover:shadow-sm">
          <div className="flex flex-col gap-2.5">
            <h3 className="text-sm font-bold text-[#1F2433] leading-tight">
              Timings
            </h3>
            <div className="flex items-center gap-2 flex-wrap">
              {days.map((day, idx) => (
                <span
                  key={idx}
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold border transition-colors ${
                    day.active
                      ? "bg-[#ECEAFE] border-[#D8D3FC] text-[#5B50EC]"
                      : "bg-white border-gray-200 text-gray-500"
                  }`}
                >
                  {day.label}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs text-gray-500 font-medium">
              Today (10:30 AM - 7:00 PM)
            </span>
            <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#6338F0]"
                style={{ width: "62%" }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500 font-medium pt-0.5">
              <span>
                Duration: <strong className="text-[#1F2433] font-semibold">6h 0m</strong>
              </span>
              <span className="flex items-center gap-1 text-gray-500">
                <Clock size={14} weight="regular" />
                <span>60 min</span>
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2 xl:col-span-4 bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-gray-100 flex flex-col justify-between gap-4 min-h-[136px] sm:min-h-[144px] min-w-0 transition-shadow hover:shadow-sm">
          <h3 className="text-sm font-bold text-[#1F2433] leading-tight">
            Actions
          </h3>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 min-w-0">
            <div className="flex items-center justify-center border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#1F2433] bg-white whitespace-nowrap tabular-nums shrink-0 sm:min-w-[104px]">
              {currentTime}
            </div>
            <button
              type="button"
              onClick={() => setIsCheckedIn((prev) => !prev)}
              className={`flex-1 flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white transition-colors shadow-xs cursor-pointer whitespace-nowrap min-w-0 ${
                isCheckedIn
                  ? "bg-[#CF324A] hover:bg-[#b72b40]"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {isCheckedIn ? (
                <>
                  <SignOut size={14} weight="bold" />
                  <span>Remote Check-Out</span>
                </>
              ) : (
                <>
                  <SignIn size={14} weight="bold" />
                  <span>Remote Check-In</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-gray-500 font-medium flex-wrap">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <CalendarBlank size={14} weight="regular" className="text-gray-400" />
              Fri 22 Aug 2025
            </span>
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <Clock size={14} weight="regular" className="text-gray-400" />
              <span>
                <strong className="text-[#1F2433] font-semibold">5h : 8m</strong> since Last Login
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
