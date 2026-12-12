'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Banknote,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  FileText,
  Paperclip,
  SendHorizontal,
  X,
} from 'lucide-react'
import { useModalScrollLock } from './useModalScrollLock'
import type { ExpenseCategory, ReimbursementRequestItem } from './hrReimbursementData'

interface RaiseReimbursementModalProps {
  isOpen: boolean
  onClose: () => void
  employeeName: string
  onSubmit: (request: ReimbursementRequestItem) => void
}

type RequestTarget = 'Chairman & Finance' | 'Chairman' | 'Finance'

function formatDisplayDate(rawDate: string): string {
  const parsed = new Date(rawDate)
  if (Number.isNaN(parsed.getTime())) return rawDate
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export default function RaiseReimbursementModal({
  isOpen,
  onClose,
  employeeName,
  onSubmit,
}: RaiseReimbursementModalProps) {
  const [expenseTitle, setExpenseTitle] = useState('')
  const [category, setCategory] = useState<ExpenseCategory>('Business Travel')
  const [expenseDate, setExpenseDate] = useState('2026-12-10')
  const [amount, setAmount] = useState('')
  const [submittedTo, setSubmittedTo] = useState<RequestTarget>('Chairman & Finance')
  const [description, setDescription] = useState('')
  const [attachmentName, setAttachmentName] = useState('')

  useModalScrollLock(isOpen)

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

  if (!isOpen || typeof document === 'undefined') return null

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const parsedAmount = Number.parseFloat(amount)
    if (!expenseTitle.trim() || Number.isNaN(parsedAmount) || parsedAmount <= 0) return

    const displayDate = formatDisplayDate(expenseDate)
    const year = expenseDate.slice(0, 4) || '2026'
    const nowTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })

    const newRequest: ReimbursementRequestItem = {
      id: `REQ-${Math.floor(1030 + Math.random() * 890)}`,
      year,
      requestDate: displayDate,
      expenseTitle: expenseTitle.trim(),
      category,
      amount: Math.round(parsedAmount),
      status: 'Pending',
      submittedOn: `${displayDate}, ${nowTime}`,
      submittedTo,
      description: description.trim() || 'Reimbursement request submitted to Chairman & Finance.',
      attachments: [
        {
          name: attachmentName || 'expense_receipt.pdf',
          size: '245 KB',
        },
      ],
      bankDetails: {
        bankName: 'HDFC Bank',
        accountHolderName: employeeName,
        accountNumber: '**** 4429',
        ifscCode: 'HDFC0001042',
      },
    }

    onSubmit(newRequest)
    setExpenseTitle('')
    setAmount('')
    setDescription('')
    setAttachmentName('')
    onClose()
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="raise-reimbursement-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="raise-reimbursement-title"
                className="text-base font-bold text-[#1A1625] leading-tight"
              >
                Raise Reimbursement Request
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                Submit an expense reimbursement request to Chairman &amp; Finance for approval.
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

        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="raise-expense-title"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Expense Title <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  id="raise-expense-title"
                  type="text"
                  required
                  value={expenseTitle}
                  onChange={(e) => setExpenseTitle(e.target.value)}
                  placeholder="e.g. Executive Travel - Client Visit"
                  className="w-full border border-[#E2DFF0] rounded-lg px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="raise-expense-category"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Expense Category <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Briefcase className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="raise-expense-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                    className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="Business Travel">Business Travel</option>
                    <option value="Accommodation">Accommodation</option>
                    <option value="Employee Meals">Employee Meals</option>
                    <option value="Training & Development">Training &amp; Development</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="raise-request-to"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Send Request To <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Building2 className="w-3.5 h-3.5 text-[#5B50EC] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="raise-request-to"
                    value={submittedTo}
                    onChange={(e) => setSubmittedTo(e.target.value as RequestTarget)}
                    className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="Chairman & Finance">Chairman &amp; Finance</option>
                    <option value="Chairman">Chairman</option>
                    <option value="Finance">Finance</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="raise-expense-date"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Expense Date <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="raise-expense-date"
                    type="date"
                    required
                    value={expenseDate}
                    onChange={(e) => setExpenseDate(e.target.value)}
                    className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="raise-expense-amount"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Amount (₹) <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Banknote className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="raise-expense-amount"
                    type="number"
                    min={1}
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g. 2500"
                    className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs font-medium text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="raise-expense-description"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Description / Reason <span className="text-[#EF4444]">*</span>
                </label>
                <textarea
                  id="raise-expense-description"
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide details about the expense..."
                  className="w-full border border-[#E2DFF0] rounded-lg px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label
                  htmlFor="raise-expense-receipt"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Attachment (Receipt / Bill)
                </label>
                <label
                  htmlFor="raise-expense-receipt"
                  className="flex items-center justify-between gap-3 border border-dashed border-[#D8D0FA] rounded-xl px-3.5 py-2.5 bg-[#FAF9FD] hover:bg-[#F5F3FF] transition cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2 text-xs text-[#6B667D] truncate">
                    <Paperclip className="w-3.5 h-3.5 text-[#5B50EC] shrink-0" />
                    <span className="truncate">
                      {attachmentName || 'Choose PDF or image receipt (optional)'}
                    </span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#5B50EC] shrink-0">
                    Browse
                  </span>
                  <input
                    id="raise-expense-receipt"
                    type="file"
                    accept=".pdf,image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      setAttachmentName(file ? file.name : '')
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-3.5 border-t border-[#EFEDF7] flex flex-wrap items-center justify-end gap-2.5 shrink-0 bg-white">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#FAF9FD] text-xs font-semibold text-[#3D3850] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer"
            >
              <SendHorizontal className="w-3.5 h-3.5" />
              <span>Submit to {submittedTo}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
