'use client'

import React, { useMemo, useState } from 'react'
import {
  BarChart2,
  BedDouble,
  Briefcase,
  Calendar,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock,
  Eye,
  FileText,
  GraduationCap,
  Plus,
  Search,
  Utensils,
  Wallet,
  XCircle,
} from 'lucide-react'
import RaiseReimbursementModal from './RaiseReimbursementModal'
import ReimbursementRequestDetailsModal from './ReimbursementRequestDetailsModal'
import {
  formatReimbursementINR,
  INITIAL_REIMBURSEMENT_REQUESTS,
  REIMBURSEMENT_STATUS_STYLES,
  type ExpenseCategory,
  type ReimbursementRequestItem,
  type ReimbursementStatus,
} from './hrReimbursementData'

interface HrEmployeeReimbursementViewProps {
  employeeName: string
  isMeMode?: boolean
}

const CATEGORY_ICONS: Record<
  ExpenseCategory,
  React.ComponentType<{ className?: string }>
> = {
  'Business Travel': Car,
  Accommodation: BedDouble,
  'Employee Meals': Utensils,
  'Training & Development': GraduationCap,
}

export default function HrEmployeeReimbursementView({
  employeeName,
  isMeMode = false,
}: HrEmployeeReimbursementViewProps) {
  const [requests, setRequests] = useState<ReimbursementRequestItem[]>(
    INITIAL_REIMBURSEMENT_REQUESTS
  )
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<'all' | ExpenseCategory>('all')
  const [selectedStatus, setSelectedStatus] = useState<'all' | ReimbursementStatus>('all')
  const [selectedYear, setSelectedYear] = useState<'all' | '2026' | '2025'>('all')
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)
  const [isRaiseModalOpen, setIsRaiseModalOpen] = useState(false)

  const stats = useMemo(() => {
    const total = requests.length
    const pending = requests.filter((r) => r.status === 'Pending').length
    const approvedList = requests.filter((r) => r.status === 'Approved')
    const rejected = requests.filter((r) => r.status === 'Rejected').length
    const totalReimbursed = approvedList.reduce((sum, item) => sum + item.amount, 0)
    return {
      total,
      pending,
      approved: approvedList.length,
      rejected,
      totalReimbursed,
    }
  }, [requests])

  const filteredRequests = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return requests.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false
      if (selectedStatus !== 'all' && item.status !== selectedStatus) return false
      if (selectedYear !== 'all' && item.year !== selectedYear) return false
      if (!query) return true
      return (
        item.expenseTitle.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.requestDate.toLowerCase().includes(query)
      )
    })
  }, [requests, searchQuery, selectedCategory, selectedStatus, selectedYear])

  const selectedRequest = useMemo(
    () => requests.find((r) => r.id === selectedRequestId) ?? null,
    [requests, selectedRequestId]
  )

  const handleUpdateStatus = (id: string, status: ReimbursementStatus) => {
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    )
  }

  const statCards = [
    {
      label: 'Total Requests',
      value: String(stats.total),
      icon: FileText,
      cardClass: 'bg-[#F7F5FF] border-[#EAE4FF]',
      iconBoxClass: 'bg-white text-[#5B50EC] border-[#EAE4FF]',
    },
    {
      label: 'Pending',
      value: String(stats.pending),
      icon: Clock,
      cardClass: 'bg-[#FFF8EE] border-[#FDE8CC]',
      iconBoxClass: 'bg-white text-[#D97706] border-[#FDE8CC]',
    },
    {
      label: 'Approved',
      value: String(stats.approved),
      icon: CheckCircle2,
      cardClass: 'bg-[#EFFBF4] border-[#D7F5E3]',
      iconBoxClass: 'bg-white text-[#16A34A] border-[#D7F5E3]',
    },
    {
      label: 'Rejected',
      value: String(stats.rejected),
      icon: XCircle,
      cardClass: 'bg-[#FEF2F2] border-[#FECACA]',
      iconBoxClass: 'bg-white text-[#EF4444] border-[#FECACA]',
    },
    {
      label: 'Total Reimbursed',
      value: formatReimbursementINR(stats.totalReimbursed),
      icon: Wallet,
      cardClass: 'bg-[#EFF6FF] border-[#D7E7FE]',
      iconBoxClass: 'bg-white text-[#2563EB] border-[#D7E7FE]',
    },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#1A1625]">Reimbursement Requests</h2>
          <p className="text-xs text-[#6B667D] mt-0.5">
            {isMeMode
              ? 'Raise and track your reimbursement requests with Chairman & Finance.'
              : 'View and manage reimbursement requests for this employee.'}
          </p>
        </div>

        {isMeMode && (
          <button
            type="button"
            onClick={() => setIsRaiseModalOpen(true)}
            className="px-3.5 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Raise Request</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.label}
              className={`border rounded-xl p-3.5 flex items-center gap-3 ${card.cardClass}`}
            >
              <div
                className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 ${card.iconBoxClass}`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-[#6B667D] truncate">{card.label}</p>
                <p className="text-base sm:text-lg font-bold text-[#1A1625] leading-tight truncate">
                  {card.value}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 text-[#6B667D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by expense title..."
            aria-label="Search reimbursement requests"
            className="w-full border border-[#E2DFF0] rounded-lg pl-8 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] bg-white focus:outline-none focus:border-[#5B50EC]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Briefcase className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(e.target.value as 'all' | ExpenseCategory)
              }
              aria-label="Filter by expense category"
              className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="Business Travel">Business Travel</option>
              <option value="Accommodation">Accommodation</option>
              <option value="Employee Meals">Employee Meals</option>
              <option value="Training & Development">Training &amp; Development</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <BarChart2 className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(e.target.value as 'all' | ReimbursementStatus)
              }
              aria-label="Filter by status"
              className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <Calendar className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedYear}
              onChange={(e) =>
                setSelectedYear(e.target.value as 'all' | '2026' | '2025')
              }
              aria-label="Filter by year"
              className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="all">All Year</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl bg-white">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#6B667D]">
              <th className="py-3 px-4">Request Date</th>
              <th className="py-3 px-4">Expense Title</th>
              <th className="py-3 px-4">Expense Category</th>
              <th className="py-3 px-4">Amount</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Submitted On</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1EFF8] text-xs">
            {filteredRequests.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-8 px-4 text-center text-xs text-[#6B667D]">
                  No reimbursement requests match your filters.
                </td>
              </tr>
            ) : (
              filteredRequests.map((row) => {
                const CategoryIcon = CATEGORY_ICONS[row.category]
                const statusStyle = REIMBURSEMENT_STATUS_STYLES[row.status]
                return (
                  <tr key={row.id} className="hover:bg-[#FAF9FE] transition">
                    <td className="py-3 px-4 font-medium text-[#1A1625] whitespace-nowrap">
                      {row.requestDate}
                    </td>
                    <td className="py-3 px-4 text-[#1A1625] font-medium whitespace-nowrap">
                      {row.expenseTitle}
                    </td>
                    <td className="py-3 px-4 text-[#3D3850] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <CategoryIcon className="w-3.5 h-3.5 text-[#5B50EC] shrink-0" />
                        <span>{row.category}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#1A1625] whitespace-nowrap">
                      {formatReimbursementINR(row.amount)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${statusStyle.badge}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-[#6B667D] whitespace-nowrap">
                      {row.submittedOn}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedRequestId(row.id)}
                        aria-label={`View reimbursement details for ${row.expenseTitle}`}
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

      <ReimbursementRequestDetailsModal
        isOpen={Boolean(selectedRequest)}
        onClose={() => setSelectedRequestId(null)}
        request={selectedRequest}
        employeeName={employeeName}
        isMeMode={isMeMode}
        onUpdateStatus={handleUpdateStatus}
      />

      {isMeMode && (
        <RaiseReimbursementModal
          isOpen={isRaiseModalOpen}
          onClose={() => setIsRaiseModalOpen(false)}
          employeeName={employeeName}
          onSubmit={(newReq) => setRequests((prev) => [newReq, ...prev])}
        />
      )}
    </div>
  )
}
