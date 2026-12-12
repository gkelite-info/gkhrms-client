'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { UsersThree } from 'phosphor-react'
import {
  User,
  Calendar,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react'
import { ReusableAvatar } from '@/components/reusableComponents'
import UserModals, { type UserFormState } from './UserModals'

export interface OrgUserItem {
  id: number
  name: string
  avatar?: string
  employeeId: string
  email: string
  phoneCode: string
  phone: string
  department: string
  role: string
  designation: string
  reportsTo: string
  reportsToId?: string
  status: 'Active' | 'Inactive'
  joinDate: string
  createdAt: string
  lastUpdated: string
  isNewJoin?: boolean
}

const INITIAL_USERS: OrgUserItem[] = [
  {
    id: 1,
    name: 'Rahul Sharma',
    employeeId: 'GK0123',
    email: 'rahul.sharma@gk.com',
    phoneCode: '+91',
    phone: '98765 43210',
    department: 'Design',
    role: 'Team Lead',
    designation: 'UI/UX Designer',
    reportsTo: 'Amit Verma',
    reportsToId: 'GK0102',
    status: 'Active',
    joinDate: '12 Nov 2024',
    createdAt: '12 Nov 2024, 10:24 AM',
    lastUpdated: '08 Dec 2026, 03:18 PM',
  },
  {
    id: 2,
    name: 'Priya Desai',
    employeeId: 'GK0124',
    email: 'priya.desai@gk.com',
    phoneCode: '+91',
    phone: '98234 56789',
    department: 'Design',
    role: 'Employee',
    designation: 'Graphic Designer',
    reportsTo: 'Rahul Sharma',
    reportsToId: 'GK0123',
    status: 'Active',
    joinDate: '22 Jun 2024',
    createdAt: '22 Jun 2024, 09:45 AM',
    lastUpdated: '07 Dec 2026, 02:10 PM',
  },
  {
    id: 3,
    name: 'Karan Mehta',
    employeeId: 'GK0125',
    email: 'karan.mehta@gk.com',
    phoneCode: '+91',
    phone: '97654 32109',
    department: 'Design',
    role: 'Employee',
    designation: 'VFX Designer',
    reportsTo: 'Rahul Sharma',
    reportsToId: 'GK0123',
    status: 'Active',
    joinDate: '09 Aug 2024',
    createdAt: '09 Aug 2024, 11:15 AM',
    lastUpdated: '06 Dec 2026, 04:40 PM',
  },
  {
    id: 4,
    name: 'Neha Kulkarni',
    employeeId: 'GK0126',
    email: 'neha.kulkarni@gk.com',
    phoneCode: '+91',
    phone: '98111 22334',
    department: 'Product',
    role: 'Manager',
    designation: 'Product Designer',
    reportsTo: 'Amit Verma',
    reportsToId: 'GK0102',
    status: 'Active',
    joinDate: '11 Jan 2024',
    createdAt: '11 Jan 2024, 10:00 AM',
    lastUpdated: '05 Dec 2026, 01:25 PM',
  },
  {
    id: 5,
    name: 'Arjun Reddy',
    employeeId: 'GK0127',
    email: 'arjun.reddy@gk.com',
    phoneCode: '+91',
    phone: '99456 78123',
    department: 'Engineering',
    role: 'Team Lead',
    designation: 'Software Engineer',
    reportsTo: 'Sandeep Rao',
    reportsToId: 'GK0098',
    status: 'Active',
    joinDate: '03 Dec 2026',
    createdAt: '03 Dec 2026, 09:30 AM',
    lastUpdated: '08 Dec 2026, 11:50 AM',
    isNewJoin: true,
  },
  {
    id: 6,
    name: 'Sneha Nair',
    employeeId: 'GK0128',
    email: 'sneha.nair@gk.com',
    phoneCode: '+91',
    phone: '98450 11223',
    department: 'Human Resources',
    role: 'Manager',
    designation: 'HR Business Partner',
    reportsTo: 'Eleanor Vance',
    reportsToId: 'GK0001',
    status: 'Active',
    joinDate: '18 Feb 2024',
    createdAt: '18 Feb 2024, 10:10 AM',
    lastUpdated: '04 Dec 2026, 05:05 PM',
  },
  {
    id: 7,
    name: 'Vikram Joshi',
    employeeId: 'GK0129',
    email: 'vikram.joshi@gk.com',
    phoneCode: '+91',
    phone: '97321 44556',
    department: 'Finance',
    role: 'Employee',
    designation: 'Financial Analyst',
    reportsTo: 'Jane Smith',
    reportsToId: 'GK0045',
    status: 'Inactive',
    joinDate: '27 Sep 2023',
    createdAt: '27 Sep 2023, 09:20 AM',
    lastUpdated: '02 Dec 2026, 12:30 PM',
  },
  {
    id: 8,
    name: 'Ananya Iyer',
    employeeId: 'GK0130',
    email: 'ananya.iyer@gk.com',
    phoneCode: '+91',
    phone: '99001 33445',
    department: 'Engineering',
    role: 'Employee',
    designation: 'Senior Software Engineer',
    reportsTo: 'Arjun Reddy',
    reportsToId: 'GK0127',
    status: 'Active',
    joinDate: '05 Dec 2026',
    createdAt: '05 Dec 2026, 10:05 AM',
    lastUpdated: '08 Dec 2026, 04:15 PM',
    isNewJoin: true,
  },
]

const BASE_TOTAL_EMPLOYEES = 428
const BASE_ACTIVE_EMPLOYEES = 402
const BASE_INACTIVE_EMPLOYEES = 18
const BASE_NEW_JOINS = 12
const USERS_PER_PAGE = 5

interface UsersTabSectionProps {
  departmentNames: string[]
}

function getRoleBadgeClass(role: string): string {
  const normalized = role.toLowerCase()
  if (normalized === 'team lead' || normalized === 'manager') {
    return 'bg-[#F3EEFF] text-[#5B50EC] font-semibold'
  }
  return 'bg-[#F8FAFC] border border-[#E2E8F0] text-[#374151] font-medium'
}

export default function UsersTabSection({ departmentNames }: UsersTabSectionProps) {
  const router = useRouter()
  const [users, setUsers] = useState<OrgUserItem[]>(INITIAL_USERS)
  const [searchQuery, setSearchQuery] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [roleFilter, setRoleFilter] = useState('All')
  const [designationFilter, setDesignationFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All')
  const [currentPage, setCurrentPage] = useState(1)

  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view' | null>(null)
  const [selectedUser, setSelectedUser] = useState<OrgUserItem | null>(null)
  const [formState, setFormState] = useState<UserFormState>({
    firstName: '',
    lastName: '',
    email: '',
    phoneCode: '+91',
    phone: '',
    employeeId: '',
    department: '',
    role: '',
    designation: '',
    reportsTo: '',
    joinDate: '',
    status: 'Active',
  })

  const departmentOptions = useMemo(() => {
    return Array.from(
      new Set(['Design', 'Product', 'Engineering', ...departmentNames, ...users.map((u) => u.department)])
    )
  }, [departmentNames, users])

  const roleOptions = useMemo(
    () => Array.from(new Set(['Team Lead', 'Employee', 'Manager', ...users.map((u) => u.role)])),
    [users]
  )

  const designationOptions = useMemo(
    () => Array.from(new Set(users.map((u) => u.designation))),
    [users]
  )

  const reportingManagerOptions = useMemo(
    () =>
      Array.from(
        new Set([
          'Amit Verma',
          'Rahul Sharma',
          'Sandeep Rao',
          'Eleanor Vance',
          ...users.map((u) => u.reportsTo).filter(Boolean),
        ])
      ),
    [users]
  )

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return users.filter((u) => {
      const matchesQuery =
        !query ||
        u.name.toLowerCase().includes(query) ||
        u.employeeId.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query)
      const matchesDept = departmentFilter === 'All' || u.department === departmentFilter
      const matchesRole = roleFilter === 'All' || u.role === roleFilter
      const matchesDesig = designationFilter === 'All' || u.designation === designationFilter
      const matchesStatus = statusFilter === 'All' || u.status === statusFilter
      return matchesQuery && matchesDept && matchesRole && matchesDesig && matchesStatus
    })
  }, [users, searchQuery, departmentFilter, roleFilter, designationFilter, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / USERS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * USERS_PER_PAGE
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + USERS_PER_PAGE)

  const stats = useMemo(() => {
    const initialActive = INITIAL_USERS.filter((u) => u.status === 'Active').length
    const initialInactive = INITIAL_USERS.filter((u) => u.status === 'Inactive').length
    const initialNewJoins = INITIAL_USERS.filter((u) => u.isNewJoin).length

    const currentActive = users.filter((u) => u.status === 'Active').length
    const currentInactive = users.filter((u) => u.status === 'Inactive').length
    const currentNewJoins = users.filter((u) => u.isNewJoin).length

    return {
      total: BASE_TOTAL_EMPLOYEES + (users.length - INITIAL_USERS.length),
      active: BASE_ACTIVE_EMPLOYEES + (currentActive - initialActive),
      inactive: BASE_INACTIVE_EMPLOYEES + (currentInactive - initialInactive),
      newJoins: BASE_NEW_JOINS + (currentNewJoins - initialNewJoins),
    }
  }, [users])

  const toInputDate = (displayDate: string) => {
    const parsed = new Date(displayDate)
    if (Number.isNaN(parsed.getTime())) return ''
    return parsed.toISOString().slice(0, 10)
  }

  const toDisplayDate = (inputDate: string) => {
    const parsed = inputDate ? new Date(inputDate) : new Date()
    if (Number.isNaN(parsed.getTime())) {
      return new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    }
    return parsed.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const openAddModal = () => {
    setSelectedUser(null)
    setFormState({
      firstName: '',
      lastName: '',
      email: '',
      phoneCode: '+91',
      phone: '',
      employeeId: '',
      department: '',
      role: '',
      designation: '',
      reportsTo: '',
      joinDate: '',
      status: 'Active',
    })
    setModalMode('add')
  }

  const openEditModal = (user: OrgUserItem) => {
    const parts = user.name.trim().split(/\s+/)
    setSelectedUser(user)
    setFormState({
      firstName: parts[0] || '',
      lastName: parts.slice(1).join(' '),
      email: user.email,
      phoneCode: user.phoneCode,
      phone: user.phone,
      employeeId: user.employeeId,
      department: user.department,
      role: user.role,
      designation: user.designation,
      reportsTo: user.reportsTo,
      joinDate: toInputDate(user.joinDate),
      status: user.status,
    })
    setModalMode('edit')
  }

  const openViewModal = (user: OrgUserItem) => {
    setSelectedUser(user)
    setModalMode('view')
  }

  const closeModal = () => {
    setModalMode(null)
    setSelectedUser(null)
  }

  const handleDeleteUser = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedFirst = formState.firstName.trim()
    const trimmedLast = formState.lastName.trim()
    const fullName = `${trimmedFirst} ${trimmedLast}`.trim()
    const trimmedId = formState.employeeId.trim().toUpperCase()
    const trimmedDesig = formState.designation.trim()

    if (modalMode === 'edit' && selectedUser) {
      if (!fullName || !trimmedId || !trimmedDesig || !formState.department || !formState.role) {
        return
      }
      const trimmedEmail =
        formState.email.trim() ||
        `${fullName.toLowerCase().replace(/\s+/g, '.')}@gk.com`
      const trimmedPhone = formState.phone.trim() || '98765 43210'
      const trimmedReportsTo = formState.reportsTo.trim() || 'Amit Verma'
      const formattedJoinDate = toDisplayDate(formState.joinDate)
      const nowTimestamp = new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })

      setUsers((prev) =>
        prev.map((u) =>
          u.id === selectedUser.id
            ? {
                ...u,
                name: fullName,
                employeeId: trimmedId,
                email: trimmedEmail,
                phoneCode: formState.phoneCode,
                phone: trimmedPhone,
                department: formState.department,
                role: formState.role,
                designation: trimmedDesig,
                reportsTo: trimmedReportsTo,
                joinDate: formattedJoinDate,
                status: formState.status,
                lastUpdated: nowTimestamp,
              }
            : u
        )
      )
      closeModal()
      return
    }

    if (modalMode === 'add') {
      const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1
      if (fullName || trimmedId) {
        const formattedJoinDate = toDisplayDate(formState.joinDate)
        const nowTimestamp = new Date().toLocaleString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
        setUsers((prev) => [
          ...prev,
          {
            id: nextId,
            name: fullName || 'New Employee',
            employeeId: trimmedId || `GK0${123 + users.length}`,
            email: formState.email.trim() || 'employee@gk.com',
            phoneCode: formState.phoneCode,
            phone: formState.phone.trim() || '98765 43210',
            department: formState.department || 'Design',
            role: formState.role || 'Employee',
            designation: trimmedDesig || 'Software Engineer',
            reportsTo: formState.reportsTo.trim() || 'Amit Verma',
            status: formState.status,
            joinDate: formattedJoinDate,
            createdAt: nowTimestamp,
            lastUpdated: nowTimestamp,
            isNewJoin: true,
          },
        ])
      }

      closeModal()
      const params = new URLSearchParams({ tab: 'employee_details' })
      if (trimmedFirst) params.set('firstName', trimmedFirst)
      if (trimmedLast) params.set('lastName', trimmedLast)
      if (trimmedId) params.set('employeeId', trimmedId)
      if (trimmedDesig) params.set('designation', trimmedDesig)
      if (formState.department) params.set('department', formState.department)
      if (formState.email.trim()) params.set('email', formState.email.trim())
      if (formState.phone.trim()) {
        params.set('phoneCode', formState.phoneCode)
        params.set('phone', formState.phone.trim())
      }
      if (formState.joinDate) params.set('joiningDate', formState.joinDate)

      router.push(`/hrmanager/finance?${params.toString()}`)
      return
    }

    closeModal()
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
          <UsersThree className="w-5 h-5" weight="fill" />
        </div>
        <div>
          <h2 className="text-sm font-bold text-[#1A1625] leading-tight">Users</h2>
          <p className="text-xs text-[#6B667D] mt-0.5">
            Manage employees, their roles, designations and reporting relationships.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-[#F3EEFF] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shadow-2xs shrink-0">
            <UsersThree className="w-5 h-5" weight="fill" />
          </div>
          <div>
            <p className="text-lg font-bold text-[#1A1625] leading-tight">{stats.total}</p>
            <p className="text-xs text-[#6B667D]">Total Employees</p>
          </div>
        </div>

        <div className="bg-[#ECFBF3] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shadow-2xs shrink-0">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="text-lg font-bold text-[#1A1625] leading-tight">{stats.active}</p>
            <p className="text-xs text-[#6B667D]">Active Employees</p>
          </div>
        </div>

        <div className="bg-[#FFF4EB] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#D97706] flex items-center justify-center shadow-2xs shrink-0">
            <UsersThree className="w-5 h-5" />
          </div>
          <div>
            <p className="text-lg font-bold text-[#1A1625] leading-tight">{stats.inactive}</p>
            <p className="text-xs text-[#6B667D]">Inactive Employees</p>
          </div>
        </div>

        <div className="bg-[#EFF6FF] rounded-xl p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-white text-[#2563EB] flex items-center justify-center shadow-2xs shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <p className="text-lg font-bold text-[#1A1625] leading-tight">{stats.newJoins}</p>
            <p className="text-xs text-[#6B667D]">New Joins (This Month)</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
        <div className="relative w-full xl:flex-1 xl:min-w-[200px]">
          <Search className="w-4 h-4 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setCurrentPage(1)
            }}
            placeholder="Search by name, employee ID or email..."
            className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#8E89A0] focus:outline-none focus:border-[#5B50EC]"
          />
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full xl:w-auto shrink-0">
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => {
                setDepartmentFilter(e.target.value)
                setCurrentPage(1)
              }}
              aria-label="Filter users by department"
              className="w-full sm:w-[140px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Department: All</option>
              {departmentOptions.map((dept) => (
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
              aria-label="Filter users by role"
              className="w-full sm:w-[100px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Role: All</option>
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={designationFilter}
              onChange={(e) => {
                setDesignationFilter(e.target.value)
                setCurrentPage(1)
              }}
              aria-label="Filter users by designation"
              className="w-full sm:w-[146px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Designation: All</option>
              {designationOptions.map((desig) => (
                <option key={desig} value={desig}>
                  {desig}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as 'All' | 'Active' | 'Inactive')
                setCurrentPage(1)
              }}
              aria-label="Filter users by status"
              className="w-full sm:w-[108px] truncate appearance-none border border-[#E2DFF0] rounded-lg pl-3 pr-7 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Status: All</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="col-span-2 sm:col-span-1 w-full sm:w-auto justify-center bg-[#5B50EC] hover:bg-[#4B40D8] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add User</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
        <table className="w-full min-w-[840px] text-left border-collapse">
          <thead>
            <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#3D3850]">
              <th className="py-3 px-4 w-12">#</th>
              <th className="py-3 px-4">Employee Name</th>
              <th className="py-3 px-4">Employee ID</th>
              <th className="py-3 px-4">Department</th>
              <th className="py-3 px-4 text-center">Role</th>
              <th className="py-3 px-4">Designation</th>
              <th className="py-3 px-4">Reports To</th>
              <th className="py-3 px-4 text-center">Status</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F1EFF8] text-xs">
            {paginatedUsers.length === 0 ? (
              <tr>
                <td colSpan={9} className="py-8 text-center text-[#6B667D]">
                  No users match your search or filter criteria.
                </td>
              </tr>
            ) : (
              paginatedUsers.map((user, idx) => (
                <tr key={user.id} className="hover:bg-[#FAF9FE] transition">
                  <td className="py-3 px-4 text-[#5C5870] font-medium">
                    {startIndex + idx + 1}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <ReusableAvatar
                        src={user.avatar}
                        name={user.name}
                        alt={user.name}
                        size="sm"
                        fallbackType="initials"
                      />
                      <span className="font-semibold text-[#1A1625] whitespace-nowrap">
                        {user.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#5C5870] font-medium whitespace-nowrap">
                    {user.employeeId}
                  </td>
                  <td className="py-3 px-4 text-[#5C5870] whitespace-nowrap">
                    {user.department}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${getRoleBadgeClass(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#1A1625] whitespace-nowrap">
                    {user.designation}
                  </td>
                  <td className="py-3 px-4 text-[#5C5870] whitespace-nowrap">
                    {user.reportsTo}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${
                        user.status === 'Active'
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : 'bg-[#F3F4F6] text-[#4B5563]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          user.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#6B7280]'
                        }`}
                      />
                      {user.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openViewModal(user)}
                        aria-label={`View ${user.name}`}
                        className="w-7 h-7 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(user)}
                        aria-label={`Edit ${user.name}`}
                        className="w-7 h-7 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5B50EC] hover:bg-[#F5F3FF] transition cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteUser(user.id)}
                        aria-label={`Delete ${user.name}`}
                        className="w-7 h-7 rounded-lg border border-[#FEE2E2] flex items-center justify-center text-[#EF4444] hover:bg-[#FEF2F2] transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[#6B667D]">
          Showing {filteredUsers.length === 0 ? 0 : startIndex + 1} -{' '}
          {Math.min(startIndex + USERS_PER_PAGE, filteredUsers.length)} of {filteredUsers.length}{' '}
          users
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            aria-label="Previous users page"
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
            aria-label="Next users page"
            className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <UserModals
        modalMode={modalMode}
        selectedUser={selectedUser}
        formState={formState}
        setFormState={setFormState}
        departmentOptions={departmentOptions}
        roleOptions={roleOptions}
        designationOptions={designationOptions}
        reportingManagerOptions={reportingManagerOptions}
        onClose={closeModal}
        onSave={handleSaveUser}
        onSwitchToEdit={openEditModal}
        getRoleBadgeClass={getRoleBadgeClass}
      />
    </>
  )
}
