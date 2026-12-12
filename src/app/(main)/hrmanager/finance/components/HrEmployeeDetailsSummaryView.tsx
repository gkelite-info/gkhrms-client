'use client'

import React from 'react'
import {
  CreditCard,
  IdCard,
  Landmark,
  Languages,
  MapPin,
  Pencil,
  ShieldCheck,
  User,
} from 'lucide-react'

export interface SavedEmployeeDetails {
  firstName: string
  lastName: string
  email: string
  phoneCode: string
  phone: string
  joiningDate: string
  experience: string
  dob: string
  gender: 'Male' | 'Female'
  address: string
  aadhaarNumber: string
  enrollmentNumber: string
  nameOnAadhaar: string
  aadhaarDob: string
  aadhaarAddress: string
  panNumber: string
  nameOnPan: string
  panDob: string
  fathersName: string
  salaryPaymentMode: string
  bankName: string
  accountNumber: string
  ifscCode: string
  nameOnAccount: string
  branch: string
  pfNumber: string
  esiNumber: string
  primaryLanguage: string
  additionalLanguages: string[]
  country: string
  state: string
  city: string
  locationAddress: string
}

interface HrEmployeeDetailsSummaryViewProps {
  details: SavedEmployeeDetails
  onEdit?: () => void
  hideEdit?: boolean
}

function formatDisplayDate(raw: string, fallback: string): string {
  if (!raw) return fallback
  const parsed = new Date(raw)
  if (Number.isNaN(parsed.getTime())) return raw
  return parsed.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function DetailRow({
  label,
  value,
  bold = false,
}: {
  label: string
  value: React.ReactNode
  bold?: boolean
}) {
  return (
    <div className="flex items-start gap-2 sm:gap-3 text-xs leading-relaxed">
      <span className="text-[#6B667D] w-32 sm:w-36 shrink-0">{label}</span>
      <span className="text-[#6B667D] shrink-0" aria-hidden="true">
        :
      </span>
      <span
        className={`flex-1 min-w-0 break-words ${
          bold ? 'font-bold text-[#1A1625]' : 'font-medium text-[#1A1625]'
        }`}
      >
        {value}
      </span>
    </div>
  )
}

export default function HrEmployeeDetailsSummaryView({
  details,
  onEdit,
  hideEdit = false,
}: HrEmployeeDetailsSummaryViewProps) {
  const fullName =
    [details.firstName, details.lastName].filter(Boolean).join(' ').trim() || 'Rahul Sharma'
  const displayEmail = details.email || 'rahul.sharma@gk.com'
  const displayMobile = `${details.phoneCode || '+91'} ${details.phone || '98765 43210'}`
  const displayJoining = formatDisplayDate(details.joiningDate, '12 Nov 2024')
  const displayExperience = details.experience ? `${details.experience} Years` : '6 Years'
  const displayDob = formatDisplayDate(details.dob, '15 Aug 1992')
  const displayAddress = details.address || 'B-102, Green Residency, Hinjewadi, Pune - 411057'

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-[#1A1625] leading-tight">Employee Details</h2>
          <p className="text-xs text-[#6B667D] mt-0.5">
            Complete employee information, identity, bank, statutory and other details.
          </p>
        </div>
        {!hideEdit && onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="self-start sm:self-auto px-3.5 py-2 rounded-lg border border-[#D8D0FA] bg-white hover:bg-[#F5F3FF] text-[#5B50EC] text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Details</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <User className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Personal Information</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow label="Full Name" value={fullName} />
            <DetailRow label="Email" value={displayEmail} />
            <DetailRow label="Mobile" value={displayMobile} />
            <DetailRow label="Date of Joining" value={displayJoining} />
            <DetailRow label="Experience" value={displayExperience} />
            <DetailRow label="Date of Birth" value={displayDob} />
            <DetailRow label="Gender" value={details.gender || 'Male'} />
            <DetailRow label="Address" value={displayAddress} />
          </div>
        </div>

        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <Landmark className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">
              Bank / Payment Information
            </h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow
              label="Salary Payment Mode"
              value={details.salaryPaymentMode || 'Bank Transfer'}
            />
            <DetailRow label="Bank Name" value={details.bankName || 'HDFC Bank'} />
            <DetailRow label="Account Number" value={details.accountNumber || '5010 0123 4567'} />
            <DetailRow label="IFSC Code" value={details.ifscCode || 'HDFC0001234'} bold />
            <DetailRow label="Name on Account" value={details.nameOnAccount || fullName} />
            <DetailRow label="Branch" value={details.branch || 'Hinjewadi, Pune'} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <IdCard className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">
              Identity Information – Aadhaar
            </h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow label="Aadhaar Number" value={details.aadhaarNumber || '1234 5678 9012'} />
            <DetailRow
              label="Enrollment Number"
              value={details.enrollmentNumber || 'ENR567890'}
              bold
            />
            <DetailRow label="Name on Aadhaar" value={details.nameOnAadhaar || fullName} />
            <DetailRow
              label="Date of Birth"
              value={formatDisplayDate(details.aadhaarDob, displayDob)}
            />
            <DetailRow label="Address" value={details.aadhaarAddress || displayAddress} />
          </div>
        </div>

        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <CreditCard className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">PAN Card</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow label="PAN Number" value={details.panNumber || 'ABCDE1234F'} bold />
            <DetailRow label="Name on PAN" value={details.nameOnPan || fullName} />
            <DetailRow
              label="Date of Birth"
              value={formatDisplayDate(details.panDob, displayDob)}
            />
            <DetailRow label="Father's Name" value={details.fathersName || 'Rajesh Sharma'} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <ShieldCheck className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Statutory Information</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow label="PF Number" value={details.pfNumber || 'PFPUN1234567'} bold />
            <DetailRow label="ESI Number" value={details.esiNumber || 'ESI1234567890'} bold />
          </div>
        </div>

        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <Languages className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Language</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow label="Primary Language" value={details.primaryLanguage || 'English'} />
            <DetailRow
              label="Additional Languages"
              value={
                <div className="flex flex-wrap gap-1.5">
                  {(details.additionalLanguages.length > 0
                    ? details.additionalLanguages
                    : ['Hindi', 'Telugu']
                  ).map((lang) => (
                    <span
                      key={lang}
                      className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              }
            />
          </div>
        </div>

        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <MapPin className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Location</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-2.5">
            <DetailRow label="Country" value={details.country || 'India'} />
            <DetailRow label="State" value={details.state || 'Maharashtra'} />
            <DetailRow label="City" value={details.city || 'Pune'} />
          </div>
        </div>
      </div>
    </div>
  )
}
