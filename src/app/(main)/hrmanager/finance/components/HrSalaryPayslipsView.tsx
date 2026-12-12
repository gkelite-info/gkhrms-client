'use client'

import React, { useMemo, useState } from 'react'
import {
  Calendar,
  ChevronDown,
  Coins,
  Download,
  FileText,
  Gift,
  Layers,
  MinusCircle,
  Pencil,
  Wallet,
} from 'lucide-react'
import HrAddSalaryDetailsForm, { type SalaryFormPayload } from './HrAddSalaryDetailsForm'

interface PayslipHistoryItem {
  month: string
  year: string
  grossSalary: number
  deductions: number
  netSalary: number
  status: 'Paid' | 'Pending'
}

interface HrSalaryPayslipsViewProps {
  onViewPayslip: () => void
  isReadOnly?: boolean
}

function formatINR(amount: number): string {
  return `₹ ${amount.toLocaleString('en-IN')}`
}

export default function HrSalaryPayslipsView({
  onViewPayslip,
  isReadOnly = false,
}: HrSalaryPayslipsViewProps) {
  const [selectedYear, setSelectedYear] = useState('2026')
  const [isEditOpen, setIsEditOpen] = useState(false)

  const [salaryData, setSalaryData] = useState<SalaryFormPayload>({
    fixedAnnual: 1000000,
    variableAnnual: 200000,
    basicSalary: 60000,
    allowances: 45000,
    addOns: 5000,
    pf: 7200,
    tds: 5000,
    paycycle: 'Monthly',
  })

  const computed = useMemo(() => {
    const annualTotal = salaryData.fixedAnnual + salaryData.variableAnnual
    const allowancesAndAddOns = salaryData.allowances + salaryData.addOns
    const grossMonthly = salaryData.basicSalary + allowancesAndAddOns
    const totalDeductions = salaryData.pf + salaryData.tds
    const takeHome = Math.max(0, grossMonthly - totalDeductions)
    return {
      annualTotal,
      allowancesAndAddOns,
      grossMonthly,
      totalDeductions,
      takeHome,
    }
  }, [salaryData])

  const historyRows: PayslipHistoryItem[] = useMemo(() => {
    const monthsByYear: Record<string, string[]> = {
      '2026': ['Mar 2026', 'Feb 2026', 'Jan 2026'],
      '2025': ['Dec 2025', 'Nov 2025', 'Oct 2025'],
    }
    return (monthsByYear[selectedYear] || []).map((month) => ({
      month,
      year: selectedYear,
      grossSalary: computed.grossMonthly,
      deductions: computed.totalDeductions,
      netSalary: computed.takeHome,
      status: 'Paid',
    }))
  }, [selectedYear, computed])

  const openEditView = () => {
    setIsEditOpen(true)
  }

  const handleSaveSalary = (updated: SalaryFormPayload) => {
    setSalaryData(updated)
    setIsEditOpen(false)
  }

  if (isEditOpen && !isReadOnly) {
    return (
      <HrAddSalaryDetailsForm
        initialData={salaryData}
        onSave={handleSaveSalary}
        onCancel={() => setIsEditOpen(false)}
      />
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-[#1A1625]">My Salary</h2>
        {!isReadOnly && (
          <button
            type="button"
            onClick={openEditView}
            className="px-3.5 py-1.5 rounded-lg border border-[#D8D0FA] bg-white hover:bg-[#F5F3FF] text-[#5B50EC] text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Salary</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4 space-y-4">
          <div className="border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <Wallet className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold text-[#5C5870]">
                  Current Compensation
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#ECFBF3] text-[#16A34A] text-[10px] font-bold tracking-wide">
                CURRENT
              </span>
            </div>

            <p className="text-xl font-bold text-[#1A1625] leading-tight">
              {formatINR(computed.annualTotal)} <span className="text-base font-semibold">/ Annual</span>
            </p>

            <div className="space-y-1.5 text-xs pt-1">
              <div className="flex items-center gap-4">
                <span className="text-[#6B667D] w-16 shrink-0">Fixed</span>
                <span className="text-[#6B667D]" aria-hidden="true">
                  :
                </span>
                <span className="font-semibold text-[#16A34A]">
                  {formatINR(salaryData.fixedAnnual)}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[#6B667D] w-16 shrink-0">Variable</span>
                <span className="text-[#6B667D]" aria-hidden="true">
                  :
                </span>
                <span className="font-semibold text-[#16A34A]">
                  {formatINR(salaryData.variableAnnual)}
                </span>
              </div>
            </div>
          </div>

          <div className="border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold text-[#1A1625]">Payroll</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-4">
                <span className="text-[#6B667D] w-20 shrink-0">Paycycle</span>
                <span className="text-[#6B667D]" aria-hidden="true">
                  :
                </span>
                <span className="font-semibold text-[#16A34A]">{salaryData.paycycle}</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[#6B667D] w-20 shrink-0">Till Date Pay</span>
                <span className="text-[#6B667D]" aria-hidden="true">
                  :
                </span>
                <span className="font-bold text-[#1A1625]">{formatINR(computed.takeHome)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#1A1625]">
              Basic Salary : {formatINR(salaryData.basicSalary)}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="bg-[#ECFBF3] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#1A1625]">
                    <Coins className="w-4 h-4 text-[#16A34A]" />
                    <span>Earnings</span>
                  </span>
                  <span className="text-xs font-bold text-[#16A34A]">
                    {formatINR(computed.grossMonthly)}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5568]">Basic Salary</span>
                    <span className="font-semibold text-[#1A1625]">
                      {formatINR(salaryData.basicSalary)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5568]">Allowances &amp; Add-ons</span>
                    <span className="font-semibold text-[#1A1625]">
                      {formatINR(computed.allowancesAndAddOns)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#FEF2F2] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-bold text-[#1A1625]">
                    <MinusCircle className="w-4 h-4 text-[#EF4444]" />
                    <span>Deductions</span>
                  </span>
                  <span className="text-xs font-bold text-[#EF4444]">
                    {formatINR(computed.totalDeductions)}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5568]">PF</span>
                    <span className="font-semibold text-[#1A1625]">
                      {formatINR(salaryData.pf)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#4A5568]">TDS</span>
                    <span className="font-semibold text-[#1A1625]">
                      {formatINR(salaryData.tds)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-[#F1EFF8] items-center">
            <div className="text-center space-y-1 py-1">
              <div className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#5C5870]">
                <Layers className="w-3.5 h-3.5 text-[#5B50EC]" />
                <span>Allowances</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#16A34A]">
                {formatINR(salaryData.allowances)}
              </p>
            </div>

            <div className="text-center space-y-1 py-1 sm:border-l sm:border-[#F1EFF8]">
              <div className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#5C5870]">
                <Gift className="w-3.5 h-3.5 text-[#5B50EC]" />
                <span>Add-ons</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#16A34A]">
                {formatINR(salaryData.addOns)}
              </p>
            </div>

            <div className="text-center space-y-1 py-1 sm:border-l sm:border-[#F1EFF8]">
              <div className="inline-flex items-center justify-center gap-1.5 text-[11px] text-[#5C5870]">
                <MinusCircle className="w-3.5 h-3.5 text-[#EF4444]" />
                <span>Deductions</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#EF4444]">
                {formatINR(computed.totalDeductions)}
              </p>
            </div>

            <div className="bg-[#ECFBF3] rounded-xl p-3 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shrink-0 shadow-2xs">
                <Wallet className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-[#4A5568] leading-tight">Take Home</p>
                <p className="text-xs sm:text-sm font-bold text-[#16A34A] truncate">
                  {formatINR(computed.takeHome)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 bg-white space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-[#1A1625]">Salary / Payslip History</h3>
          </div>

          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              aria-label="Select payslip year"
              className="appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-8 py-1.5 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
          <table className="w-full min-w-[680px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#6B667D]">
                <th className="py-3 px-4">Month</th>
                <th className="py-3 px-4">Gross Salary</th>
                <th className="py-3 px-4">Deductions</th>
                <th className="py-3 px-4">Net Salary</th>
                <th className="py-3 px-4 text-center">Payment Status</th>
                <th className="py-3 px-4 text-center">Payslip</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFF8] text-xs">
              {historyRows.map((row) => (
                <tr key={row.month} className="hover:bg-[#FAF9FE] transition">
                  <td className="py-3 px-4 font-medium text-[#1A1625] whitespace-nowrap">
                    {row.month}
                  </td>
                  <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">
                    {formatINR(row.grossSalary)}
                  </td>
                  <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">
                    {formatINR(row.deductions)}
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#1A1625] whitespace-nowrap">
                    {formatINR(row.netSalary)}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-medium whitespace-nowrap">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={onViewPayslip}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white text-[11px] font-semibold transition cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3 h-3" />
                      <span>View Payslip</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
