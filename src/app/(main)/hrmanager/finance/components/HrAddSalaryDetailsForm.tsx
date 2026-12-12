'use client'

import React, { useState } from 'react'
import {
  Briefcase,
  Calendar,
  ChevronDown,
  FileText,
  Landmark,
  MinusCircle,
  Plus,
  PlusCircle,
  Save,
  ShieldCheck,
  Trash2,
} from 'lucide-react'

export interface SalaryFormPayload {
  fixedAnnual: number
  variableAnnual: number
  basicSalary: number
  allowances: number
  addOns: number
  pf: number
  tds: number
  paycycle: string
}

interface AddOnRow {
  id: number
  typeName: string
  amount: number
  payoutType: 'Fixed' | 'Variable'
}

interface CustomComplianceRow {
  id: number
  label: string
  amount: number
  enabled: boolean
}

interface HrAddSalaryDetailsFormProps {
  initialData: SalaryFormPayload
  onSave: (payload: SalaryFormPayload) => void
  onCancel: () => void
}

export default function HrAddSalaryDetailsForm({
  initialData,
  onSave,
  onCancel,
}: HrAddSalaryDetailsFormProps) {
  const [fixedPay, setFixedPay] = useState(600000)
  const [variablePay, setVariablePay] = useState(400000)
  const [structureBasic, setStructureBasic] = useState(50000)

  const [basicSalary, setBasicSalary] = useState(initialData.basicSalary)
  const [hra, setHra] = useState(0)
  const [telephoneAllowance, setTelephoneAllowance] = useState(0)
  const [specialAllowance, setSpecialAllowance] = useState(0)

  const [extraAllowances, setExtraAllowances] = useState<{
    transportation: { open: boolean; amount: number }
    statutoryBonus: { open: boolean; amount: number }
    companyDeduction: { open: boolean; amount: number }
    others: { open: boolean; amount: number }
  }>({
    transportation: { open: false, amount: 0 },
    statutoryBonus: { open: false, amount: 0 },
    companyDeduction: { open: false, amount: 0 },
    others: { open: false, amount: 0 },
  })

  const [leftCompliance, setLeftCompliance] = useState({
    pf: { enabled: false, amount: 0 },
    ef: { enabled: false, amount: 0 },
    tds: { enabled: false, amount: 800 },
    directPay: { enabled: false, amount: 0 },
  })
  const [customCompliances, setCustomCompliances] = useState<CustomComplianceRow[]>([])

  const [paymentDetails, setPaymentDetails] = useState({
    mode: 'Bank Transfer',
    bankName: 'HDFC Bank',
    accountNumber: '5010 0245 6789',
    ifscCode: 'HDFC0004567',
    nameOnAccount: 'Rahul Sharma',
    branch: 'MG Road, Bengaluru',
  })

  const [addOns, setAddOns] = useState<AddOnRow[]>([
    { id: 1, typeName: 'Performance Bonus', amount: 50000, payoutType: 'Fixed' },
    { id: 2, typeName: 'Joining Compensation', amount: 100000, payoutType: 'Fixed' },
  ])

  const [rightCompliance, setRightCompliance] = useState({
    pf: { enabled: true, amount: initialData.pf },
    esi: { enabled: true, amount: 0 },
    tds: { enabled: true, amount: initialData.tds },
  })

  const [jobType, setJobType] = useState<'Permanent' | 'Contract' | 'Intern'>('Permanent')

  const totalCtc = fixedPay + variablePay
  const fixedPercent = totalCtc > 0 ? Math.round((fixedPay / totalCtc) * 100) : 0
  const variablePercent = totalCtc > 0 ? 100 - fixedPercent : 0

  const handleAddAddonRow = () => {
    setAddOns((prev) => [
      ...prev,
      { id: Date.now(), typeName: '', amount: 0, payoutType: 'Fixed' },
    ])
  }

  const handleRemoveAddonRow = (id: number) => {
    setAddOns((prev) => prev.filter((row) => row.id !== id))
  }

  const handleAddOtherCompliance = () => {
    setCustomCompliances((prev) => [
      ...prev,
      { id: Date.now(), label: 'Other', amount: 0, enabled: true },
    ])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const totalMonthlyAllowances =
      hra +
      telephoneAllowance +
      specialAllowance +
      extraAllowances.transportation.amount +
      extraAllowances.statutoryBonus.amount +
      extraAllowances.others.amount
    const effectiveAllowances =
      totalMonthlyAllowances > 0 ? totalMonthlyAllowances : initialData.allowances
    const pfAmount = rightCompliance.pf.enabled ? rightCompliance.pf.amount : 0
    const tdsAmount = rightCompliance.tds.enabled ? rightCompliance.tds.amount : 0

    onSave({
      fixedAnnual: fixedPay,
      variableAnnual: variablePay,
      basicSalary,
      allowances: effectiveAllowances,
      addOns: initialData.addOns,
      pf: pfAmount,
      tds: tdsAmount,
      paycycle: initialData.paycycle,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs">
      <div>
        <h2 className="text-base font-bold text-[#1A1625] leading-tight">Add Salary Details</h2>
        <p className="text-xs text-[#6B667D] mt-0.5">
          Configure salary structure, earnings, deductions, payment and leave allocation for the
          employee.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        <div className="space-y-4">
          <div className="border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4" />
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Salary Structure</h3>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[10px] font-bold tracking-wide">
                CTC BREAKDOWN
              </span>
            </div>

            <div className="bg-[#F5F3FF] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-[#1A1625]">
                  Total CTC <span className="text-red-500">*</span>
                </p>
                <p className="text-[11px] text-[#6B667D]">Annual cost to company</p>
              </div>
              <div className="flex items-center bg-white border border-[#E2DFF0] rounded-lg px-3 py-2 gap-1.5 sm:w-44">
                <span className="text-[#5B50EC] font-bold">₹</span>
                <span className="font-bold text-[#1A1625] flex-1">
                  {totalCtc.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-[#8E89A0]">/ yr</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="border border-[#EAE7F5] rounded-xl p-3 space-y-2 bg-[#FAF9FD]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#1A1625]">
                    Fixed Pay <span className="text-red-500">*</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[10px] font-bold">
                    {fixedPercent}%
                  </span>
                </div>
                <div className="flex items-center bg-white border border-[#E2DFF0] rounded-lg px-2.5 py-1.5 gap-1.5">
                  <span className="text-[#5B50EC] font-semibold">₹</span>
                  <input
                    type="number"
                    min="0"
                    value={fixedPay}
                    onChange={(e) => setFixedPay(Number(e.target.value) || 0)}
                    className="w-full font-semibold text-[#1A1625] focus:outline-none"
                  />
                </div>
              </div>

              <div className="border border-[#DCFCE7] rounded-xl p-3 space-y-2 bg-[#F4FBF7]">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#1A1625]">
                    Variable Pay <span className="text-red-500">*</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10px] font-bold">
                    {variablePercent}%
                  </span>
                </div>
                <div className="flex items-center bg-white border border-[#E2DFF0] rounded-lg px-2.5 py-1.5 gap-1.5">
                  <span className="text-[#16A34A] font-semibold">₹</span>
                  <input
                    type="number"
                    min="0"
                    value={variablePay}
                    onChange={(e) => setVariablePay(Number(e.target.value) || 0)}
                    className="w-full font-semibold text-[#1A1625] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="border border-[#EAE7F5] rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <FileText className="w-3.5 h-3.5" />
                </span>
                <div>
                  <p className="font-semibold text-[#1A1625]">
                    Basic Salary <span className="text-red-500">*</span>
                  </p>
                  <p className="text-[11px] text-[#6B667D]">Monthly base component</p>
                </div>
              </div>
              <div className="flex items-center bg-[#FAF9FD] border border-[#E2DFF0] rounded-lg px-3 py-2 gap-1.5 sm:w-44">
                <span className="text-[#5B50EC] font-bold">₹</span>
                <input
                  type="number"
                  min="0"
                  value={structureBasic}
                  onChange={(e) => setStructureBasic(Number(e.target.value) || 0)}
                  className="w-full bg-transparent font-bold text-[#1A1625] focus:outline-none"
                />
                <span className="text-[11px] text-[#8E89A0] shrink-0">/ mo</span>
              </div>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-4">
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#F1EFF8]">
              <label className="text-sm font-bold text-[#1A1625]">
                Basic Salary <span className="text-red-500">*</span> :
              </label>
              <input
                type="number"
                min="0"
                value={basicSalary}
                onChange={(e) => setBasicSalary(Number(e.target.value) || 0)}
                className="w-32 sm:w-36 text-center border border-[#E2DFF0] rounded-full px-3 py-1.5 font-bold text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <label className="font-semibold text-[#1A1625]">
                  House Rent Allowance (HRA) <span className="text-red-500">*</span> :
                </label>
                <input
                  type="number"
                  min="0"
                  value={hra}
                  onChange={(e) => setHra(Number(e.target.value) || 0)}
                  className="w-28 text-center border border-[#E2DFF0] rounded-full px-3 py-1.5 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="font-semibold text-[#1A1625]">
                  Telephone Allowance <span className="text-red-500">*</span> :
                </label>
                <input
                  type="number"
                  min="0"
                  value={telephoneAllowance}
                  onChange={(e) => setTelephoneAllowance(Number(e.target.value) || 0)}
                  className="w-28 text-center border border-[#E2DFF0] rounded-full px-3 py-1.5 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <label className="font-semibold text-[#1A1625]">
                  Special Allowance <span className="text-red-500">*</span> :
                </label>
                <input
                  type="number"
                  min="0"
                  value={specialAllowance}
                  onChange={(e) => setSpecialAllowance(Number(e.target.value) || 0)}
                  className="w-28 text-center border border-[#E2DFF0] rounded-full px-3 py-1.5 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#F1EFF8]">
              {(
                [
                  {
                    key: 'transportation',
                    label: 'Transportation Allowance',
                    isDeduction: false,
                  },
                  {
                    key: 'statutoryBonus',
                    label: 'Statutory Bonus (Paid Monthly)',
                    isDeduction: false,
                  },
                  {
                    key: 'companyDeduction',
                    label: "Company's Deduction (Tax/Allowances)",
                    isDeduction: true,
                  },
                  {
                    key: 'others',
                    label: 'Others',
                    isDeduction: false,
                  },
                ] as const
              ).map((item) => {
                const state = extraAllowances[item.key]
                return (
                  <div key={item.key} className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExtraAllowances((prev) => ({
                          ...prev,
                          [item.key]: { ...prev[item.key], open: !prev[item.key].open },
                        }))
                      }
                      className="inline-flex items-center gap-2 font-semibold text-[#1A1625] hover:text-[#5B50EC] transition cursor-pointer text-left"
                    >
                      {item.isDeduction ? (
                        <MinusCircle className="w-4 h-4 text-[#EF4444] shrink-0" />
                      ) : (
                        <PlusCircle className="w-4 h-4 text-[#16A34A] shrink-0" />
                      )}
                      <span>{item.label}</span>
                    </button>
                    {state.open && (
                      <input
                        type="number"
                        min="0"
                        value={state.amount}
                        onChange={(e) =>
                          setExtraAllowances((prev) => ({
                            ...prev,
                            [item.key]: {
                              ...prev[item.key],
                              amount: Number(e.target.value) || 0,
                            },
                          }))
                        }
                        className="w-28 text-center border border-[#E2DFF0] rounded-full px-3 py-1 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                      />
                    )}
                  </div>
                )
              })}
            </div>

            <div className="pt-3 border-t border-[#F1EFF8] space-y-3">
              <h4 className="font-bold text-[#1A1625]">Payroll Compliance</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    { key: 'pf', label: 'PF' },
                    { key: 'ef', label: 'EF' },
                    { key: 'tds', label: 'TDS' },
                    { key: 'directPay', label: 'Direct Pay' },
                  ] as const
                ).map((field) => {
                  const val = leftCompliance[field.key]
                  return (
                    <div key={field.key} className="flex items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-2 font-medium text-[#1A1625] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={val.enabled}
                          onChange={(e) =>
                            setLeftCompliance((prev) => ({
                              ...prev,
                              [field.key]: { ...prev[field.key], enabled: e.target.checked },
                            }))
                          }
                          className="accent-[#5B50EC] w-3.5 h-3.5 rounded cursor-pointer"
                        />
                        <span>{field.label}</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={val.amount}
                        onChange={(e) =>
                          setLeftCompliance((prev) => ({
                            ...prev,
                            [field.key]: {
                              ...prev[field.key],
                              amount: Number(e.target.value) || 0,
                            },
                          }))
                        }
                        className="w-24 text-center border border-[#E2DFF0] rounded-full px-2.5 py-1 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                      />
                    </div>
                  )
                })}

                {customCompliances.map((row) => (
                  <div key={row.id} className="flex items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-2 font-medium text-[#1A1625] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={row.enabled}
                        onChange={(e) =>
                          setCustomCompliances((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, enabled: e.target.checked } : r
                            )
                          )
                        }
                        className="accent-[#5B50EC] w-3.5 h-3.5 rounded cursor-pointer"
                      />
                      <input
                        type="text"
                        value={row.label}
                        onChange={(e) =>
                          setCustomCompliances((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, label: e.target.value } : r
                            )
                          )
                        }
                        className="w-16 border-b border-[#E2DFF0] text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                      />
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={row.amount}
                      onChange={(e) =>
                        setCustomCompliances((prev) =>
                          prev.map((r) =>
                            r.id === row.id ? { ...r, amount: Number(e.target.value) || 0 } : r
                          )
                        )
                      }
                      className="w-24 text-center border border-[#E2DFF0] rounded-full px-2.5 py-1 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddOtherCompliance}
                className="w-full sm:w-64 py-2 rounded-lg border border-dashed border-[#86EFAC] bg-[#F4FBF7] hover:bg-[#ECFBF3] text-[#15803D] font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Other</span>
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
            <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
              <Landmark className="w-4 h-4 text-[#5B50EC]" />
              <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Payment Details</h3>
            </div>
            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                  Salary Payment Mode <span className="text-red-500">*</span>
                </label>
                <div className="relative flex-1">
                  <select
                    value={paymentDetails.mode}
                    onChange={(e) =>
                      setPaymentDetails((p) => ({ ...p, mode: e.target.value }))
                    }
                    className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cheque">Cheque</option>
                    <option value="Cash">Cash</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                  Bank Name <span className="text-red-500">*</span>
                </label>
                <div className="relative flex-1">
                  <select
                    value={paymentDetails.bankName}
                    onChange={(e) =>
                      setPaymentDetails((p) => ({ ...p, bankName: e.target.value }))
                    }
                    className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-2 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="HDFC Bank">HDFC Bank</option>
                    <option value="ICICI Bank">ICICI Bank</option>
                    <option value="State Bank of India">State Bank of India</option>
                    <option value="Axis Bank">Axis Bank</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                  Account Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={paymentDetails.accountNumber}
                  onChange={(e) =>
                    setPaymentDetails((p) => ({ ...p, accountNumber: e.target.value }))
                  }
                  className="w-full border border-[#E2DFF0] rounded-lg px-3 py-2 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                  IFSC Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={paymentDetails.ifscCode}
                  onChange={(e) =>
                    setPaymentDetails((p) => ({ ...p, ifscCode: e.target.value.toUpperCase() }))
                  }
                  className="w-full border border-[#E2DFF0] rounded-lg px-3 py-2 font-bold text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                  Name on Account <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={paymentDetails.nameOnAccount}
                  onChange={(e) =>
                    setPaymentDetails((p) => ({ ...p, nameOnAccount: e.target.value }))
                  }
                  className="w-full border border-[#E2DFF0] rounded-lg px-3 py-2 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
                <label className="font-semibold text-[#1A1625] sm:w-36 shrink-0">
                  Branch <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={paymentDetails.branch}
                  onChange={(e) =>
                    setPaymentDetails((p) => ({ ...p, branch: e.target.value }))
                  }
                  className="w-full border border-[#E2DFF0] rounded-lg px-3 py-2 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
            <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
              <Calendar className="w-4 h-4 text-[#5B50EC]" />
              <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Additional Add-ons</h3>
            </div>
            <div className="p-4 sm:p-5 space-y-3">
              <div className="overflow-x-auto custom-scrollbar">
                <div className="min-w-[420px] space-y-2.5">
                  <div className="grid grid-cols-12 gap-2 text-[11px] font-semibold text-[#1A1625]">
                    <span className="col-span-5">Type Name</span>
                    <span className="col-span-3">Amount</span>
                    <span className="col-span-4">
                      Payout Type <span className="text-red-500">*</span>
                    </span>
                  </div>

                  {addOns.map((row) => (
                    <div key={row.id} className="grid grid-cols-12 gap-2 items-center">
                      <input
                        type="text"
                        value={row.typeName}
                        placeholder="Add-on name"
                        onChange={(e) =>
                          setAddOns((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, typeName: e.target.value } : r
                            )
                          )
                        }
                        className="col-span-5 border border-[#E2DFF0] rounded-lg px-2.5 py-1.5 text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                      />
                      <input
                        type="number"
                        min="0"
                        value={row.amount}
                        onChange={(e) =>
                          setAddOns((prev) =>
                            prev.map((r) =>
                              r.id === row.id ? { ...r, amount: Number(e.target.value) || 0 } : r
                            )
                          )
                        }
                        className="col-span-3 border border-[#E2DFF0] rounded-lg px-2.5 py-1.5 text-right text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                      />
                      <div className="col-span-4 flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-2">
                          {(['Fixed', 'Variable'] as const).map((type) => (
                            <label
                              key={type}
                              className="inline-flex items-center gap-1 text-[11px] text-[#1A1625] cursor-pointer"
                            >
                              <input
                                type="radio"
                                name={`payout-${row.id}`}
                                checked={row.payoutType === type}
                                onChange={() =>
                                  setAddOns((prev) =>
                                    prev.map((r) =>
                                      r.id === row.id ? { ...r, payoutType: type } : r
                                    )
                                  )
                                }
                                className="accent-[#5B50EC] cursor-pointer"
                              />
                              <span>{type}</span>
                            </label>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveAddonRow(row.id)}
                          aria-label="Remove add-on"
                          className="p-1 text-[#8E89A0] hover:text-[#EF4444] cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddAddonRow}
                className="w-full py-2 rounded-lg border border-dashed border-[#86EFAC] bg-[#F4FBF7] hover:bg-[#ECFBF3] text-[#15803D] font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Other Add-on</span>
              </button>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
            <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
              <ShieldCheck className="w-4 h-4 text-[#5B50EC]" />
              <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Payroll / Compliance</h3>
            </div>
            <div className="p-4 sm:p-5 space-y-3">
              {(
                [
                  { key: 'pf', label: 'PF' },
                  { key: 'esi', label: 'ESI / ESIC' },
                  { key: 'tds', label: 'TDS' },
                ] as const
              ).map((item) => {
                const state = rightCompliance[item.key]
                return (
                  <div key={item.key} className="flex items-center justify-between gap-4">
                    <label className="inline-flex items-center gap-2 font-semibold text-[#1A1625] w-28 shrink-0 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={state.enabled}
                        onChange={(e) =>
                          setRightCompliance((prev) => ({
                            ...prev,
                            [item.key]: { ...prev[item.key], enabled: e.target.checked },
                          }))
                        }
                        className="accent-[#1A1625] w-3.5 h-3.5 rounded cursor-pointer"
                      />
                      <span>{item.label}</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={state.amount}
                      onChange={(e) =>
                        setRightCompliance((prev) => ({
                          ...prev,
                          [item.key]: {
                            ...prev[item.key],
                            amount: Number(e.target.value) || 0,
                          },
                        }))
                      }
                      className="w-full border border-[#E2DFF0] rounded-lg px-3 py-1.5 text-right text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                )
              })}
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl overflow-hidden bg-white">
            <div className="bg-[#F5F3FF] px-4 sm:px-5 py-3 flex items-center gap-2 border-b border-[#EAE7F5]">
              <Briefcase className="w-4 h-4 text-[#5B50EC]" />
              <h3 className="text-xs sm:text-sm font-bold text-[#1A1625]">Job Type</h3>
            </div>
            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
              {(['Permanent', 'Contract', 'Intern'] as const).map((type) => (
                <label
                  key={type}
                  className="inline-flex items-center gap-2 font-semibold text-[#1A1625] cursor-pointer"
                >
                  <input
                    type="radio"
                    name="jobType"
                    value={type}
                    checked={jobType === type}
                    onChange={() => setJobType(type)}
                    className="accent-[#5B50EC] w-4 h-4 cursor-pointer"
                  />
                  <span>{type}</span>
                </label>
              ))}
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
          <span>Save Salary</span>
        </button>
      </div>
    </form>
  )
}
