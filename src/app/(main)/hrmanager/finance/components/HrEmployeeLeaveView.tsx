'use client'

import React, { useMemo, useState } from 'react'
import {
  BriefcaseMedical,
  Calendar,
  ChevronDown,
  Coffee,
  CreditCard,
  Eye,
  FileText,
  Layers,
  Pencil,
  Search,
  Umbrella,
} from 'lucide-react'
import EditLeaveAllocationModal from './EditLeaveAllocationModal'
import LeaveRequestDetailsModal from './LeaveRequestDetailsModal'
import {
  DEFAULT_LEAVE_ALLOCATION,
  INITIAL_LEAVE_HISTORY,
  LEAVE_BADGE_STYLES,
  LEAVE_STATUS_STYLES,
  LEAVE_USED_BASELINE,
  type LeaveAllocation,
  type LeaveCategoryKey,
  type LeaveEmployeeSummary,
  type LeaveHistoryItem,
} from './hrLeaveData'

interface HrEmployeeLeaveViewProps {
  employee: LeaveEmployeeSummary
  isReadOnly?: boolean
}

const BALANCE_CARD_CONFIG: {
  key: LeaveCategoryKey
  label: string
  icon: React.ComponentType<{ className?: string }>
  cardClass: string
  titleClass: string
  trackClass: string
  barClass: string
}[] = [
  {
    key: 'annual',
    label: 'Annual Leave',
    icon: Umbrella,
    cardClass: 'bg-[#F7F5FF] border-[#EAE4FF]',
    titleClass: 'text-[#5B50EC]',
    trackClass: 'bg-[#E5DEFF]',
    barClass: 'bg-[#5B50EC]',
  },
  {
    key: 'sick',
    label: 'Sick Leave',
    icon: BriefcaseMedical,
    cardClass: 'bg-[#EFFBF4] border-[#D7F5E3]',
    titleClass: 'text-[#16A34A]',
    trackClass: 'bg-[#D1F4DF]',
    barClass: 'bg-[#16A34A]',
  },
  {
    key: 'casual',
    label: 'Casual Leave',
    icon: Coffee,
    cardClass: 'bg-[#FFF8EE] border-[#FDE8CC]',
    titleClass: 'text-[#D97706]',
    trackClass: 'bg-[#FCE2BA]',
    barClass: 'bg-[#D97706]',
  },
  {
    key: 'paid',
    label: 'Paid Leave',
    icon: CreditCard,
    cardClass: 'bg-[#EFF6FF] border-[#D7E7FE]',
    titleClass: 'text-[#2563EB]',
    trackClass: 'bg-[#D0E2FD]',
    barClass: 'bg-[#2563EB]',
  },
]

export default function HrEmployeeLeaveView({
  employee,
  isReadOnly = false,
}: HrEmployeeLeaveViewProps) {
  const [allocation, setAllocation] = useState<LeaveAllocation>(DEFAULT_LEAVE_ALLOCATION)
  const [selectedYear, setSelectedYear] = useState('2026')
  const [searchQuery, setSearchQuery] = useState('')
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<LeaveHistoryItem | null>(null)

  const totalAllocationDays =
    allocation.annual + allocation.sick + allocation.casual + allocation.paid

  const filteredHistory = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return INITIAL_LEAVE_HISTORY.filter((item) => {
      if (item.year !== selectedYear) return false
      if (!query) return true
      return (
        item.leaveType.toLowerCase().includes(query) ||
        item.requestDate.toLowerCase().includes(query) ||
        item.from.toLowerCase().includes(query) ||
        item.to.toLowerCase().includes(query) ||
        item.reason.toLowerCase().includes(query) ||
        item.status.toLowerCase().includes(query)
      )
    })
  }, [searchQuery, selectedYear])

  const allocationRows: { label: string; value: number; bold?: boolean }[] = [
    { label: 'Total Leaves Per Year', value: totalAllocationDays, bold: true },
    { label: 'Annual Leave', value: allocation.annual },
    { label: 'Sick Leave', value: allocation.sick },
    { label: 'Casual Leave', value: allocation.casual },
    { label: 'Paid Leave', value: allocation.paid },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#1A1625]">Leave Details</h2>
          <p className="text-xs text-[#6B667D] mt-0.5">
            View leave allocation, balance and leave history for the employee.
          </p>
        </div>

        {!isReadOnly && (
          <button
            type="button"
            onClick={() => setIsEditModalOpen(true)}
            className="px-3.5 py-1.5 rounded-lg border border-[#D8D0FA] bg-white hover:bg-[#F5F3FF] text-[#5B50EC] text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Leave Allocation</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-8 border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#1A1625]">
              Leave Balance{' '}
              <span className="text-xs font-normal text-[#6B667D]">
                (Current Year: {allocation.year})
              </span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {BALANCE_CARD_CONFIG.map((item) => {
              const Icon = item.icon
              const allocated = allocation[item.key]
              const used = LEAVE_USED_BASELINE[item.key]
              const remaining = Math.max(0, allocated - used)
              const percent =
                allocated > 0 ? Math.min(100, Math.round((remaining / allocated) * 100)) : 0

              return (
                <div
                  key={item.key}
                  className={`border rounded-xl p-3.5 flex flex-col justify-between gap-3 ${item.cardClass}`}
                >
                  <div className="flex items-center gap-1.5">
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${item.titleClass}`} />
                    <span className={`text-xs font-semibold truncate ${item.titleClass}`}>
                      {item.label}
                    </span>
                  </div>

                  <div>
                    <p className="text-lg font-bold text-[#1A1625] leading-tight">
                      {remaining} / {allocated}
                    </p>
                    <p className="text-[11px] text-[#6B667D] mt-0.5">days remaining</p>
                  </div>

                  <div className={`w-full h-1.5 rounded-full overflow-hidden ${item.trackClass}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.barClass}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="xl:col-span-4 border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white flex flex-col">
          <div className="bg-[#F6F4FE] px-4 sm:px-5 py-3 border-b border-[#EAE7F5] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#5B50EC] shrink-0" />
            <h3 className="text-sm font-bold text-[#1A1625]">Leave Allocation</h3>
          </div>

          <div className="p-4 sm:p-5 space-y-2.5 text-xs flex-1 flex flex-col justify-center">
            {allocationRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3">
                <span className="text-[#6B667D] w-36 shrink-0">{row.label}</span>
                <span className="text-[#6B667D] shrink-0" aria-hidden="true">
                  :
                </span>
                <span
                  className={`flex-1 text-left ${
                    row.bold ? 'font-bold text-[#1A1625]' : 'font-semibold text-[#1A1625]'
                  }`}
                >
                  {row.value} {row.value === 1 ? 'day' : 'days'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#1A1625]">Leave History</h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            <div className="relative flex-1 sm:flex-initial sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#6B667D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by leave type or date..."
                aria-label="Search leave history"
                className="w-full border border-[#E2DFF0] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] bg-white focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#5C5870] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="Select leave history year"
                className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-7 py-1.5 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
              >
                <option value="2026">2026</option>
                <option value="2025">2025</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
          <table className="w-full min-w-[700px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#6B667D]">
                <th className="py-3 px-4">Request Date</th>
                <th className="py-3 px-4">Leave Type</th>
                <th className="py-3 px-4">From</th>
                <th className="py-3 px-4">To</th>
                <th className="py-3 px-4">Total Days</th>
                <th className="py-3 px-4">Reason</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">
                  <span className="sr-only">View</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFF8] text-xs">
              {filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 px-4 text-center text-xs text-[#6B667D]">
                    No leave requests found for {selectedYear}.
                  </td>
                </tr>
              ) : (
                filteredHistory.map((row) => {
                  const statusStyle = LEAVE_STATUS_STYLES[row.status]
                  const typeStyle = LEAVE_BADGE_STYLES[row.categoryKey]
                  return (
                    <tr key={row.id} className="hover:bg-[#FAF9FE] transition">
                      <td className="py-3 px-4 font-medium text-[#1A1625] whitespace-nowrap">
                        {row.requestDate}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${typeStyle}`}
                        >
                          {row.leaveType}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">{row.from}</td>
                      <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">{row.to}</td>
                      <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">
                        {row.totalDays} {row.totalDays === 1 ? 'Day' : 'Days'}
                      </td>
                      <td className="py-3 px-4 text-[#1A1625] max-w-[200px] truncate">
                        {row.reason}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${statusStyle.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedRequest(row)}
                          aria-label={`View leave request details for ${row.requestDate}`}
                          className="w-7 h-7 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white inline-flex items-center justify-center transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {!isReadOnly && (
        <EditLeaveAllocationModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          employee={employee}
          allocation={allocation}
          onSave={(updated) => {
            setAllocation(updated)
            setIsEditModalOpen(false)
          }}
        />
      )}

      <LeaveRequestDetailsModal
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequest(null)}
        employee={employee}
        request={selectedRequest}
      />
    </div>
  )
}
