'use client'

import { Suspense, useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { UsersThree } from 'phosphor-react'
import {
  Building2,
  Users,
  Award,
  Network,
  Layers,
  Search,
  Filter,
  Plus,
  Eye,
  Pencil,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Monitor,
  Coins,
  Settings,
  Headphones,
  Megaphone,
  TrendingUp,
  ShieldCheck,
  Briefcase,
  FlaskConical,
  ClipboardCheck,
  Info,
  Crown,
  User,
  Trash2,
  Palette,
  Tag,
  Calendar,
  ExternalLink,
  X,
} from 'lucide-react'
import UsersTabSection from './components/UsersTabSection'

type OrgTab =
  | 'departments'
  | 'roles'
  | 'designations'
  | 'users'

interface DepartmentItem {
  id: number
  name: string
  code: string
  employees: number
  status: 'Active' | 'Inactive'
  lastUpdated: string
  iconKey: string
  iconColor: string
}

interface RoleItem {
  id: number
  department: string
  name: string
  code: string
  designations: number
  employees: number
  status: 'Active' | 'Inactive'
  lastUpdated: string
  iconKey: 'crown' | 'users' | 'user'
}

interface DesignationItem {
  id: number
  name: string
  code: string
  department: string
  role: string
  employees: number
  status: 'Active' | 'Inactive'
  lastUpdated: string
  iconKey: 'palette' | 'layers' | 'monitor' | 'briefcase'
}

const TABS: {
  id: OrgTab
  label: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  { id: 'departments', label: 'Departments', icon: Building2 },
  { id: 'roles', label: 'Roles', icon: UsersThree },
  { id: 'designations', label: 'Designations', icon: Award },
  { id: 'users', label: 'Users', icon: Users },
]

const INITIAL_DEPARTMENTS: DepartmentItem[] = [
  {
    id: 1,
    name: 'Technology',
    code: 'TECH',
    employees: 86,
    status: 'Active',
    lastUpdated: 'Jul 28, 2025',
    iconKey: 'monitor',
    iconColor: 'text-[#5B50EC]',
  },
  {
    id: 2,
    name: 'Human Resources',
    code: 'HR',
    employees: 24,
    status: 'Active',
    lastUpdated: 'Jul 25, 2025',
    iconKey: 'users',
    iconColor: 'text-[#E11D48]',
  },
  {
    id: 3,
    name: 'Finance',
    code: 'FIN',
    employees: 18,
    status: 'Active',
    lastUpdated: 'Jul 24, 2025',
    iconKey: 'coins',
    iconColor: 'text-[#D97706]',
  },
  {
    id: 4,
    name: 'Operations',
    code: 'OPS',
    employees: 58,
    status: 'Active',
    lastUpdated: 'Jul 22, 2025',
    iconKey: 'settings',
    iconColor: 'text-[#2563EB]',
  },
  {
    id: 5,
    name: 'Product',
    code: 'PROD',
    employees: 32,
    status: 'Active',
    lastUpdated: 'Jul 20, 2025',
    iconKey: 'layers',
    iconColor: 'text-[#7C3AED]',
  },
  {
    id: 6,
    name: 'Support',
    code: 'SUP',
    employees: 64,
    status: 'Active',
    lastUpdated: 'Jul 18, 2025',
    iconKey: 'headphones',
    iconColor: 'text-[#DB2777]',
  },
  {
    id: 7,
    name: 'Marketing',
    code: 'MKT',
    employees: 26,
    status: 'Active',
    lastUpdated: 'Jul 15, 2025',
    iconKey: 'megaphone',
    iconColor: 'text-[#EA580C]',
  },
  {
    id: 8,
    name: 'Sales',
    code: 'SLS',
    employees: 44,
    status: 'Active',
    lastUpdated: 'Jul 14, 2025',
    iconKey: 'trending',
    iconColor: 'text-[#16A34A]',
  },
  {
    id: 9,
    name: 'Legal & Compliance',
    code: 'LEG',
    employees: 12,
    status: 'Active',
    lastUpdated: 'Jul 12, 2025',
    iconKey: 'shield',
    iconColor: 'text-[#4F46E5]',
  },
  {
    id: 10,
    name: 'Administration',
    code: 'ADM',
    employees: 19,
    status: 'Active',
    lastUpdated: 'Jul 10, 2025',
    iconKey: 'briefcase',
    iconColor: 'text-[#0D9488]',
  },
  {
    id: 11,
    name: 'Quality Assurance',
    code: 'QA',
    employees: 29,
    status: 'Active',
    lastUpdated: 'Jul 08, 2025',
    iconKey: 'check',
    iconColor: 'text-[#0284C7]',
  },
  {
    id: 12,
    name: 'Research & Development',
    code: 'RND',
    employees: 16,
    status: 'Active',
    lastUpdated: 'Jul 05, 2025',
    iconKey: 'flask',
    iconColor: 'text-[#9333EA]',
  },
]

const INITIAL_ROLES: RoleItem[] = [
  {
    id: 1,
    department: 'Design',
    name: 'Manager',
    code: 'MGR',
    designations: 2,
    employees: 6,
    status: 'Active',
    lastUpdated: '08 Dec 2026',
    iconKey: 'crown',
  },
  {
    id: 2,
    department: 'Design',
    name: 'Team Lead',
    code: 'TL',
    designations: 2,
    employees: 8,
    status: 'Active',
    lastUpdated: '07 Dec 2026',
    iconKey: 'users',
  },
  {
    id: 3,
    department: 'Design',
    name: 'Employee',
    code: 'EMP',
    designations: 2,
    employees: 14,
    status: 'Active',
    lastUpdated: '06 Dec 2026',
    iconKey: 'user',
  },
  {
    id: 4,
    department: 'Technology',
    name: 'Engineering Manager',
    code: 'EM',
    designations: 3,
    employees: 8,
    status: 'Active',
    lastUpdated: '08 Dec 2026',
    iconKey: 'crown',
  },
  {
    id: 5,
    department: 'Technology',
    name: 'Tech Lead',
    code: 'TL',
    designations: 2,
    employees: 14,
    status: 'Active',
    lastUpdated: '07 Dec 2026',
    iconKey: 'users',
  },
  {
    id: 6,
    department: 'Technology',
    name: 'Software Engineer',
    code: 'SWE',
    designations: 4,
    employees: 64,
    status: 'Active',
    lastUpdated: '06 Dec 2026',
    iconKey: 'user',
  },
  {
    id: 7,
    department: 'Human Resources',
    name: 'HR Manager',
    code: 'HRM',
    designations: 2,
    employees: 4,
    status: 'Active',
    lastUpdated: '08 Dec 2026',
    iconKey: 'crown',
  },
  {
    id: 8,
    department: 'Human Resources',
    name: 'HR Executive',
    code: 'HRE',
    designations: 2,
    employees: 20,
    status: 'Active',
    lastUpdated: '05 Dec 2026',
    iconKey: 'user',
  },
  {
    id: 9,
    department: 'Finance',
    name: 'Finance Manager',
    code: 'FM',
    designations: 2,
    employees: 3,
    status: 'Active',
    lastUpdated: '08 Dec 2026',
    iconKey: 'crown',
  },
  {
    id: 10,
    department: 'Finance',
    name: 'Accountant',
    code: 'ACC',
    designations: 2,
    employees: 15,
    status: 'Active',
    lastUpdated: '04 Dec 2026',
    iconKey: 'user',
  },
]

const INITIAL_DESIGNATIONS: DesignationItem[] = [
  {
    id: 1,
    name: 'UI/UX Designer',
    code: 'UXD',
    department: 'Design',
    role: 'Employee',
    employees: 6,
    status: 'Active',
    lastUpdated: '08 Dec 2026',
    iconKey: 'palette',
  },
  {
    id: 2,
    name: 'Graphic Designer',
    code: 'GFX',
    department: 'Design',
    role: 'Employee',
    employees: 4,
    status: 'Active',
    lastUpdated: '07 Dec 2026',
    iconKey: 'layers',
  },
  {
    id: 3,
    name: 'VFX Designer',
    code: 'VFX',
    department: 'Design',
    role: 'Employee',
    employees: 2,
    status: 'Active',
    lastUpdated: '06 Dec 2026',
    iconKey: 'monitor',
  },
  {
    id: 4,
    name: 'Design Team Lead',
    code: 'DTL',
    department: 'Design',
    role: 'Team Lead',
    employees: 8,
    status: 'Active',
    lastUpdated: '05 Dec 2026',
    iconKey: 'briefcase',
  },
  {
    id: 5,
    name: 'Design Manager',
    code: 'DMG',
    department: 'Design',
    role: 'Manager',
    employees: 6,
    status: 'Active',
    lastUpdated: '04 Dec 2026',
    iconKey: 'briefcase',
  },
  {
    id: 6,
    name: 'Motion Designer',
    code: 'MDN',
    department: 'Design',
    role: 'Employee',
    employees: 2,
    status: 'Active',
    lastUpdated: '03 Dec 2026',
    iconKey: 'palette',
  },
  {
    id: 7,
    name: 'Senior Software Engineer',
    code: 'SSE',
    department: 'Technology',
    role: 'Software Engineer',
    employees: 34,
    status: 'Active',
    lastUpdated: '08 Dec 2026',
    iconKey: 'monitor',
  },
  {
    id: 8,
    name: 'HR Business Partner',
    code: 'HRBP',
    department: 'Human Resources',
    role: 'HR Manager',
    employees: 8,
    status: 'Active',
    lastUpdated: '06 Dec 2026',
    iconKey: 'briefcase',
  },
  {
    id: 9,
    name: 'Financial Analyst',
    code: 'FA',
    department: 'Finance',
    role: 'Accountant',
    employees: 10,
    status: 'Active',
    lastUpdated: '05 Dec 2026',
    iconKey: 'layers',
  },
]

function renderDepartmentIcon(iconKey: string, iconColor: string) {
  const cls = `w-4 h-4 shrink-0 ${iconColor}`
  switch (iconKey) {
    case 'monitor':
      return <Monitor className={cls} />
    case 'users':
      return <Users className={cls} />
    case 'coins':
      return <Coins className={cls} />
    case 'settings':
      return <Settings className={cls} />
    case 'layers':
      return <Layers className={cls} />
    case 'headphones':
      return <Headphones className={cls} />
    case 'megaphone':
      return <Megaphone className={cls} />
    case 'trending':
      return <TrendingUp className={cls} />
    case 'shield':
      return <ShieldCheck className={cls} />
    case 'briefcase':
      return <Briefcase className={cls} />
    case 'check':
      return <ClipboardCheck className={cls} />
    case 'flask':
      return <FlaskConical className={cls} />
    default:
      return <Building2 className={cls} />
  }
}

const ITEMS_PER_PAGE = 6

function OrganizationSetupContent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const rawTab = searchParams.get('tab')
  const activeTab: OrgTab =
    rawTab === 'roles' || rawTab === 'designations' || rawTab === 'users'
      ? rawTab
      : 'departments'

  const [departments, setDepartments] = useState<DepartmentItem[]>(INITIAL_DEPARTMENTS)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All')
  const [currentPage, setCurrentPage] = useState(1)

  const [roles, setRoles] = useState<RoleItem[]>(INITIAL_ROLES)
  const [selectedRoleDepartment, setSelectedRoleDepartment] = useState('Design')
  const [roleSearchQuery, setRoleSearchQuery] = useState('')
  const [roleStatusFilter, setRoleStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All')
  const [rolePage, setRolePage] = useState(1)

  const [roleModalMode, setRoleModalMode] = useState<'add' | 'edit' | 'view' | null>(null)
  const [selectedRole, setSelectedRole] = useState<RoleItem | null>(null)
  const [roleFormState, setRoleFormState] = useState({
    department: 'Design',
    name: '',
    code: '',
    designations: '1',
    employees: '0',
    status: 'Active' as 'Active' | 'Inactive',
  })

  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view' | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState<DepartmentItem | null>(null)
  const [formState, setFormState] = useState({
    name: '',
    code: '',
    employees: '0',
    status: 'Active' as 'Active' | 'Inactive',
  })

  const [designations, setDesignations] = useState<DesignationItem[]>(INITIAL_DESIGNATIONS)
  const [selectedDesigDepartment, setSelectedDesigDepartment] = useState('Design')
  const [selectedDesigRole, setSelectedDesigRole] = useState('All Roles')
  const [desigSearchQuery, setDesigSearchQuery] = useState('')
  const [desigStatusFilter, setDesigStatusFilter] = useState<'All' | 'Active' | 'Inactive'>('All')
  const [desigPage, setDesigPage] = useState(1)
  const [desigModalMode, setDesigModalMode] = useState<'add' | 'edit' | 'view' | null>(null)
  const [selectedDesignation, setSelectedDesignation] = useState<DesignationItem | null>(null)
  const [desigFormState, setDesigFormState] = useState({
    department: 'Design',
    role: 'Employee',
    name: '',
    code: '',
    status: 'Active' as 'Active' | 'Inactive',
  })

  const filteredDepartments = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return departments.filter((dept) => {
      const matchesQuery =
        !query ||
        dept.name.toLowerCase().includes(query) ||
        dept.code.toLowerCase().includes(query)
      const matchesStatus = statusFilter === 'All' || dept.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [departments, searchQuery, statusFilter])

  const totalPages = Math.max(1, Math.ceil(filteredDepartments.length / ITEMS_PER_PAGE))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedDepartments = filteredDepartments.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  const totalEmployees = useMemo(
    () => departments.reduce((sum, item) => sum + item.employees, 0),
    [departments]
  )

  const roleDepartments = useMemo(() => {
    const names = Array.from(
      new Set(['Design', ...departments.map((d) => d.name), ...roles.map((r) => r.department)])
    )
    return names
  }, [departments, roles])

  const rolesForDepartment = useMemo(
    () => roles.filter((r) => r.department === selectedRoleDepartment),
    [roles, selectedRoleDepartment]
  )

  const filteredRoles = useMemo(() => {
    const query = roleSearchQuery.trim().toLowerCase()
    return rolesForDepartment.filter((role) => {
      const matchesQuery =
        !query ||
        role.name.toLowerCase().includes(query) ||
        role.code.toLowerCase().includes(query)
      const matchesStatus = roleStatusFilter === 'All' || role.status === roleStatusFilter
      return matchesQuery && matchesStatus
    })
  }, [rolesForDepartment, roleSearchQuery, roleStatusFilter])

  const totalRolePages = Math.max(1, Math.ceil(filteredRoles.length / ITEMS_PER_PAGE))
  const safeRolePage = Math.min(rolePage, totalRolePages)
  const roleStartIndex = (safeRolePage - 1) * ITEMS_PER_PAGE
  const paginatedRoles = filteredRoles.slice(roleStartIndex, roleStartIndex + ITEMS_PER_PAGE)

  const roleEmployeesSum = useMemo(
    () => rolesForDepartment.reduce((sum, r) => sum + r.employees, 0),
    [rolesForDepartment]
  )

  const roleDesignationsSum = useMemo(
    () => rolesForDepartment.reduce((sum, r) => sum + r.designations, 0),
    [rolesForDepartment]
  )

  const openAddRoleModal = () => {
    setSelectedRole(null)
    setRoleFormState({
      department: selectedRoleDepartment,
      name: '',
      code: '',
      designations: '1',
      employees: '0',
      status: 'Active',
    })
    setRoleModalMode('add')
  }

  const openEditRoleModal = (role: RoleItem) => {
    setSelectedRole(role)
    setRoleFormState({
      department: role.department,
      name: role.name,
      code: role.code,
      designations: String(role.designations),
      employees: String(role.employees),
      status: role.status,
    })
    setRoleModalMode('edit')
  }

  const openViewRoleModal = (role: RoleItem) => {
    setSelectedRole(role)
    setRoleModalMode('view')
  }

  const closeRoleModal = () => {
    setRoleModalMode(null)
    setSelectedRole(null)
  }

  const handleDeleteRole = (id: number) => {
    setRoles((prev) => prev.filter((r) => r.id !== id))
  }

  const handleSaveRole = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = roleFormState.name.trim()
    const trimmedCode = roleFormState.code.trim().toUpperCase()
    if (!trimmedName || !trimmedCode) return

    const parsedDesignations = Math.max(1, Number(roleFormState.designations) || 1)
    const parsedEmployees = Math.max(0, Number(roleFormState.employees) || 0)
    const formattedDate = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    if (roleModalMode === 'edit' && selectedRole) {
      setRoles((prev) =>
        prev.map((r) =>
          r.id === selectedRole.id
            ? {
                ...r,
                department: roleFormState.department,
                name: trimmedName,
                code: trimmedCode,
                designations: parsedDesignations,
                employees: parsedEmployees,
                status: roleFormState.status,
                lastUpdated: formattedDate,
              }
            : r
        )
      )
    } else if (roleModalMode === 'add') {
      const nextId = roles.length > 0 ? Math.max(...roles.map((r) => r.id)) + 1 : 1
      setRoles((prev) => [
        ...prev,
        {
          id: nextId,
          department: roleFormState.department,
          name: trimmedName,
          code: trimmedCode,
          designations: parsedDesignations,
          employees: parsedEmployees,
          status: roleFormState.status,
          lastUpdated: formattedDate,
          iconKey: 'user',
        },
      ])
      setSelectedRoleDepartment(roleFormState.department)
    }

    closeRoleModal()
  }

  const designationsForDepartment = useMemo(
    () => designations.filter((d) => d.department === selectedDesigDepartment),
    [designations, selectedDesigDepartment]
  )

  const desigRoleOptions = useMemo(() => {
    const deptRoles = roles
      .filter((r) => r.department === selectedDesigDepartment)
      .map((r) => r.name)
    const existingRoles = designationsForDepartment.map((d) => d.role)
    return Array.from(new Set([...deptRoles, ...existingRoles]))
  }, [roles, designationsForDepartment, selectedDesigDepartment])

  const filteredDesignations = useMemo(() => {
    const query = desigSearchQuery.trim().toLowerCase()
    return designationsForDepartment.filter((d) => {
      const matchesRole = selectedDesigRole === 'All Roles' || d.role === selectedDesigRole
      const matchesQuery =
        !query ||
        d.name.toLowerCase().includes(query) ||
        d.code.toLowerCase().includes(query)
      const matchesStatus = desigStatusFilter === 'All' || d.status === desigStatusFilter
      return matchesRole && matchesQuery && matchesStatus
    })
  }, [designationsForDepartment, selectedDesigRole, desigSearchQuery, desigStatusFilter])

  const totalDesigPages = Math.max(1, Math.ceil(filteredDesignations.length / ITEMS_PER_PAGE))
  const safeDesigPage = Math.min(desigPage, totalDesigPages)
  const desigStartIndex = (safeDesigPage - 1) * ITEMS_PER_PAGE
  const paginatedDesignations = filteredDesignations.slice(
    desigStartIndex,
    desigStartIndex + ITEMS_PER_PAGE
  )

  const desigMappedRolesCount = useMemo(
    () => new Set(designationsForDepartment.map((d) => d.role)).size,
    [designationsForDepartment]
  )

  const desigEmployeesSum = useMemo(
    () => designationsForDepartment.reduce((sum, d) => sum + d.employees, 0),
    [designationsForDepartment]
  )

  const desigDepartmentsCount = useMemo(
    () => new Set(designations.map((d) => d.department)).size,
    [designations]
  )

  const openAddDesigModal = () => {
    setSelectedDesignation(null)
    setDesigFormState({
      department: selectedDesigDepartment,
      role: desigRoleOptions[0] || 'Employee',
      name: '',
      code: '',
      status: 'Active',
    })
    setDesigModalMode('add')
  }

  const openEditDesigModal = (item: DesignationItem) => {
    setSelectedDesignation(item)
    setDesigFormState({
      department: item.department,
      role: item.role,
      name: item.name,
      code: item.code,
      status: item.status,
    })
    setDesigModalMode('edit')
  }

  const openViewDesigModal = (item: DesignationItem) => {
    setSelectedDesignation(item)
    setDesigModalMode('view')
  }

  const closeDesigModal = () => {
    setDesigModalMode(null)
    setSelectedDesignation(null)
  }

  const handleDeleteDesig = (id: number) => {
    setDesignations((prev) => prev.filter((d) => d.id !== id))
  }

  const handleSaveDesig = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = desigFormState.name.trim()
    const trimmedCode = desigFormState.code.trim().toUpperCase()
    if (!trimmedName || !trimmedCode) return

    const formattedDate = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    if (desigModalMode === 'edit' && selectedDesignation) {
      setDesignations((prev) =>
        prev.map((d) =>
          d.id === selectedDesignation.id
            ? {
                ...d,
                department: desigFormState.department,
                role: desigFormState.role,
                name: trimmedName,
                code: trimmedCode,
                status: desigFormState.status,
                lastUpdated: formattedDate,
              }
            : d
        )
      )
    } else if (desigModalMode === 'add') {
      const nextId =
        designations.length > 0 ? Math.max(...designations.map((d) => d.id)) + 1 : 1
      setDesignations((prev) => [
        ...prev,
        {
          id: nextId,
          name: trimmedName,
          code: trimmedCode,
          department: desigFormState.department,
          role: desigFormState.role,
          employees: 0,
          status: desigFormState.status,
          lastUpdated: formattedDate,
          iconKey: 'briefcase',
        },
      ])
      setSelectedDesigDepartment(desigFormState.department)
    }

    closeDesigModal()
  }

  const handleTabChange = (tab: OrgTab) => {
    router.push(`${pathname}?tab=${tab}`)
  }

  const openAddModal = () => {
    setSelectedDepartment(null)
    setFormState({ name: '', code: '', employees: '0', status: 'Active' })
    setModalMode('add')
  }

  const openEditModal = (dept: DepartmentItem) => {
    setSelectedDepartment(dept)
    setFormState({
      name: dept.name,
      code: dept.code,
      employees: String(dept.employees),
      status: dept.status,
    })
    setModalMode('edit')
  }

  const openViewModal = (dept: DepartmentItem) => {
    setSelectedDepartment(dept)
    setModalMode('view')
  }

  const closeModal = () => {
    setModalMode(null)
    setSelectedDepartment(null)
  }

  const handleSaveDepartment = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmedName = formState.name.trim()
    const trimmedCode = formState.code.trim().toUpperCase()
    if (!trimmedName || !trimmedCode) return

    const parsedEmployees = Math.max(0, Number(formState.employees) || 0)
    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    })

    if (modalMode === 'edit' && selectedDepartment) {
      setDepartments((prev) =>
        prev.map((dept) =>
          dept.id === selectedDepartment.id
            ? {
                ...dept,
                name: trimmedName,
                code: trimmedCode,
                employees: parsedEmployees,
                status: formState.status,
                lastUpdated: formattedDate,
              }
            : dept
        )
      )
    } else if (modalMode === 'add') {
      const nextId =
        departments.length > 0 ? Math.max(...departments.map((d) => d.id)) + 1 : 1
      setDepartments((prev) => [
        {
          id: nextId,
          name: trimmedName,
          code: trimmedCode,
          employees: parsedEmployees,
          status: formState.status,
          lastUpdated: formattedDate,
          iconKey: 'building',
          iconColor: 'text-[#5B50EC]',
        },
        ...prev,
      ])
      setCurrentPage(1)
    }

    closeModal()
  }

  const showingFrom = filteredDepartments.length === 0 ? 0 : startIndex + 1
  const showingTo = Math.min(startIndex + ITEMS_PER_PAGE, filteredDepartments.length)

  return (
    <div className="p-3 sm:p-6 space-y-4">
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-[#EAE7F5] flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
          <Network className="w-5 h-5" />
        </div>
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-[#1A1625] leading-tight">
            Organization Setup
          </h1>
          <p className="text-xs text-[#6B667D] mt-0.5">
            Set up your company structure, roles, and reporting relationships.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-1.5 shadow-2xs border border-[#EAE7F5] flex items-center justify-between gap-1.5 overflow-x-auto scrollbar-hide">
        {TABS.map((tab) => {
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
                  : 'text-[#4A465E] hover:bg-[#F5F3FF] font-medium'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-2xs border border-[#EAE7F5] space-y-4">
        {activeTab !== 'roles' && activeTab !== 'designations' && activeTab !== 'users' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#F3EEFF] rounded-xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shadow-2xs shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1A1625] leading-tight">
                  {departments.length}
                </p>
                <p className="text-xs text-[#6B667D]">Total Departments</p>
              </div>
            </div>

            <div className="bg-[#ECFBF3] rounded-xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shadow-2xs shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1A1625] leading-tight">28</p>
                <p className="text-xs text-[#6B667D]">Active Roles</p>
              </div>
            </div>

            <div className="bg-[#FFF4EB] rounded-xl p-4 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white text-[#D97706] flex items-center justify-center shadow-2xs shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-lg font-bold text-[#1A1625] leading-tight">
                  {totalEmployees}
                </p>
                <p className="text-xs text-[#6B667D]">Total Employees</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setCurrentPage(1)
                  }}
                  placeholder="Search departments..."
                  className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#8E89A0] focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Filter className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value as 'All' | 'Active' | 'Inactive')
                      setCurrentPage(1)
                    }}
                    aria-label="Filter by status"
                    className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Status: All</option>
                    <option value="Active">Status: Active</option>
                    <option value="Inactive">Status: Inactive</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  type="button"
                  onClick={openAddModal}
                  className="bg-[#5B50EC] hover:bg-[#4B40D8] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Department</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#3D3850]">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-4">Department Name</th>
                    <th className="py-3 px-4 text-center">Department Code</th>
                    <th className="py-3 px-4 text-center">Employees</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-center">Last Updated</th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EFF8] text-xs">
                  {paginatedDepartments.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-[#6B667D]">
                        No departments match your search.
                      </td>
                    </tr>
                  ) : (
                    paginatedDepartments.map((dept, index) => (
                      <tr key={dept.id} className="hover:bg-[#FAF9FE] transition">
                        <td className="py-3 px-4 text-[#5C5870] font-medium">
                          {startIndex + index + 1}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5 font-medium text-[#1A1625]">
                            {renderDepartmentIcon(dept.iconKey, dept.iconColor)}
                            <span>{dept.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold">
                            {dept.code}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center font-semibold text-[#1A1625]">
                          {dept.employees}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                              dept.status === 'Active'
                                ? 'bg-[#DCFCE7] text-[#15803D]'
                                : 'bg-[#F3F4F6] text-[#4B5563]'
                            }`}
                          >
                            {dept.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center text-[#5C5870]">
                          {dept.lastUpdated}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              type="button"
                              onClick={() => openViewModal(dept)}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#E2DFF0] text-[11px] font-medium text-[#3D3850] hover:bg-[#F5F3FF] transition cursor-pointer"
                            >
                              <Eye className="w-3 h-3 text-[#6B667D]" />
                              <span>View</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditModal(dept)}
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#E2DFF0] text-[11px] font-medium text-[#3D3850] hover:bg-[#F5F3FF] transition cursor-pointer"
                            >
                              <Pencil className="w-3 h-3 text-[#6B667D]" />
                              <span>Edit</span>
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
                Showing {showingFrom} - {showingTo} of {filteredDepartments.length} departments
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous page"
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
                  aria-label="Next page"
                  className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'roles' && (
          <>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#1A1625] leading-tight">Roles</h2>
                <p className="text-xs text-[#6B667D] mt-0.5">
                  Manage roles and hierarchy within each department.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="bg-[#F3EEFF] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shadow-2xs shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {rolesForDepartment.length}
                  </p>
                  <p className="text-xs text-[#6B667D]">Total Roles</p>
                </div>
              </div>

              <div className="bg-[#ECFBF3] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shadow-2xs shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {roleEmployeesSum}
                  </p>
                  <p className="text-xs text-[#6B667D]">Total Employees</p>
                </div>
              </div>

              <div className="bg-[#FFF4EB] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#D97706] flex items-center justify-center shadow-2xs shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {roleDesignationsSum}
                  </p>
                  <p className="text-xs text-[#6B667D]">Total Designations</p>
                </div>
              </div>

              <div className="bg-[#EFF6FF] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#2563EB] flex items-center justify-center shadow-2xs shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-base font-bold text-[#1A1625] leading-tight truncate">
                    {selectedRoleDepartment}
                  </p>
                  <p className="text-xs text-[#6B667D]">Selected Department</p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#3D3850] mb-1.5">
                Department
              </label>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="relative w-full lg:w-56 shrink-0">
                  <span className="w-6 h-6 rounded-full bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <Building2 className="w-3.5 h-3.5" />
                  </span>
                  <select
                    value={selectedRoleDepartment}
                    onChange={(e) => {
                      setSelectedRoleDepartment(e.target.value)
                      setRolePage(1)
                    }}
                    aria-label="Select department"
                    className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-10 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    {roleDepartments.map((deptName) => (
                      <option key={deptName} value={deptName}>
                        {deptName}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={roleSearchQuery}
                    onChange={(e) => {
                      setRoleSearchQuery(e.target.value)
                      setRolePage(1)
                    }}
                    placeholder="Search roles..."
                    className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#8E89A0] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <div className="relative">
                    <Filter className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={roleStatusFilter}
                      onChange={(e) => {
                        setRoleStatusFilter(
                          e.target.value as 'All' | 'Active' | 'Inactive'
                        )
                        setRolePage(1)
                      }}
                      aria-label="Filter roles by status"
                      className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="All">Status: All</option>
                      <option value="Active">Status: Active</option>
                      <option value="Inactive">Status: Inactive</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>

                  <button
                    type="button"
                    onClick={openAddRoleModal}
                    className="bg-[#5B50EC] hover:bg-[#4B40D8] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Role</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
              <table className="w-full min-w-[780px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#3D3850]">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-4">Role Name</th>
                    <th className="py-3 px-4 text-center">Role Code</th>
                    <th className="py-3 px-4 text-center">
                      <span className="inline-flex items-center gap-1">
                        <span>Designations</span>
                        <Info className="w-3 h-3 text-[#8E89A0]" />
                      </span>
                    </th>
                    <th className="py-3 px-4 text-center">Employees</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-center">Last Updated</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EFF8] text-xs">
                  {paginatedRoles.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-[#6B667D]">
                        No roles found for {selectedRoleDepartment}.
                      </td>
                    </tr>
                  ) : (
                    paginatedRoles.map((role, idx) => (
                      <tr key={role.id} className="hover:bg-[#FAF9FE] transition">
                        <td className="py-3 px-4 text-[#5C5870] font-medium">
                          {roleStartIndex + idx + 1}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5 font-semibold text-[#1A1625]">
                            {role.iconKey === 'crown' ? (
                              <Crown className="w-4 h-4 text-[#7C3AED] shrink-0" />
                            ) : role.iconKey === 'users' ? (
                              <Users className="w-4 h-4 text-[#5B50EC] shrink-0" />
                            ) : (
                              <User className="w-4 h-4 text-[#EA580C] shrink-0" />
                            )}
                            <span>{role.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold">
                            {role.code}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center font-semibold text-[#1A1625]">
                          {role.designations}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1A1625]">
                            <Users className="w-3.5 h-3.5 text-[#7C7692]" />
                            {role.employees}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                              role.status === 'Active'
                                ? 'bg-[#DCFCE7] text-[#15803D]'
                                : 'bg-[#F3F4F6] text-[#4B5563]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                role.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#6B7280]'
                              }`}
                            />
                            {role.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center text-[#5C5870]">
                          {role.lastUpdated}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openViewRoleModal(role)}
                              aria-label={`View ${role.name}`}
                              className="w-7 h-7 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditRoleModal(role)}
                              aria-label={`Edit ${role.name}`}
                              className="w-7 h-7 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5B50EC] hover:bg-[#F5F3FF] transition cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteRole(role.id)}
                              aria-label={`Delete ${role.name}`}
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
                Showing {filteredRoles.length === 0 ? 0 : roleStartIndex + 1} -{' '}
                {Math.min(roleStartIndex + ITEMS_PER_PAGE, filteredRoles.length)} of{' '}
                {filteredRoles.length} roles
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safeRolePage <= 1}
                  onClick={() => setRolePage((p) => Math.max(1, p - 1))}
                  aria-label="Previous roles page"
                  className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalRolePages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setRolePage(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      page === safeRolePage
                        ? 'bg-[#5B50EC] text-white shadow-2xs'
                        : 'border border-[#E2DFF0] text-[#3D3850] hover:bg-[#F5F3FF]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safeRolePage >= totalRolePages}
                  onClick={() => setRolePage((p) => Math.min(totalRolePages, p + 1))}
                  aria-label="Next roles page"
                  className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'designations' && (
          <>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#1A1625] leading-tight">
                  Designations
                </h2>
                <p className="text-xs text-[#6B667D] mt-0.5">
                  Manage designations and link them to roles within departments.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div className="bg-[#F3EEFF] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shadow-2xs shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {designationsForDepartment.length}
                  </p>
                  <p className="text-xs text-[#6B667D]">Total Designations</p>
                </div>
              </div>

              <div className="bg-[#ECFBF3] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#16A34A] flex items-center justify-center shadow-2xs shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {desigMappedRolesCount}
                  </p>
                  <p className="text-xs text-[#6B667D]">Mapped Roles</p>
                </div>
              </div>

              <div className="bg-[#FFF4EB] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#D97706] flex items-center justify-center shadow-2xs shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {desigEmployeesSum}
                  </p>
                  <p className="text-xs text-[#6B667D]">Total Employees</p>
                </div>
              </div>

              <div className="bg-[#EFF6FF] rounded-xl p-4 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-white text-[#2563EB] flex items-center justify-center shadow-2xs shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-bold text-[#1A1625] leading-tight">
                    {desigDepartmentsCount}
                  </p>
                  <p className="text-xs text-[#6B667D]">Departments</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
              <div className="flex flex-wrap items-end gap-3">
                <div className="w-full sm:w-44">
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1.5">
                    Department
                  </label>
                  <div className="relative">
                    <span className="w-6 h-6 rounded-full bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Palette className="w-3.5 h-3.5" />
                    </span>
                    <select
                      value={selectedDesigDepartment}
                      onChange={(e) => {
                        setSelectedDesigDepartment(e.target.value)
                        setSelectedDesigRole('All Roles')
                        setDesigPage(1)
                      }}
                      aria-label="Filter designations by department"
                      className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-10 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      {roleDepartments.map((deptName) => (
                        <option key={deptName} value={deptName}>
                          {deptName}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="w-full sm:w-40">
                  <label className="block text-[11px] font-semibold text-[#3D3850] mb-1.5">
                    Role
                  </label>
                  <div className="relative">
                    <Users className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={selectedDesigRole}
                      onChange={(e) => {
                        setSelectedDesigRole(e.target.value)
                        setDesigPage(1)
                      }}
                      aria-label="Filter designations by role"
                      className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="All Roles">All Roles</option>
                      {desigRoleOptions.map((roleName) => (
                        <option key={roleName} value={roleName}>
                          {roleName}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-wrap items-center justify-end gap-2.5">
                <div className="relative flex-1 min-w-[180px]">
                  <Search className="w-4 h-4 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={desigSearchQuery}
                    onChange={(e) => {
                      setDesigSearchQuery(e.target.value)
                      setDesigPage(1)
                    }}
                    placeholder="Search designations..."
                    className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#8E89A0] focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="relative">
                  <Filter className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={desigStatusFilter}
                    onChange={(e) => {
                      setDesigStatusFilter(
                        e.target.value as 'All' | 'Active' | 'Inactive'
                      )
                      setDesigPage(1)
                    }}
                    aria-label="Filter designations by status"
                    className="appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-xs font-medium text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Status: All</option>
                    <option value="Active">Status: Active</option>
                    <option value="Inactive">Status: Inactive</option>
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  type="button"
                  onClick={openAddDesigModal}
                  className="bg-[#5B50EC] hover:bg-[#4B40D8] text-white text-xs font-semibold px-4 py-2 rounded-lg flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Designation</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto custom-scrollbar border border-[#EFEDF7] rounded-xl">
              <table className="w-full min-w-[860px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#EFEDF7] bg-[#FAF9FD] text-[11px] font-semibold text-[#3D3850]">
                    <th className="py-3 px-4 w-12">#</th>
                    <th className="py-3 px-4">Designation Name</th>
                    <th className="py-3 px-4 text-center">Designation Code</th>
                    <th className="py-3 px-4 text-center">Department</th>
                    <th className="py-3 px-4 text-center">Role</th>
                    <th className="py-3 px-4 text-center">Employees</th>
                    <th className="py-3 px-4 text-center">Status</th>
                    <th className="py-3 px-4 text-center">Last Updated</th>
                    <th className="py-3 px-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1EFF8] text-xs">
                  {paginatedDesignations.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-[#6B667D]">
                        No designations found for {selectedDesigDepartment}.
                      </td>
                    </tr>
                  ) : (
                    paginatedDesignations.map((item, idx) => (
                      <tr key={item.id} className="hover:bg-[#FAF9FE] transition">
                        <td className="py-3 px-4 text-[#5C5870] font-medium">
                          {desigStartIndex + idx + 1}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5 font-semibold text-[#1A1625]">
                            {item.iconKey === 'palette' ? (
                              <Palette className="w-4 h-4 text-[#5B50EC] shrink-0" />
                            ) : item.iconKey === 'layers' ? (
                              <Layers className="w-4 h-4 text-[#7C3AED] shrink-0" />
                            ) : item.iconKey === 'monitor' ? (
                              <Monitor className="w-4 h-4 text-[#2563EB] shrink-0" />
                            ) : (
                              <Briefcase className="w-4 h-4 text-[#5B50EC] shrink-0" />
                            )}
                            <span>{item.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold">
                            {item.code}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center text-[#5C5870]">
                          {item.department}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                              item.role === 'Employee'
                                ? 'bg-[#FFF4EB] text-[#D97706]'
                                : 'bg-[#F3EEFF] text-[#5B50EC]'
                            }`}
                          >
                            <User className="w-3 h-3" />
                            {item.role}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className="inline-flex items-center gap-1 font-semibold text-[#1A1625]">
                            <Users className="w-3.5 h-3.5 text-[#7C7692]" />
                            {item.employees}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                              item.status === 'Active'
                                ? 'bg-[#DCFCE7] text-[#15803D]'
                                : 'bg-[#F3F4F6] text-[#4B5563]'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                item.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#6B7280]'
                              }`}
                            />
                            {item.status}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-center text-[#5C5870]">
                          {item.lastUpdated}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openViewDesigModal(item)}
                              aria-label={`View ${item.name}`}
                              className="w-7 h-7 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] transition cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditDesigModal(item)}
                              aria-label={`Edit ${item.name}`}
                              className="w-7 h-7 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5B50EC] hover:bg-[#F5F3FF] transition cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDesig(item.id)}
                              aria-label={`Delete ${item.name}`}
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
                Showing {filteredDesignations.length === 0 ? 0 : desigStartIndex + 1} -{' '}
                {Math.min(desigStartIndex + ITEMS_PER_PAGE, filteredDesignations.length)} of{' '}
                {filteredDesignations.length} designations
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safeDesigPage <= 1}
                  onClick={() => setDesigPage((p) => Math.max(1, p - 1))}
                  aria-label="Previous designations page"
                  className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalDesigPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setDesigPage(page)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      page === safeDesigPage
                        ? 'bg-[#5B50EC] text-white shadow-2xs'
                        : 'border border-[#E2DFF0] text-[#3D3850] hover:bg-[#F5F3FF]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  disabled={safeDesigPage >= totalDesigPages}
                  onClick={() => setDesigPage((p) => Math.min(totalDesigPages, p + 1))}
                  aria-label="Next designations page"
                  className="w-8 h-8 rounded-lg border border-[#E2DFF0] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}

        {activeTab === 'users' && (
          <UsersTabSection departmentNames={roleDepartments} />
        )}
      </div>

      {modalMode && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[88vh] overflow-y-auto custom-scrollbar p-4 sm:p-6 border border-[#EAE7F5]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#F1EFF8]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1A1625] leading-tight">
                    {modalMode === 'add'
                      ? 'Add Department'
                      : modalMode === 'edit'
                        ? 'Edit Department'
                        : 'Department Details'}
                  </h2>
                  <p className="text-xs text-[#6B667D] mt-0.5">
                    {modalMode === 'add'
                      ? 'Create a new department for your organization.'
                      : modalMode === 'edit'
                        ? 'Update department details for your organization.'
                        : 'View department information.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#6B667D] hover:bg-[#F5F3FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalMode === 'view' && selectedDepartment ? (
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Department Name</span>
                  <span className="font-semibold text-[#1A1625]">
                    {selectedDepartment.name}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Department Code</span>
                  <span className="font-semibold text-[#5B50EC]">
                    {selectedDepartment.code}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Employees</span>
                  <span className="font-semibold text-[#1A1625]">
                    {selectedDepartment.employees}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Status</span>
                  <span className="font-semibold text-[#15803D]">
                    {selectedDepartment.status}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#6B667D]">Last Updated</span>
                  <span className="font-medium text-[#1A1625]">
                    {selectedDepartment.lastUpdated}
                  </span>
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg bg-[#5B50EC] text-white font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveDepartment} className="mt-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Department Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="e.g., Human Resources"
                      className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2.5 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Department Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.code}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, code: e.target.value }))
                      }
                      placeholder="e.g., HR"
                      className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2.5 text-[#1A1625] placeholder:text-[#9A95AD] uppercase focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">Status</label>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={formState.status === 'Active'}
                      onClick={() =>
                        setFormState((prev) => ({
                          ...prev,
                          status: prev.status === 'Active' ? 'Inactive' : 'Active',
                        }))
                      }
                      className="border border-[#E2DFF0] rounded-lg px-3 py-2 flex items-center gap-2.5 bg-white shrink-0 cursor-pointer"
                    >
                      <span
                        className={`w-9 h-5 rounded-full p-0.5 transition flex items-center ${
                          formState.status === 'Active'
                            ? 'bg-[#5B50EC] justify-end'
                            : 'bg-[#D1D5DB] justify-start'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                      </span>
                      <span className="text-xs font-medium text-[#1A1625]">
                        {formState.status}
                      </span>
                    </button>

                    <div className="flex-1 bg-[#F8F7FC] border border-[#EAE7F5] rounded-lg px-3 py-2 flex items-start gap-2 text-[11px] text-[#5C5870] leading-snug">
                      <Info className="w-3.5 h-3.5 text-[#5B50EC] shrink-0 mt-0.5" />
                      <span>
                        Active departments can be assigned to roles, designations, and users.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    {modalMode === 'edit' ? (
                      <span>Save Changes</span>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Department</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {roleModalMode && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[88vh] overflow-y-auto custom-scrollbar p-4 sm:p-6 border border-[#EAE7F5]">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#F1EFF8]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1A1625] leading-tight">
                    {roleModalMode === 'add'
                      ? 'Add Role'
                      : roleModalMode === 'edit'
                        ? 'Edit Role'
                        : 'Role Details'}
                  </h2>
                  <p className="text-xs text-[#6B667D] mt-0.5">
                    {roleModalMode === 'add'
                      ? 'Create a new role for a department.'
                      : roleModalMode === 'edit'
                        ? 'Update role details for this department.'
                        : `Department: ${selectedRoleDepartment}`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeRoleModal}
                aria-label="Close role modal"
                className="p-1.5 rounded-lg text-[#6B667D] hover:bg-[#F5F3FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {roleModalMode === 'view' && selectedRole ? (
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Role Name</span>
                  <span className="font-semibold text-[#1A1625]">{selectedRole.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Role Code</span>
                  <span className="font-semibold text-[#5B50EC]">{selectedRole.code}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Designations</span>
                  <span className="font-semibold text-[#1A1625]">
                    {selectedRole.designations}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#F1EFF8]">
                  <span className="text-[#6B667D]">Employees</span>
                  <span className="font-semibold text-[#1A1625]">
                    {selectedRole.employees}
                  </span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-[#6B667D]">Status</span>
                  <span className="font-semibold text-[#15803D]">{selectedRole.status}</span>
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={closeRoleModal}
                    className="px-4 py-2 rounded-lg bg-[#5B50EC] text-white font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveRole} className="mt-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Department <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="w-6 h-6 rounded-full bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <Building2 className="w-3.5 h-3.5" />
                      </span>
                      <select
                        value={roleFormState.department}
                        onChange={(e) =>
                          setRoleFormState((prev) => ({
                            ...prev,
                            department: e.target.value,
                          }))
                        }
                        className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-10 pr-8 py-2.5 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        {roleDepartments.map((deptName) => (
                          <option key={deptName} value={deptName}>
                            {deptName}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Role Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={roleFormState.name}
                      onChange={(e) =>
                        setRoleFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Team Lead"
                      className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2.5 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Role Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={roleFormState.code}
                      onChange={(e) =>
                        setRoleFormState((prev) => ({ ...prev, code: e.target.value }))
                      }
                      placeholder="TL"
                      className="w-full border border-[#E2DFF0] rounded-lg px-3.5 py-2.5 text-[#1A1625] placeholder:text-[#9A95AD] uppercase focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">Status</label>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={roleFormState.status === 'Active'}
                      onClick={() =>
                        setRoleFormState((prev) => ({
                          ...prev,
                          status: prev.status === 'Active' ? 'Inactive' : 'Active',
                        }))
                      }
                      className="border border-[#E2DFF0] rounded-lg px-3 py-2 flex items-center gap-2.5 bg-white cursor-pointer"
                    >
                      <span
                        className={`w-9 h-5 rounded-full p-0.5 transition flex items-center ${
                          roleFormState.status === 'Active'
                            ? 'bg-[#5B50EC] justify-end'
                            : 'bg-[#D1D5DB] justify-start'
                        }`}
                      >
                        <span className="w-4 h-4 rounded-full bg-white shadow-xs" />
                      </span>
                      <span className="text-xs font-medium text-[#1A1625]">
                        {roleFormState.status}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="bg-[#F8F7FC] border border-[#EAE7F5] rounded-xl p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#4F4A63]">
                    <Info className="w-3.5 h-3.5 text-[#5B50EC] shrink-0" />
                    <span>Examples of roles:</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      { label: 'Manager', code: 'MGR' },
                      { label: 'Team Lead', code: 'TL' },
                      { label: 'Employee', code: 'EMP' },
                    ].map((example) => (
                      <button
                        key={example.label}
                        type="button"
                        onClick={() =>
                          setRoleFormState((prev) => ({
                            ...prev,
                            name: example.label,
                            code: example.code,
                          }))
                        }
                        className="px-3 py-1 rounded-full bg-white border border-[#E2DFF0] text-[11px] font-semibold text-[#5B50EC] hover:bg-[#F2ECFF] transition cursor-pointer"
                      >
                        {example.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeRoleModal}
                    className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    {roleModalMode === 'edit' ? (
                      <span>Save Changes</span>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Role</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {desigModalMode && (
        <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
          <div
            className={`bg-white rounded-2xl shadow-2xl w-full max-h-[88vh] overflow-y-auto custom-scrollbar p-4 sm:p-6 border border-[#EAE7F5] ${
              desigModalMode === 'view' ? 'max-w-xl' : 'max-w-lg'
            }`}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#F1EFF8]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1A1625] leading-tight">
                    {desigModalMode === 'add'
                      ? 'Add Designation'
                      : desigModalMode === 'edit'
                        ? 'Edit Designation'
                        : 'View Designation'}
                  </h2>
                  <p className="text-xs text-[#6B667D] mt-0.5">
                    {desigModalMode === 'add'
                      ? 'Create a new designation and link it to a department and role.'
                      : desigModalMode === 'edit'
                        ? 'Update designation details.'
                        : 'Designation details and mapping information.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDesigModal}
                aria-label="Close designation modal"
                className="p-1.5 rounded-lg text-[#6B667D] hover:bg-[#F5F3FF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {desigModalMode === 'view' && selectedDesignation ? (
              <div className="mt-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Briefcase className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Designation Name</span>
                      </span>
                      <span className="font-semibold text-[#1A1625]">
                        {selectedDesignation.name}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Tag className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Designation Code</span>
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold">
                        {selectedDesignation.code}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Network className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Department</span>
                      </span>
                      <span className="font-semibold text-[#1A1625]">
                        {selectedDesignation.department}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Users className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Linked Role</span>
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          selectedDesignation.role === 'Employee'
                            ? 'bg-[#FFF4EB] text-[#D97706]'
                            : 'bg-[#F3EEFF] text-[#5B50EC]'
                        }`}
                      >
                        <User className="w-3 h-3" />
                        {selectedDesignation.role}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 sm:border-l sm:border-[#F1EFF8] sm:pl-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            selectedDesignation.status === 'Active'
                              ? 'bg-[#16A34A]'
                              : 'bg-[#6B7280]'
                          }`}
                        />
                        <span>Status</span>
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                          selectedDesignation.status === 'Active'
                            ? 'bg-[#DCFCE7] text-[#15803D]'
                            : 'bg-[#F3F4F6] text-[#4B5563]'
                        }`}
                      >
                        {selectedDesignation.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Users className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Total Employees</span>
                      </span>
                      <span className="font-semibold text-[#1A1625]">
                        {selectedDesignation.employees}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Layers className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Created On</span>
                      </span>
                      <span className="font-medium text-[#1A1625]">
                        12 Nov 2026, 10:24 AM
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 text-[#6B667D]">
                        <Calendar className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Last Updated</span>
                      </span>
                      <span className="font-medium text-[#1A1625]">
                        {selectedDesignation.lastUpdated}, 03:18 PM
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 bg-[#F8F7FC] border border-[#EAE7F5] rounded-xl p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#1A1625]">
                      <Users className="w-3.5 h-3.5 text-[#5B50EC]" />
                      <span>Mapped Employees ({selectedDesignation.employees})</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        closeDesigModal()
                        handleTabChange('users')
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5B50EC] hover:underline cursor-pointer"
                    >
                      <span>View All</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="mt-2.5 flex items-center gap-2 flex-wrap">
                    {[
                      { initials: 'RS', cls: 'bg-[#E9E4FF] text-[#5B50EC]' },
                      { initials: 'AP', cls: 'bg-[#FEF3C7] text-[#D97706]' },
                      { initials: 'KM', cls: 'bg-[#F3F4F6] text-[#374151]' },
                      { initials: 'SD', cls: 'bg-[#FFEDD5] text-[#C2410C]' },
                      { initials: 'VR', cls: 'bg-[#E0E7FF] text-[#4338CA]' },
                      { initials: 'NJ', cls: 'bg-[#FCE7F3] text-[#BE185D]' },
                    ]
                      .slice(0, Math.max(1, Math.min(6, selectedDesignation.employees)))
                      .map((emp) => (
                        <span
                          key={emp.initials}
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${emp.cls}`}
                        >
                          {emp.initials}
                        </span>
                      ))}
                    {selectedDesignation.employees > 5 && (
                      <span className="text-[11px] font-semibold text-[#6B667D] ml-0.5">
                        +{Math.max(1, selectedDesignation.employees - 5)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeDesigModal}
                    className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditDesigModal(selectedDesignation)}
                    className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit Designation</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveDesig} className="mt-5 space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Department <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Layers className="w-3.5 h-3.5 text-[#5B50EC] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={desigFormState.department}
                        onChange={(e) =>
                          setDesigFormState((prev) => ({
                            ...prev,
                            department: e.target.value,
                          }))
                        }
                        className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2.5 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        {roleDepartments.map((deptName) => (
                          <option key={deptName} value={deptName}>
                            {deptName}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Role <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={desigFormState.role}
                        onChange={(e) =>
                          setDesigFormState((prev) => ({
                            ...prev,
                            role: e.target.value,
                          }))
                        }
                        className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2.5 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        {Array.from(
                          new Set(['Employee', 'Team Lead', 'Manager', ...desigRoleOptions])
                        ).map((roleName) => (
                          <option key={roleName} value={roleName}>
                            {roleName}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Designation Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={desigFormState.name}
                        onChange={(e) =>
                          setDesigFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="UI/UX Designer"
                        className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3.5 py-2.5 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Designation Code <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Tag className="w-3.5 h-3.5 text-[#5C5870] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={desigFormState.code}
                        onChange={(e) =>
                          setDesigFormState((prev) => ({ ...prev, code: e.target.value }))
                        }
                        placeholder="UXD"
                        className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3.5 py-2.5 text-[#1A1625] placeholder:text-[#9A95AD] uppercase focus:outline-none focus:border-[#5B50EC]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-[#1A1625] mb-1.5">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span
                        className={`w-2 h-2 rounded-full absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                          desigFormState.status === 'Active'
                            ? 'bg-[#16A34A]'
                            : 'bg-[#6B7280]'
                        }`}
                      />
                      <select
                        value={desigFormState.status}
                        onChange={(e) =>
                          setDesigFormState((prev) => ({
                            ...prev,
                            status: e.target.value as 'Active' | 'Inactive',
                          }))
                        }
                        className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2.5 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={closeDesigModal}
                    className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
                  >
                    {desigModalMode === 'edit' ? (
                      <span>Save Changes</span>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Designation</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function OrganizationSetupPage() {
  return (
    <Suspense fallback={null}>
      <OrganizationSetupContent />
    </Suspense>
  )
}
