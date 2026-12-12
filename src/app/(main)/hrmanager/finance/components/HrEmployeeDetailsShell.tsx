'use client'

import React, { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ArrowLeft, Calendar, CircleDollarSign, FileText, User } from 'lucide-react'
import { ReusableAvatar } from '@/components/reusableComponents'
import HrAddEmployeeDetailsForm from './HrAddEmployeeDetailsForm'
import HrEmployeeDetailsSummaryView, {
  type SavedEmployeeDetails,
} from './HrEmployeeDetailsSummaryView'
import HrEmployeeLeaveView from './HrEmployeeLeaveView'
import HrEmployeeReimbursementView from './HrEmployeeReimbursementView'
import HrSalaryPayslipsView from './HrSalaryPayslipsView'
import type { HrPayrollEmployee } from './hrPayrollData'

export type HrEmployeeShellTab =
  | 'employee_details'
  | 'salary_payslips'
  | 'leave'
  | 'reimbursement'

export interface HrEmployeePrefill {
  firstName?: string
  lastName?: string
  employeeId?: string
  designation?: string
  department?: string
  email?: string
  phoneCode?: string
  phone?: string
  joiningDate?: string
}

interface HrEmployeeDetailsShellProps {
  employee?: HrPayrollEmployee | null
  prefill?: HrEmployeePrefill
  basePath: string
  hideBackButton?: boolean
  isMeMode?: boolean
  onBackToDirectory: () => void
  onViewPayslip: () => void
  onOpenTickets?: () => void
}

const SHELL_TABS: {
  id: HrEmployeeShellTab
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'employee_details', label: 'Employee Details', icon: User },
  { id: 'salary_payslips', label: 'Salary & Payslips', icon: FileText },
  { id: 'leave', label: 'Leave', icon: Calendar },
  { id: 'reimbursement', label: 'Reimbursement', icon: CircleDollarSign },
]

export default function HrEmployeeDetailsShell({
  employee,
  prefill,
  basePath,
  hideBackButton = false,
  isMeMode = false,
  onBackToDirectory,
  onViewPayslip,
}: HrEmployeeDetailsShellProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawTab = searchParams.get('tab')?.toLowerCase()
  const activeTab: HrEmployeeShellTab =
    rawTab === 'salary_payslips' || rawTab === 'leave' || rawTab === 'reimbursement'
      ? rawTab
      : 'employee_details'

  const handleTabChange = (tab: HrEmployeeShellTab) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', tab)
    router.push(`${basePath}?${params.toString()}`)
  }

  const resolvedHeader = useMemo(() => {
    const prefillName = [prefill?.firstName, prefill?.lastName].filter(Boolean).join(' ').trim()
    return {
      name: prefillName || employee?.name || 'Rahul Sharma',
      employeeId: prefill?.employeeId || employee?.employeeId || 'GK0123',
      designation: prefill?.designation || employee?.designation || 'Software Engineer',
      department: prefill?.department || employee?.department || 'Technology',
      joiningDate: prefill?.joiningDate || '12 Nov 2024',
      avatar: employee?.avatar || null,
    }
  }, [employee, prefill])

  const [photoPreview, setPhotoPreview] = useState<string | null>(resolvedHeader.avatar)
  const [savedDetails, setSavedDetails] = useState<SavedEmployeeDetails | null>(null)
  const [isEditingDetails, setIsEditingDetails] = useState(true)

  const meDefaultDetails: SavedEmployeeDetails = useMemo(
    () => ({
      firstName: prefill?.firstName || 'Eleanor',
      lastName: prefill?.lastName || 'Vance',
      email: prefill?.email || 'eleanor.vance@gkhrms.com',
      phoneCode: '+91',
      phone: '98765 41230',
      joiningDate: prefill?.joiningDate || '2021-07-01',
      experience: '8',
      dob: '1990-05-14',
      gender: 'Female',
      address: '42, Jubilee Hills, Road No. 12, Hyderabad - 500033',
      aadhaarNumber: '7412 8520 9631',
      enrollmentNumber: '1024/85210/01472',
      nameOnAadhaar: 'Eleanor Vance',
      aadhaarDob: '1990-05-14',
      aadhaarAddress: '42, Jubilee Hills, Road No. 12, Hyderabad - 500033',
      panNumber: 'ABCPV4812K',
      nameOnPan: 'Eleanor Vance',
      panDob: '1990-05-14',
      fathersName: 'Arthur Vance',
      salaryPaymentMode: 'Bank Transfer',
      bankName: 'HDFC Bank',
      accountNumber: '50100239484429',
      ifscCode: 'HDFC0001042',
      nameOnAccount: 'Eleanor Vance',
      branch: 'Jubilee Hills',
      pfNumber: 'TS/HYD/0045210/000/001042',
      esiNumber: '31001248950010999',
      primaryLanguage: 'English',
      additionalLanguages: ['Hindi', 'Telugu'],
      country: 'India',
      state: 'Telangana',
      city: 'Hyderabad',
      locationAddress: 'HITEC City, Madhapur, Hyderabad - 500081',
    }),
    [prefill]
  )

  const handleSaveDetails = (details: SavedEmployeeDetails) => {
    setSavedDetails(details)
    setIsEditingDetails(false)
  }

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-2xs border border-[#EAE7F5] space-y-5">
        <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
          {!hideBackButton && (
            <button
              type="button"
              onClick={onBackToDirectory}
              aria-label="Back to employee records"
              className="w-9 h-9 rounded-full bg-[#F5F3FF] hover:bg-[#EAE5FF] text-[#3D3850] flex items-center justify-center transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          <ReusableAvatar
            src={photoPreview}
            name={resolvedHeader.name}
            alt={resolvedHeader.name}
            size={56}
            fallbackType="initials"
            showBorder
            borderColor="#E5E7EB"
            borderWidth={1}
          />

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-[#1A1625] leading-tight truncate">
              {resolvedHeader.name}
            </h1>
            <p className="text-xs text-[#6B667D] mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className="font-semibold text-[#3D3850]">{resolvedHeader.employeeId}</span>
              <span aria-hidden="true">|</span>
              <span>{resolvedHeader.designation}</span>
              <span aria-hidden="true">|</span>
              <span>{resolvedHeader.department}</span>
            </p>
          </div>
        </div>

        <div className="bg-[#FAF9FD] rounded-xl p-1.5 border border-[#EFEDF7] flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
          {SHELL_TABS.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`flex-1 min-w-fit flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs transition whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#5B50EC] text-white font-semibold shadow-sm'
                    : 'text-[#3D3850] hover:bg-white font-medium'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {activeTab === 'employee_details' &&
          (isMeMode ? (
            <HrEmployeeDetailsSummaryView details={meDefaultDetails} hideEdit />
          ) : isEditingDetails || !savedDetails ? (
            <HrAddEmployeeDetailsForm
              employee={employee}
              prefill={prefill}
              initialValues={savedDetails}
              photoPreview={photoPreview}
              onPhotoChange={setPhotoPreview}
              onSave={handleSaveDetails}
              onCancel={onBackToDirectory}
            />
          ) : (
            <HrEmployeeDetailsSummaryView
              details={savedDetails}
              onEdit={() => setIsEditingDetails(true)}
            />
          ))}

        {activeTab === 'salary_payslips' && (
          <HrSalaryPayslipsView onViewPayslip={onViewPayslip} isReadOnly={isMeMode} />
        )}

        {activeTab === 'leave' && (
          <HrEmployeeLeaveView employee={resolvedHeader} isReadOnly={isMeMode} />
        )}

        {activeTab === 'reimbursement' && (
          <HrEmployeeReimbursementView
            employeeName={resolvedHeader.name}
            isMeMode={isMeMode}
          />
        )}
      </div>
    </div>
  )
}
