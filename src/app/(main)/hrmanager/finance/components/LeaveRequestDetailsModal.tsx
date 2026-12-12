'use client'

import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  Calendar,
  CheckCircle2,
  Layers,
  MessageSquare,
  X,
} from 'lucide-react'
import { ReusableAvatar } from '@/components/reusableComponents'
import { useModalScrollLock } from './useModalScrollLock'
import {
  LEAVE_BADGE_STYLES,
  LEAVE_STATUS_STYLES,
  type LeaveEmployeeSummary,
  type LeaveHistoryItem,
} from './hrLeaveData'

interface LeaveRequestDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  employee: LeaveEmployeeSummary
  request: LeaveHistoryItem | null
}

export default function LeaveRequestDetailsModal({
  isOpen,
  onClose,
  employee,
  request,
}: LeaveRequestDetailsModalProps) {
  const shouldLock = isOpen && Boolean(request)
  useModalScrollLock(shouldLock)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen || !request || typeof document === 'undefined') return null

  const statusStyle = LEAVE_STATUS_STYLES[request.status]
  const typeBadgeStyle = LEAVE_BADGE_STYLES[request.categoryKey]

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="leave-request-details-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-center justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <h2
              id="leave-request-details-title"
              className="text-sm sm:text-base font-bold text-[#1A1625] leading-tight truncate"
            >
              Leave Request Details
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#6B667D] hover:text-[#1A1625] hover:bg-[#F5F3FF] transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-4">
          <div className="bg-[#F7F5FF] border border-[#ECE8FA] rounded-xl p-3.5 flex items-center gap-3">
            <ReusableAvatar
              src={employee.avatar}
              name={employee.name}
              alt={employee.name}
              size={44}
              fallbackType="initials"
              showBorder
              borderColor="#E5E7EB"
              borderWidth={1}
            />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold text-[#1A1625] truncate">
                {employee.name}
              </p>
              <p className="text-[11px] text-[#6B667D] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-semibold text-[#3D3850]">{employee.employeeId}</span>
                <span aria-hidden="true">|</span>
                <span>{employee.designation}</span>
                <span aria-hidden="true">|</span>
                <span>{employee.department}</span>
              </p>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-xl p-4 sm:p-5 space-y-4 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] shrink-0" />
                  <span>Request Date</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#1A1625]">
                  {request.requestDate}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <Layers className="w-3.5 h-3.5 text-[#5B50EC] shrink-0" />
                  <span>Leave Type</span>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${typeBadgeStyle}`}
                >
                  {request.leaveType}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] shrink-0" />
                  <span>From</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#1A1625]">{request.from}</p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] shrink-0" />
                  <span>To</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#1A1625]">{request.to}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-[#F1EFF8]">
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] shrink-0" />
                  <span>Total Days</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#1A1625]">
                  {request.totalDays} {request.totalDays === 1 ? 'Day' : 'Days'}
                </p>
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <MessageSquare className="w-3.5 h-3.5 text-[#5C5870] shrink-0" />
                  <span>Reason</span>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#1A1625] wrap-break-word">
                  {request.reason}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] text-[#6B667D]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#5B50EC] shrink-0" />
                  <span>Status</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle.badge}`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                  {request.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-3.5 border-t border-[#EFEDF7] flex items-center justify-end shrink-0 bg-white">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-1.5 rounded-lg border border-[#D8D0FA] bg-white hover:bg-[#F5F3FF] text-[#5B50EC] text-xs font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
