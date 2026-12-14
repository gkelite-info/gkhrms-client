"use client"

import { useState, useMemo, useEffect } from "react"
import { Eye, MagnifyingGlass } from "phosphor-react"
import { ReusableTable, TableColumn } from "@/components/reusableComponents"
import ReusablePagination from "../../../../../../reusableComponents/ReusablePagination"
import ReusableDateFilter, {
  DateFilterStructuredValue,
} from "../../../../../../reusableComponents/ReusableDateFilter"
import { getDefaultDateFilterValue } from "@/app/(main)/teamlead/data/dateFilterUtils"
import {
  AttendanceRecord,
  initialAttendanceRecords,
} from "@/app/(main)/teamlead/components/attendanceData"
import HrTimesheetDetailsModal from "./HrTimesheetDetailsModal"

interface HrAttendanceLogSectionProps {
  onFilteredDataChange?: (data: {
    records: AttendanceRecord[]
    dateFilterLabel: string
  }) => void
}

export default function HrAttendanceLogSection({
  onFilteredDataChange,
}: HrAttendanceLogSectionProps) {
  const [dateFilter, setDateFilter] = useState<DateFilterStructuredValue>(
    getDefaultDateFilterValue
  )
  const [searchQuery, setSearchQuery] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selectedRecord, setSelectedRecord] = useState<AttendanceRecord | null>(null)

  const filteredRecords = useMemo(() => {
    let data = initialAttendanceRecords.slice(0, 20)

    if (dateFilter.mode === "date" && dateFilter.selectedDate) {
      data = data.filter((r) => r.date === dateFilter.selectedDate)
    } else if (
      dateFilter.mode === "month" &&
      dateFilter.selectedMonth !== undefined &&
      dateFilter.selectedYear
    ) {
      const monthStr = String(dateFilter.selectedMonth + 1).padStart(2, "0")
      data = data.filter((r) =>
        r.date.endsWith(`/${monthStr}/${dateFilter.selectedYear}`)
      )
    } else if (dateFilter.mode === "year" && dateFilter.selectedYear) {
      data = data.filter((r) => r.date.endsWith(`/${dateFilter.selectedYear}`))
    }

    const q = searchQuery.trim().toLowerCase()
    if (q) {
      data = data.filter(
        (r) =>
          r.date.toLowerCase().includes(q) ||
          r.employeeId.toLowerCase().includes(q) ||
          r.department.toLowerCase().includes(q) ||
          r.name.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q)
      )
    }

    return data
  }, [dateFilter, searchQuery])

  useEffect(() => {
    onFilteredDataChange?.({
      records: filteredRecords,
      dateFilterLabel: dateFilter.label,
    })
  }, [filteredRecords, dateFilter.label, onFilteredDataChange])

  const totalRecords = filteredRecords.length
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize))
  const paginatedData = filteredRecords.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  )

  const columns: TableColumn<AttendanceRecord>[] = [
    {
      key: "sNo",
      header: "S.No",
      accessor: "sNo",
      width: "60px",
      align: "left",
      className: "text-gray-500 font-semibold",
    },
    {
      key: "date",
      header: "Date",
      accessor: "date",
      width: "105px",
      align: "left",
      className: "text-gray-600 font-medium whitespace-nowrap",
    },
    {
      key: "employeeId",
      header: "Employee ID",
      accessor: "employeeId",
      width: "105px",
      align: "left",
      className: "text-gray-600 font-medium whitespace-nowrap",
    },
    {
      key: "attendancePercent",
      header: "Attendance %",
      accessor: "attendancePercent",
      width: "115px",
      align: "left",
      className: "text-gray-700 font-medium whitespace-nowrap",
    },
    {
      key: "effectiveHours",
      header: "Effective Hours",
      accessor: "effectiveHours",
      width: "120px",
      align: "left",
      className: "text-gray-700 whitespace-nowrap",
    },
    {
      key: "grossHours",
      header: "Gross Hours",
      accessor: "grossHours",
      width: "110px",
      align: "left",
      className: "text-gray-700 whitespace-nowrap",
    },
    {
      key: "checkIn",
      header: "Check-in",
      accessor: "checkIn",
      width: "95px",
      align: "left",
      className: "text-gray-600 whitespace-nowrap",
    },
    {
      key: "checkOut",
      header: "Check-out",
      accessor: "checkOut",
      width: "95px",
      align: "left",
      className: "text-gray-600 whitespace-nowrap",
    },
    {
      key: "mood",
      header: "Mood",
      accessor: "mood",
      width: "75px",
      align: "center",
      render: (row) => (
        <span className="text-lg select-none inline-block">
          {row.mood || "🙂"}
        </span>
      ),
    },
    {
      key: "viewTimesheet",
      header: "View Timesheet",
      width: "150px",
      align: "center",
      render: (row) => (
        <button
          type="button"
          onClick={() => setSelectedRecord(row)}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full border border-[#D8D3FC] bg-white text-[#5B50EC] hover:bg-[#F5F3FF] text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer"
        >
          <Eye size={13} weight="regular" />
          <span>View Timesheet</span>
        </button>
      ),
    },
  ]

  return (
    <div className="bg-white rounded-2xl p-3 sm:p-5 shadow-xs border border-gray-100 flex flex-col gap-4 w-full max-w-full min-w-0">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-base font-bold text-[#1F2433]">Attendance Log</h2>
          <p className="text-xs text-gray-400 font-medium">
            {dateFilter.label} &bull; {totalRecords}{" "}
            {totalRecords === 1 ? "Record" : "Records"}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 w-full lg:w-auto min-w-0">
          <div className="relative flex-1 sm:w-64 min-w-0">
            <MagnifyingGlass
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              placeholder="Search attendance logs..."
              className="w-full h-9 pl-9 pr-3 rounded-xl border border-gray-200 bg-white text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#5B50EC]/20 focus:border-[#5B50EC]"
            />
          </div>

          <ReusableDateFilter
            value={dateFilter}
            onChange={(newVal: DateFilterStructuredValue) => {
              setDateFilter(newVal)
              setCurrentPage(1)
            }}
          />
        </div>
      </div>

      <ReusableTable
        columns={columns}
        data={paginatedData}
        keyExtractor={(row) => `${row.sNo}-${row.date}`}
        headerBgColor="#F1EEFE"
        headerTextColor="#1F2433"
        headerRounded="rounded-xl"
        tableClassName="text-xs min-w-[960px]"
        containerClassName="w-full overflow-x-auto custom-scrollbar rounded-xl border border-gray-100/60 pb-1.5"
      />

      <ReusablePagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={(page) => setCurrentPage(page)}
        totalItems={totalRecords}
        pageSize={pageSize}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize)
          setCurrentPage(1)
        }}
        showPageSize={true}
        showTotalInfo={true}
      />

      <HrTimesheetDetailsModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />
    </div>
  )
}
