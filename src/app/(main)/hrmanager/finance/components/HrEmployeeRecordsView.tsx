'use client'

import React, { useMemo, useState } from 'react'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Search,
  SlidersHorizontal,
  UserCheck,
  Users,
} from 'lucide-react'

export interface EmployeeRecordItem {
  id: number
  name: string
  email: string
  employeeId: string
  department: string
  role: string
  designation: string
  joiningDate: string
  joiningInputDate: string
  status: 'Active' | 'Incomplete'
}

const INITIAL_RECORDS: EmployeeRecordItem[] = [
  {
    id: 1,
    name: 'Arjun Mehta',
    email: 'arjun.mehta@gkhrms.com',
    employeeId: 'EMP00123',
    department: 'Engineering',
    role: 'Full-time',
    designation: 'Senior Software Engineer',
    joiningDate: '15 Mar 2022',
    joiningInputDate: '2022-03-15',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@gkhrms.com',
    employeeId: 'EMP00124',
    department: 'Human Resources',
    role: 'Full-time',
    designation: 'HR Manager',
    joiningDate: '01 Jul 2021',
    joiningInputDate: '2021-07-01',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Rohan Desai',
    email: 'rohan.desai@gkhrms.com',
    employeeId: 'EMP00125',
    department: 'Finance',
    role: 'Full-time',
    designation: 'Finance Analyst',
    joiningDate: '10 Jan 2023',
    joiningInputDate: '2023-01-10',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Neha Kapoor',
    email: 'neha.kapoor@gkhrms.com',
    employeeId: 'EMP00126',
    department: 'Sales',
    role: 'Full-time',
    designation: 'Regional Sales Manager',
    joiningDate: '05 Sep 2022',
    joiningInputDate: '2022-09-05',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    email: 'vikram.singh@gkhrms.com',
    employeeId: 'EMP00127',
    department: 'Operations',
    role: 'Full-time',
    designation: 'Operations Lead',
    joiningDate: '20 Apr 2021',
    joiningInputDate: '2021-04-20',
    status: 'Incomplete',
  },
  {
    id: 6,
    name: 'Aditi Rao',
    email: 'aditi.rao@gkhrms.com',
    employeeId: 'EMP00128',
    department: 'Marketing',
    role: 'Full-time',
    designation: 'Marketing Specialist',
    joiningDate: '18 Aug 2023',
    joiningInputDate: '2023-08-18',
    status: 'Active',
  },
  {
    id: 7,
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gkhrms.com',
    employeeId: 'GK0123',
    department: 'Technology',
    role: 'Full-time',
    designation: 'Software Engineer',
    joiningDate: '12 Nov 2024',
    joiningInputDate: '2024-11-12',
    status: 'Active',
  },
  {
    id: 8,
    name: 'Sneha Nair',
    email: 'sneha.nair@gkhrms.com',
    employeeId: 'EMP00130',
    department: 'Design',
    role: 'Full-time',
    designation: 'UI/UX Designer',
    joiningDate: '04 Feb 2024',
    joiningInputDate: '2024-02-04',
    status: 'Incomplete',
  },
]

const RECORDS_PER_PAGE = 6

interface HrEmployeeRecordsViewProps {
  onViewEmployee: (record: EmployeeRecordItem) => void
}

export default function HrEmployeeRecordsView({ onViewEmployee }: HrEmployeeRecordsViewProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Incomplete'>('All')
  const [currentPage, setCurrentPage] = useState(1)

  const departments = useMemo(
    () => Array.from(new Set(INITIAL_RECORDS.map((r) => r.department))),
    []
  )
  const roles = useMemo(() => Array.from(new Set(INITIAL_RECORDS.map((r) => r.role))), [])

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return INITIAL_RECORDS.filter((rec) => {
      const matchesQuery =
        !q ||
        rec.name.toLowerCase().includes(q) ||
        rec.employeeId.toLowerCase().includes(q) ||
        rec.email.toLowerCase().includes(q)
      const matchesDept = departmentFilter === 'All' || rec.department === departmentFilter
      const matchesRole = roleFilter === 'All' || rec.role === roleFilter
      const matchesStatus = statusFilter === 'All' || rec.status === statusFilter
      return matchesQuery && matchesDept && matchesRole && matchesStatus
    })
  }, [searchQuery, departmentFilter, roleFilter, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredRecords.length / RECORDS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * RECORDS_PER_PAGE
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + RECORDS_PER_PAGE)

  const handleReset = () => {
    setSearchQuery('')
    setDepartmentFilter('All')
    setRoleFilter('All')
    setStatusFilter('All')
    setCurrentPage(1)
  }

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-2xs border border-[#EAE7F5] space-y-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-base sm:text-lg font-bold text-[#1A1625] leading-tight">
            Employee Records
          </h1>
          <p className="text-xs text-[#6B667D] mt-0.5">
            View and manage employee master records, salary, and leave details.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[#F3EEFF] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shadow-2xs shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#6B667D]">Total Employees</p>
            <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">256</p>
          </div>
        </div>

        <div className="bg-[#ECFBF3] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shadow-2xs shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#6B667D]">Active Employees</p>
            <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">238</p>
          </div>
        </div>

        <div className="bg-[#FFF4EB] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#D97706] flex items-center justify-center shadow-2xs shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-[#6B667D]">Incomplete Records</p>
            <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">12</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
        <div className="relative w-full lg:flex-1 lg:min-w-[220px]">
          <Search className="w-4 h-4 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            placeholder="Search employees by name or ID.."
            className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#8E89A0] focus:outline-none focus:border-[#5B50EC]"
          />
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto shrink-0">
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value)
                setCurrentPage(1)
              }}
              aria-label="Filter by department"
              className="w-full sm:w-[130px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => {
                setRoleFilter(e.target.value)
                setCurrentPage(1)
              }}
              aria-label="Filter by role"
              className="w-full sm:w-[100px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Role</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'All' | 'Active' | 'Incomplete')
                setCurrentPage(1)
              }}
              aria-label="Filter by status"
              className="w-full sm:w-[108px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Status</option>
              <option value="Active">Active</option>
              <option value="Incomplete">Incomplete</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex items-center justify-end sm:justify-start gap-2">
            <button
              type="button"
              onClick={handleReset}
              aria-label="Filter options"
              className="w-8 h-8 rounded-lg bg-[#F5F3FF] text-[#5B50EC] flex items-center justify-center hover:bg-[#EAE5FF] transition cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-semibold text-[#5B50EC] hover:underline cursor-pointer px-1"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
        <table className="w-full min-w-[860px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[10px] font-semibold uppercase tracking-wider text-[#6B667D]">
              <th className="py-3 px-4">Employee Name</th>
              <th className="py-3 px-4">Employee ID</th>
              <th className="py-3 px-4">Department</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Designation</th>
              <th className="py-3 px-4">Joining Date</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1EFF8] text-xs">
            {paginatedRecords.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-8 text-center text-[#6B667D]">
                  No employee records match your search or filters.
                </td>
              </tr>
            ) : (
              paginatedRecords.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#FAF9FE] transition">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-semibold text-[#1A1625] whitespace-nowrap">{rec.name}</p>
                      <p className="text-[11px] text-[#6B667D] whitespace-nowrap">{rec.email}</p>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-bold text-[#1A1625] whitespace-nowrap">
                    {rec.employeeId}
                  </td>
                  <td className="py-3 px-4 text-[#5C5870] whitespace-nowrap">{rec.department}</td>
                  <td className="py-3 px-4 text-[#5C5870] whitespace-nowrap">{rec.role}</td>
                  <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">{rec.designation}</td>
                  <td className="py-3 px-4 text-[#5C5870] whitespace-nowrap">{rec.joiningDate}</td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${
                        rec.status === 'Active'
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#FFF4EB] text-[#D97706]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          rec.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#D97706]'
                        }`}
                      />
                      {rec.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => onViewEmployee(rec)}
                      className="px-3.5 py-1 rounded-lg bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white text-[11px] font-semibold transition cursor-pointer"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#6B667D]">
          Showing {filteredRecords.length === 0 ? 0 : startIndex + 1} –{' '}
          {Math.min(startIndex + RECORDS_PER_PAGE, filteredRecords.length)} of{' '}
          {filteredRecords.length} employees
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            aria-label="Previous employees page"
            className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-lg text-xs font-semibold transition cursor-pointer ${
                page === safePage
                  ? 'bg-[#5B50EC] text-white shadow-2xs'
                  : 'border border-[#E2DFF0] text-[#3D3850] hover:bg-[#F5F3FF]'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next employees page"
            className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
