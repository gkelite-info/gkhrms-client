'use client'

import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'
import {
  Banknote,
  Briefcase,
  Calendar,
  Car,
  Check,
  Download,
  Eye,
  FileText,
  Hourglass,
  Info,
  Landmark,
  Layers,
  Paperclip,
  SendHorizontal,
  X,
} from 'lucide-react'
import { useModalScrollLock } from './useModalScrollLock'
import {
  formatReimbursementINR,
  REIMBURSEMENT_STATUS_STYLES,
  type ReimbursementRequestItem,
  type ReimbursementStatus,
} from './hrReimbursementData'

interface ReimbursementRequestDetailsModalProps {
  isOpen: boolean
  onClose: () => void
  request: ReimbursementRequestItem | null
  employeeName: string
  isMeMode?: boolean
  onUpdateStatus: (id: string, status: ReimbursementStatus) => void
}

export default function ReimbursementRequestDetailsModal({
  isOpen,
  onClose,
  request,
  employeeName,
  isMeMode = false,
  onUpdateStatus,
}: ReimbursementRequestDetailsModalProps) {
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

  const statusStyle = REIMBURSEMENT_STATUS_STYLES[request.status]

  const timelineSteps = [
    {
      title: 'Request Submitted',
      subtitle: request.submittedOn,
      actor: employeeName,
      state: 'completed' as const,
    },
    {
      title: isMeMode ? 'Chairman Approval' : 'HR Review',
      subtitle:
        request.status === 'Pending'
          ? 'Current Stage'
          : request.status === 'Approved'
          ? 'Approved'
          : 'Rejected',
      actor: isMeMode ? request.submittedTo || 'Chairman & Finance' : 'HR Manager',
      state:
        request.status === 'Pending'
          ? ('current' as const)
          : request.status === 'Approved'
          ? ('completed' as const)
          : ('rejected' as const),
    },
    {
      title: 'Finance Processing',
      subtitle: request.status === 'Approved' ? 'Completed' : 'Pending',
      actor: isMeMode ? 'Finance' : 'Accountant',
      state: request.status === 'Approved' ? ('completed' as const) : ('upcoming' as const),
    },
    {
      title: 'Completed',
      subtitle: request.status === 'Approved' ? 'Reimbursed' : 'Pending',
      actor: '-',
      state: request.status === 'Approved' ? ('completed' as const) : ('upcoming' as const),
    },
  ]

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reimbursement-details-title"
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="reimbursement-details-title"
                className="text-base sm:text-lg font-bold text-[#1A1625] leading-tight"
              >
                Reimbursement Request Details
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                View complete details, attachment and approval progress for this request.
              </p>
            </div>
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

        <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 space-y-4">
              <div className="border border-[#EAE7F5] rounded-xl overflow-hidden bg-white">
                <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#5B50EC] shrink-0" />
                  <h3 className="text-sm font-bold text-[#1A1625]">Request Summary</h3>
                </div>

                <div className="p-4 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Car className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#6B667D] leading-tight">Expense Title</p>
                        <p className="text-xs font-bold text-[#1A1625] leading-snug mt-0.5 wrap-break-word">
                          {request.expenseTitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Briefcase className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#6B667D] leading-tight">Category</p>
                        <p className="text-xs font-bold text-[#1A1625] leading-snug mt-0.5 wrap-break-word">
                          {request.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Calendar className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#6B667D] leading-tight">Expense Date</p>
                        <p className="text-xs font-bold text-[#1A1625] leading-snug mt-0.5">
                          {request.requestDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] inline-flex items-center justify-center shrink-0 mt-0.5">
                        <Banknote className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#6B667D] leading-tight">Amount Claimed</p>
                        <p className="text-sm font-bold text-[#1A1625] leading-snug mt-0.5">
                          {formatReimbursementINR(request.amount)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#F1EFF8] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
                    <div className="flex items-center gap-1.5 text-[#6B667D]">
                      <Calendar className="w-3.5 h-3.5 shrink-0" />
                      <span>Submitted On :</span>
                      <span className="font-bold text-[#1A1625]">{request.submittedOn}</span>
                    </div>

                    <span className="hidden sm:inline text-[#D1D5DB]" aria-hidden="true">
                      |
                    </span>

                    <div className="flex items-center gap-1.5 text-[#6B667D]">
                      <span>Current Status :</span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle.badge}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                        {statusStyle.detailLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[#EAE7F5] rounded-xl overflow-hidden bg-white">
                <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#5B50EC] shrink-0" />
                  <h3 className="text-sm font-bold text-[#1A1625]">Expense Details</h3>
                </div>

                <div className="p-4 space-y-1.5">
                  <p className="text-xs text-[#6B667D]">Description / Reason</p>
                  <div className="bg-[#FAF9FD] border border-[#EFEDF7] rounded-xl px-3.5 py-2.5 text-xs font-medium text-[#1A1625]">
                    {request.description}
                  </div>
                </div>
              </div>

              <div className="border border-[#EAE7F5] rounded-xl overflow-hidden bg-white">
                <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                  <Paperclip className="w-4 h-4 text-[#5B50EC] shrink-0" />
                  <h3 className="text-sm font-bold text-[#1A1625]">
                    Attachments ({request.attachments.length})
                  </h3>
                </div>

                <div className="p-4 space-y-2">
                  {request.attachments.map((file) => (
                    <div
                      key={file.name}
                      className="border border-[#EFEDF7] rounded-xl p-3 flex items-center justify-between gap-3 bg-[#FAF9FD]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#FEE2E2] text-[#EF4444] flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#1A1625] truncate">
                            {file.name}
                          </p>
                          <p className="text-[11px] text-[#6B667D]">{file.size}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Download ${file.name}`}
                          className="w-8 h-8 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white inline-flex items-center justify-center transition cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Preview ${file.name}`}
                          className="w-8 h-8 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white inline-flex items-center justify-center transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[#EAE7F5] rounded-xl overflow-hidden bg-white">
                <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-[#5B50EC] shrink-0" />
                  <h3 className="text-sm font-bold text-[#1A1625]">
                    Employee Bank Details
                  </h3>
                </div>

                <div className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#6B667D]">Bank Name</p>
                    <p className="font-bold text-[#1A1625]">{request.bankDetails.bankName}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#6B667D]">Account Holder Name</p>
                    <p className="font-bold text-[#1A1625] truncate">
                      {request.bankDetails.accountHolderName}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#6B667D]">Account Number</p>
                    <p className="font-bold text-[#1A1625]">{request.bankDetails.accountNumber}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#6B667D]">IFSC Code</p>
                    <p className="font-bold text-[#1A1625]">{request.bankDetails.ifscCode}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="border border-[#EAE7F5] rounded-xl overflow-hidden bg-white">
                  <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                    <Hourglass className="w-4 h-4 text-[#5B50EC] shrink-0" />
                    <h3 className="text-sm font-bold text-[#1A1625]">
                      Approval Timeline
                    </h3>
                  </div>

                  <div className="p-4 space-y-2.5">
                    {timelineSteps.map((step) => {
                      const isCurrent = step.state === 'current'
                      const isCompleted = step.state === 'completed'
                      const isRejected = step.state === 'rejected'

                      return (
                        <div
                          key={step.title}
                          className={`rounded-xl p-3 flex items-start justify-between gap-3 ${
                            isCurrent ? 'bg-[#F5F3FF] border border-[#E4DDFC]' : ''
                          }`}
                        >
                          <div className="flex items-start gap-2.5 min-w-0">
                            {isCompleted ? (
                              <span className="w-5 h-5 rounded-full bg-[#5B50EC] text-white flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-3 h-3 stroke-[2.5]" />
                              </span>
                            ) : isRejected ? (
                              <span className="w-5 h-5 rounded-full bg-[#EF4444] text-white flex items-center justify-center shrink-0 mt-0.5">
                                <X className="w-3 h-3 stroke-[2.5]" />
                              </span>
                            ) : isCurrent ? (
                              <span className="w-5 h-5 rounded-full border-2 border-[#5B50EC] bg-white shrink-0 mt-0.5" />
                            ) : (
                              <span className="w-5 h-5 rounded-full bg-[#F1F5F9] shrink-0 mt-0.5" />
                            )}
                            <div className="min-w-0">
                              <p
                                className={`text-xs font-bold ${
                                  isCurrent
                                    ? 'text-[#5B50EC]'
                                    : isRejected
                                    ? 'text-[#DC2626]'
                                    : step.state === 'upcoming'
                                    ? 'text-[#3D3850]'
                                    : 'text-[#1A1625]'
                                }`}
                              >
                                {step.title}
                              </p>
                              <p
                                className={`text-[11px] mt-0.5 ${
                                  isCurrent ? 'text-[#5B50EC] font-medium' : 'text-[#6B667D]'
                                }`}
                              >
                                {step.subtitle}
                              </p>
                            </div>
                          </div>

                          <span
                            className={`text-xs shrink-0 ${
                              isCurrent ? 'font-bold text-[#1A1625]' : 'font-medium text-[#6B667D]'
                            }`}
                          >
                            {step.actor}
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>

                <div className="border border-[#EAE7F5] rounded-xl overflow-hidden bg-white">
                  <div className="bg-[#F6F4FE] px-4 py-2.5 border-b border-[#EAE7F5] flex items-center gap-2">
                    <Info className="w-4 h-4 text-[#5B50EC] shrink-0" />
                    <h3 className="text-sm font-bold text-[#1A1625]">
                      Request Information
                    </h3>
                  </div>

                  <div className="p-4 space-y-2.5 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="text-[#6B667D] w-28 shrink-0">Request ID</span>
                      <span className="text-[#6B667D]" aria-hidden="true">
                        :
                      </span>
                      <span className="font-bold text-[#1A1625]">{request.id}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#6B667D] w-28 shrink-0">Total Amount</span>
                      <span className="text-[#6B667D]" aria-hidden="true">
                        :
                      </span>
                      <span className="font-bold text-[#1A1625]">
                        {formatReimbursementINR(request.amount)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[#6B667D] w-28 shrink-0">Submitted On</span>
                      <span className="text-[#6B667D]" aria-hidden="true">
                        :
                      </span>
                      <span className="font-bold text-[#1A1625]">{request.submittedOn}</span>
                    </div>
                    {(isMeMode || request.submittedTo) && (
                      <div className="flex items-center gap-3">
                        <span className="text-[#6B667D] w-28 shrink-0">Requested To</span>
                        <span className="text-[#6B667D]" aria-hidden="true">
                          :
                        </span>
                        <span className="font-bold text-[#5B50EC]">
                          {request.submittedTo || 'Chairman & Finance'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {request.status === 'Pending' && !isMeMode ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateStatus(request.id, 'Rejected')
                      onClose()
                    }}
                    className="px-4 py-2.5 rounded-xl border border-[#FECACA] bg-white hover:bg-[#FEF2F2] text-[#DC2626] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject Request</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateStatus(request.id, 'Approved')
                      onClose()
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer"
                  >
                    <SendHorizontal className="w-3.5 h-3.5" />
                    <span>Approve &amp; Forward</span>
                  </button>
                </div>
              ) : (
                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 rounded-xl border border-[#D8D0FA] bg-white hover:bg-[#F5F3FF] text-[#5B50EC] text-xs font-semibold transition cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )
}
