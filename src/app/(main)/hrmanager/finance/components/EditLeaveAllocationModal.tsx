'use client'

import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  BriefcaseMedical,
  Calendar,
  CalendarCheck,
  ChevronDown,
  Coffee,
  CreditCard,
  Save,
  SquarePen,
  X,
} from 'lucide-react'
import { ReusableAvatar } from '@/components/reusableComponents'
import { useModalScrollLock } from './useModalScrollLock'
import type {
  LeaveAllocation,
  LeaveCategoryKey,
  LeaveEmployeeSummary,
} from './hrLeaveData'

interface EditLeaveAllocationModalProps {
  isOpen: boolean
  onClose: () => void
  employee: LeaveEmployeeSummary
  allocation: LeaveAllocation
  onSave: (updated: LeaveAllocation) => void
}

const ALLOCATION_FIELDS: {
  key: LeaveCategoryKey
  label: string
  icon: React.ComponentType<{ className?: string }>
  iconBoxClass: string
}[] = [
  {
    key: 'annual',
    label: 'Annual Leave',
    icon: CalendarCheck,
    iconBoxClass: 'bg-[#F3EEFF] text-[#5B50EC]',
  },
  {
    key: 'sick',
    label: 'Sick Leave',
    icon: BriefcaseMedical,
    iconBoxClass: 'bg-[#ECFBF3] text-[#16A34A]',
  },
  {
    key: 'casual',
    label: 'Casual Leave',
    icon: Coffee,
    iconBoxClass: 'bg-[#FFF4EB] text-[#D97706]',
  },
  {
    key: 'paid',
    label: 'Paid Leave',
    icon: CreditCard,
    iconBoxClass: 'bg-[#EFF6FF] text-[#2563EB]',
  },
]

export default function EditLeaveAllocationModal({
  isOpen,
  onClose,
  employee,
  allocation,
  onSave,
}: EditLeaveAllocationModalProps) {
  const [formState, setFormState] = useState<LeaveAllocation>(allocation)

  useEffect(() => {
    if (isOpen) {
      setFormState(allocation)
    }
  }, [isOpen, allocation])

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

  const totalLeaves =
    formState.annual + formState.sick + formState.casual + formState.paid

  const handleNumberChange = (key: LeaveCategoryKey, rawValue: string) => {
    const parsed = Number.parseInt(rawValue, 10)
    const sanitized = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(365, parsed))
    setFormState((prev) => ({
      ...prev,
      [key]: sanitized,
    }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    onSave(formState)
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overscroll-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-leave-allocation-title"
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#EAE7F5] flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#EFEDF7] flex items-start justify-between gap-3 shrink-0 bg-white">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <SquarePen className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2
                id="edit-leave-allocation-title"
                className="text-sm sm:text-base font-bold text-[#1A1625] leading-tight"
              >
                Edit Leave Allocation
              </h2>
              <p className="text-[11px] sm:text-xs text-[#6B667D] mt-0.5">
                Update the employee&apos;s annual leave entitlements for the current year.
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
          <div className="flex-1 overflow-y-auto overscroll-contain custom-scrollbar px-4 sm:px-6 py-4 space-y-5">
            <div className="bg-[#F7F5FF] border border-[#ECE8FA] rounded-xl p-3 sm:p-3.5 flex items-center gap-3">
              <ReusableAvatar
                src={employee.avatar}
                name={employee.name}
                alt={employee.name}
                size={42}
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
                  <span aria-hidden="true">|</span>
                  <span>Joining Date: {employee.joiningDate}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="space-y-1.5">
                <label
                  htmlFor="leave-allocation-year"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Allocation Year <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    id="leave-allocation-year"
                    value={formState.year}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, year: e.target.value }))
                    }
                    className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="leave-effective-from"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Effective From <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="leave-effective-from"
                    type="date"
                    required
                    value={formState.effectiveFrom}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, effectiveFrom: e.target.value }))
                    }
                    className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="leave-total-per-year"
                  className="block text-xs font-semibold text-[#1A1625]"
                >
                  Total Leaves Per Year <span className="text-[#EF4444]">*</span>
                </label>
                <div className="flex items-center justify-between border border-[#E2DFF0] rounded-lg px-3 py-2 bg-[#FAF9FD]">
                  <input
                    id="leave-total-per-year"
                    type="number"
                    readOnly
                    value={totalLeaves}
                    className="w-full bg-transparent text-xs font-bold text-[#1A1625] focus:outline-none"
                  />
                  <span className="text-xs text-[#6B667D] shrink-0 ml-2">days</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">
                Leave Allocation (Days)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ALLOCATION_FIELDS.map((field) => {
                  const Icon = field.icon
                  return (
                    <div
                      key={field.key}
                      className="border border-[#EAE7F5] rounded-xl p-3 flex items-center justify-between gap-3 bg-white"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${field.iconBoxClass}`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <label
                          htmlFor={`allocation-${field.key}`}
                          className="text-xs font-semibold text-[#1A1625] truncate"
                        >
                          {field.label} <span className="text-[#EF4444]">*</span>
                        </label>
                      </div>

                      <div className="flex items-center border border-[#E2DFF0] rounded-lg px-2.5 py-1.5 bg-white focus-within:border-[#5B50EC] w-24 shrink-0">
                        <input
                          id={`allocation-${field.key}`}
                          type="number"
                          min={0}
                          max={365}
                          required
                          value={formState[field.key]}
                          onChange={(e) => handleNumberChange(field.key, e.target.value)}
                          className="w-full text-xs font-semibold text-[#1A1625] focus:outline-none"
                        />
                        <span className="text-[11px] text-[#6B667D] shrink-0 ml-1">days</span>
                      </div>
                    </div>
                  )
                })}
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
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  )
}
