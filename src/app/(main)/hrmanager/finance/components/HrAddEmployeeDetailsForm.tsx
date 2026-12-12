'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  Camera,
  ChevronDown,
  CreditCard,
  IdCard,
  Landmark,
  Languages,
  MapPin,
  Save,
  ShieldCheck,
  User,
  X,
} from 'lucide-react'
import type { HrEmployeePrefill } from './HrEmployeeDetailsShell'
import type { SavedEmployeeDetails } from './HrEmployeeDetailsSummaryView'
import type { HrPayrollEmployee } from './hrPayrollData'

interface HrAddEmployeeDetailsFormProps {
  employee?: HrPayrollEmployee | null
  prefill?: HrEmployeePrefill
  initialValues?: SavedEmployeeDetails | null
  photoPreview: string | null
  onPhotoChange: (preview: string | null) => void
  onSave: (details: SavedEmployeeDetails) => void
  onCancel: () => void
}

const LANGUAGE_OPTIONS = ['English', 'Hindi', 'Telugu', 'Tamil', 'Kannada', 'Marathi', 'Bengali']
const STATE_OPTIONS = ['Telangana', 'Karnataka', 'Maharashtra', 'Tamil Nadu', 'Delhi', 'Gujarat']
const CITY_OPTIONS = ['Hyderabad', 'Bengaluru', 'Mumbai', 'Pune', 'Chennai', 'New Delhi', 'Ahmedabad']

export default function HrAddEmployeeDetailsForm({
  employee,
  prefill,
  initialValues,
  photoPreview,
  onPhotoChange,
  onSave,
  onCancel,
}: HrAddEmployeeDetailsFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const resolvedName = [prefill?.firstName, prefill?.lastName].filter(Boolean).join(' ').trim() || employee?.name || ''
  const nameParts = resolvedName.split(/\s+/)

  const [formState, setFormState] = useState({
    firstName: initialValues?.firstName ?? (prefill?.firstName || (employee ? nameParts[0] || '' : '')),
    lastName: initialValues?.lastName ?? (prefill?.lastName || (employee ? nameParts.slice(1).join(' ') : '')),
    email: initialValues?.email ?? (prefill?.email || employee?.email || ''),
    phoneCode: initialValues?.phoneCode ?? (prefill?.phoneCode || '+91'),
    phone: initialValues?.phone ?? (prefill?.phone || ''),
    joiningDate: initialValues?.joiningDate ?? (prefill?.joiningDate || ''),
    experience: initialValues?.experience ?? '',
    dob: initialValues?.dob ?? '',
    gender: (initialValues?.gender ?? 'Male') as 'Male' | 'Female',
    address: initialValues?.address ?? '',
    aadhaarNumber: initialValues?.aadhaarNumber ?? '',
    enrollmentNumber: initialValues?.enrollmentNumber ?? '',
    nameOnAadhaar: initialValues?.nameOnAadhaar ?? '',
    aadhaarDob: initialValues?.aadhaarDob ?? '',
    aadhaarAddress: initialValues?.aadhaarAddress ?? '',
    panNumber: initialValues?.panNumber ?? '',
    nameOnPan: initialValues?.nameOnPan ?? '',
    panDob: initialValues?.panDob ?? '',
    fathersName: initialValues?.fathersName ?? '',
    salaryPaymentMode: initialValues?.salaryPaymentMode ?? '',
    bankName: initialValues?.bankName ?? '',
    accountNumber: initialValues?.accountNumber ?? '',
    ifscCode: initialValues?.ifscCode ?? '',
    nameOnAccount: initialValues?.nameOnAccount ?? '',
    branch: initialValues?.branch ?? '',
    pfNumber: initialValues?.pfNumber ?? '',
    esiNumber: initialValues?.esiNumber ?? '',
    primaryLanguage: initialValues?.primaryLanguage ?? '',
    country: initialValues?.country ?? 'India',
    state: initialValues?.state ?? '',
    city: initialValues?.city ?? '',
    locationAddress: initialValues?.locationAddress ?? '',
  })

  const [additionalLanguages, setAdditionalLanguages] = useState<string[]>(
    initialValues?.additionalLanguages ?? ['Hindi', 'Telugu']
  )

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      firstName: prefill?.firstName ?? prev.firstName,
      lastName: prefill?.lastName ?? prev.lastName,
      email: prefill?.email ?? prev.email,
      phoneCode: prefill?.phoneCode ?? prev.phoneCode,
      phone: prefill?.phone ?? prev.phone,
      joiningDate: prefill?.joiningDate ?? prev.joiningDate,
    }))
  }, [
    prefill?.firstName,
    prefill?.lastName,
    prefill?.email,
    prefill?.phoneCode,
    prefill?.phone,
    prefill?.joiningDate,
  ])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhotoChange(reader.result)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleAddLanguage = (lang: string) => {
    if (!lang || additionalLanguages.includes(lang)) return
    setAdditionalLanguages((prev) => [...prev, lang])
  }

  const handleRemoveLanguage = (lang: string) => {
    setAdditionalLanguages((prev) => prev.filter((item) => item !== lang))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({
      ...formState,
      additionalLanguages,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4 text-xs">
      <div>
        <h2 className="text-base font-bold text-[#1A1625] leading-tight">
          Add Employee Details
        </h2>
        <p className="text-xs text-[#6B667D] mt-0.5">
          Enter and maintain the complete employee information.
        </p>
      </div>

      <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
        <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
          <User className="w-4 h-4 text-[#5B50EC]" />
          <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Personal Information</h3>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex flex-col items-center justify-start lg:w-36 shrink-0 pt-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-28 h-28 rounded-full border-2 border-dashed border-[#CBD5E1] hover:border-[#5B50EC] bg-[#FAF9FD] flex flex-col items-center justify-center gap-1.5 text-[#3D3850] transition cursor-pointer overflow-hidden"
              >
                {photoPreview ? (
                  <Image
                    src={photoPreview}
                    alt="Employee preview"
                    width={112}
                    height={112}
                    unoptimized
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <Camera className="w-5 h-5 text-[#6B667D]" />
                    <span className="text-[11px] font-semibold">Upload Photo</span>
                  </>
                )}
              </button>
              <p className="text-[11px] text-[#8E89A0] mt-2 text-center">JPG, PNG (Max 2 MB)</p>
            </div>

            <div className="flex-1 min-w-0 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.firstName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, firstName: e.target.value }))
                    }
                    placeholder="Enter first name"
                    className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.lastName}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, lastName: e.target.value }))
                    }
                    placeholder="Enter last name"
                    className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="Enter email address"
                    className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Mobile <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative shrink-0">
                      <select
                        value={formState.phoneCode}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, phoneCode: e.target.value }))
                        }
                        aria-label="Country code"
                        className="appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="Enter mobile number"
                      className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Date of Joining <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formState.joiningDate}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, joiningDate: e.target.value }))
                    }
                    className={`w-full border border-[#E2DFF0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#5B50EC] ${
                      formState.joiningDate ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                    }`}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Experience (Years)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={formState.experience}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, experience: e.target.value }))
                    }
                    placeholder="Enter experience"
                    className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={formState.dob}
                    onChange={(e) => setFormState((prev) => ({ ...prev, dob: e.target.value }))}
                    className={`w-full border border-[#E2DFF0] rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-[#5B50EC] ${
                      formState.dob ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                    }`}
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center gap-4 pt-2">
                    {(['Male', 'Female'] as const).map((option) => (
                      <label
                        key={option}
                        className="inline-flex items-center gap-2 cursor-pointer text-[#1A1625] font-medium"
                      >
                        <input
                          type="radio"
                          name="gender"
                          value={option}
                          checked={formState.gender === option}
                          onChange={() => setFormState((prev) => ({ ...prev, gender: option }))}
                          className="accent-[#5B50EC] w-4 h-4 cursor-pointer"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6 pt-1">
            <label className="font-semibold text-[#1A1625] sm:w-32 shrink-0 sm:pt-2">Address</label>
            <textarea
              rows={2}
              value={formState.address}
              onChange={(e) => setFormState((prev) => ({ ...prev, address: e.target.value }))}
              placeholder="Enter full address"
              className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC] resize-none"
            />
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
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                Aadhaar Number
              </label>
              <input
                type="text"
                maxLength={14}
                value={formState.aadhaarNumber}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, aadhaarNumber: e.target.value }))
                }
                placeholder="Enter 12-digit Aadhaar number"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                Enrollment Number
              </label>
              <input
                type="text"
                value={formState.enrollmentNumber}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, enrollmentNumber: e.target.value }))
                }
                placeholder="Enter enrollment number"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                Name on Aadhaar
              </label>
              <input
                type="text"
                value={formState.nameOnAadhaar}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, nameOnAadhaar: e.target.value }))
                }
                placeholder="Enter name as per Aadhaar"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">Date of Birth</label>
              <input
                type="date"
                value={formState.aadhaarDob}
                onChange={(e) => setFormState((prev) => ({ ...prev, aadhaarDob: e.target.value }))}
                className={`w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 bg-white focus:outline-none focus:border-[#5B50EC] ${
                  formState.aadhaarDob ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                }`}
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0 sm:pt-2">
                Address
              </label>
              <textarea
                rows={2}
                value={formState.aadhaarAddress}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, aadhaarAddress: e.target.value }))
                }
                placeholder="Enter address as per Aadhaar"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC] resize-none"
              />
            </div>
          </div>
        </div>

        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <CreditCard className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">PAN Card</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-32 shrink-0">PAN Number</label>
              <input
                type="text"
                maxLength={10}
                value={formState.panNumber}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, panNumber: e.target.value.toUpperCase() }))
                }
                placeholder="Enter 10-character PAN number"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-32 shrink-0">Name on PAN</label>
              <input
                type="text"
                value={formState.nameOnPan}
                onChange={(e) => setFormState((prev) => ({ ...prev, nameOnPan: e.target.value }))}
                placeholder="Enter name as per PAN"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-32 shrink-0">Date of Birth</label>
              <input
                type="date"
                value={formState.panDob}
                onChange={(e) => setFormState((prev) => ({ ...prev, panDob: e.target.value }))}
                className={`w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 bg-white focus:outline-none focus:border-[#5B50EC] ${
                  formState.panDob ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                }`}
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-32 shrink-0">
                Father&apos;s Name
              </label>
              <input
                type="text"
                value={formState.fathersName}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, fathersName: e.target.value }))
                }
                placeholder="Enter father's name"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <Landmark className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">
              Payment / Bank Information
            </h3>
          </div>
          <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                Salary Payment Mode <span className="text-red-500">*</span>
              </label>
              <div className="relative flex-1">
                <select
                  required
                  value={formState.salaryPaymentMode}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, salaryPaymentMode: e.target.value }))
                  }
                  className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                    formState.salaryPaymentMode ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                  }`}
                >
                  <option value="">Select payment mode</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cheque">Cheque</option>
                  <option value="Cash">Cash</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <label className="font-semibold text-[#1A1625] sm:w-24 shrink-0">Bank Name</label>
              <input
                type="text"
                value={formState.bankName}
                onChange={(e) => setFormState((prev) => ({ ...prev, bankName: e.target.value }))}
                placeholder="Enter bank name"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                Account Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formState.accountNumber}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, accountNumber: e.target.value }))
                }
                placeholder="Enter account number"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <label className="font-semibold text-[#1A1625] sm:w-24 shrink-0">
                IFSC Code <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formState.ifscCode}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, ifscCode: e.target.value.toUpperCase() }))
                }
                placeholder="Enter IFSC code"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                Name on Account <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formState.nameOnAccount}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, nameOnAccount: e.target.value }))
                }
                placeholder="Enter name on account"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
              <label className="font-semibold text-[#1A1625] sm:w-24 shrink-0">Branch</label>
              <input
                type="text"
                value={formState.branch}
                onChange={(e) => setFormState((prev) => ({ ...prev, branch: e.target.value }))}
                placeholder="Enter branch name"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
          </div>
        </div>

        <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <ShieldCheck className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Statutory Information</h3>
          </div>
          <div className="p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-24 shrink-0">PF Number</label>
              <input
                type="text"
                value={formState.pfNumber}
                onChange={(e) => setFormState((prev) => ({ ...prev, pfNumber: e.target.value }))}
                placeholder="Enter PF number"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <label className="font-semibold text-[#1A1625] sm:w-24 shrink-0">ESI Number</label>
              <input
                type="text"
                value={formState.esiNumber}
                onChange={(e) => setFormState((prev) => ({ ...prev, esiNumber: e.target.value }))}
                placeholder="Enter ESI number"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <Languages className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Language</h3>
          </div>
          <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#1A1625] mb-1.5">
                Primary Language <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formState.primaryLanguage}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, primaryLanguage: e.target.value }))
                  }
                  className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                    formState.primaryLanguage ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                  }`}
                >
                  <option value="">Select primary language</option>
                  {LANGUAGE_OPTIONS.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#1A1625] mb-1.5">
                Additional Languages
              </label>
              <div className="relative">
                <select
                  value=""
                  onChange={(e) => handleAddLanguage(e.target.value)}
                  className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 text-[#9A95AD] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  <option value="">Select additional languages</option>
                  {LANGUAGE_OPTIONS.filter((l) => !additionalLanguages.includes(l)).map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              {additionalLanguages.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {additionalLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold"
                    >
                      <span>{lang}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveLanguage(lang)}
                        aria-label={`Remove ${lang}`}
                        className="hover:text-[#3D3850] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
          <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
            <MapPin className="w-4 h-4 text-[#5B50EC]" />
            <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Location</h3>
          </div>
          <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#1A1625] mb-1.5">
                Country <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formState.country}
                  onChange={(e) => setFormState((prev) => ({ ...prev, country: e.target.value }))}
                  className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  <option value="India">India</option>
                  <option value="United States">United States</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#1A1625] mb-1.5">
                State <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formState.state}
                  onChange={(e) => setFormState((prev) => ({ ...prev, state: e.target.value }))}
                  className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                    formState.state ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                  }`}
                >
                  <option value="">Select state</option>
                  {STATE_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#1A1625] mb-1.5">
                City <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  required
                  value={formState.city}
                  onChange={(e) => setFormState((prev) => ({ ...prev, city: e.target.value }))}
                  className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                    formState.city ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                  }`}
                >
                  <option value="">Select city</option>
                  {CITY_OPTIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#1A1625] mb-1.5">
                Full Address <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={2}
                required
                value={formState.locationAddress}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, locationAddress: e.target.value }))
                }
                placeholder="Enter full address"
                className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC] resize-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Employee Details</span>
        </button>
      </div>
    </form>
  )
}
