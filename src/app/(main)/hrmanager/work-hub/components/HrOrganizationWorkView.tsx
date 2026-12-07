"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  PresentationChart,
  Buildings,
  UsersThree,
  User,
  FolderSimple,
  CheckCircle,
  CaretDown,
  CaretLeft,
  CaretRight,
  Eye,
  ChartBar,
  Clock,
  HourglassMedium,
} from "phosphor-react"
import { WorkBagIcon } from "../../../chairman/work-hub/components/WorkManagementView"
import {
  INITIAL_ORG_WORK_EMPLOYEES,
  OrgWorkEmployee,
} from "../hrWorkHubData"
import HrEmployeeWorkHubDetailView from "./HrEmployeeWorkHubDetailView"

type OrgFilterDropdown =
  | "department"
  | "team"
  | "role"
  | "employee"
  | "project"
  | "status"
  | null

const ITEMS_PER_PAGE = 5

function EmployeeAvatar({
  src,
  name,
  initials,
  sizeClass = "w-9 h-9",
}: {
  src: string
  name: string
  initials: string
  sizeClass?: string
}) {
  const [imgError, setImgError] = useState(false)

  if (imgError) {
    return (
      <div
        className={`${sizeClass} rounded-full bg-[#F3F1FE] text-[#5B50EC] font-bold text-xs flex items-center justify-center shrink-0`}
      >
        {initials}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setImgError(true)}
      className={`${sizeClass} rounded-full object-cover shrink-0 border border-gray-100`}
    />
  )
}

export default function HrOrganizationWorkView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [employees] = useState<OrgWorkEmployee[]>(INITIAL_ORG_WORK_EMPLOYEES)
  const [departmentFilter, setDepartmentFilter] = useState<string>("All")
  const [teamFilter, setTeamFilter] = useState<string>("All")
  const [roleFilter, setRoleFilter] = useState<string>("All")
  const [employeeFilter, setEmployeeFilter] = useState<string>("All")
  const [projectFilter, setProjectFilter] = useState<string>("All")
  const [statusFilter, setStatusFilter] = useState<string>("All")
  const [openDropdown, setOpenDropdown] = useState<OrgFilterDropdown>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(
    INITIAL_ORG_WORK_EMPLOYEES[0].id
  )

  const containerRef = useRef<HTMLDivElement>(null)

  const updateQueryParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString())
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null) {
        params.delete(key)
      } else {
        params.set(key, value)
      }
    })
    const queryString = params.toString()
    const targetUrl = queryString ? `${pathname}?${queryString}` : pathname
    window.history.replaceState(null, "", targetUrl)
    router.replace(targetUrl, { scroll: false })
  }

  const employeeQueryParam = searchParams.get("employee")
  const empSubTabParam = searchParams.get("empSubTab")
  const activeEmpSubTab: "My Work" | "Assigned Work" =
    empSubTabParam === "assigned-work" ? "Assigned Work" : "My Work"

  const viewingWorkHubEmployee = useMemo(() => {
    if (!employeeQueryParam) return null
    return (
      employees.find(
        (e) =>
          e.employeeId === employeeQueryParam || e.id === employeeQueryParam
      ) ?? null
    )
  }, [employeeQueryParam, employees])

  const openEmployeeWorkHub = (emp: OrgWorkEmployee) => {
    setSelectedEmployeeId(emp.id)
    updateQueryParams({
      scope: "organization",
      employee: emp.employeeId,
      empSubTab: "my-work",
    })
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const filterOptions = useMemo(() => {
    const departments = [
      "All",
      ...Array.from(new Set(employees.map((e) => e.department))),
    ]
    const teams = ["All", ...Array.from(new Set(employees.map((e) => e.team)))]
    const roles = ["All", ...Array.from(new Set(employees.map((e) => e.role)))]
    const employeeNames = [
      "All",
      ...Array.from(new Set(employees.map((e) => e.name))),
    ]
    const projects = [
      "All",
      ...Array.from(new Set(employees.flatMap((e) => e.projects))),
    ]
    const statuses = ["All", "Active", "On Leave"]
    return { departments, teams, roles, employeeNames, projects, statuses }
  }, [employees])

  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      const matchesDept =
        departmentFilter === "All" || emp.department === departmentFilter
      const matchesTeam = teamFilter === "All" || emp.team === teamFilter
      const matchesRole = roleFilter === "All" || emp.role === roleFilter
      const matchesEmp =
        employeeFilter === "All" || emp.name === employeeFilter
      const matchesProject =
        projectFilter === "All" || emp.projects.includes(projectFilter)
      const matchesStatus =
        statusFilter === "All" || emp.employeeStatus === statusFilter

      return (
        matchesDept &&
        matchesTeam &&
        matchesRole &&
        matchesEmp &&
        matchesProject &&
        matchesStatus
      )
    })
  }, [
    employees,
    departmentFilter,
    teamFilter,
    roleFilter,
    employeeFilter,
    projectFilter,
    statusFilter,
  ])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredEmployees.length / ITEMS_PER_PAGE)
  )
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedEmployees = filteredEmployees.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  const selectedEmployee = useMemo(() => {
    const found = filteredEmployees.find((e) => e.id === selectedEmployeeId)
    return found ?? filteredEmployees[0] ?? employees[0]
  }, [filteredEmployees, selectedEmployeeId, employees])

  const filterConfigs: {
    key: Exclude<OrgFilterDropdown, null>
    label: string
    value: string
    defaultText: string
    options: string[]
    onChange: (val: string) => void
    icon: React.ReactNode
  }[] = [
    {
      key: "department",
      label: "Department",
      value: departmentFilter,
      defaultText: "All Dept",
      options: filterOptions.departments,
      onChange: (val) => {
        setDepartmentFilter(val)
        setCurrentPage(1)
      },
      icon: <Buildings size={13} weight="bold" className="text-gray-500" />,
    },
    {
      key: "team",
      label: "Team",
      value: teamFilter,
      defaultText: "All Teams",
      options: filterOptions.teams,
      onChange: (val) => {
        setTeamFilter(val)
        setCurrentPage(1)
      },
      icon: <UsersThree size={13} weight="bold" className="text-gray-500" />,
    },
    {
      key: "role",
      label: "Role",
      value: roleFilter,
      defaultText: "All Roles",
      options: filterOptions.roles,
      onChange: (val) => {
        setRoleFilter(val)
        setCurrentPage(1)
      },
      icon: <User size={13} weight="bold" className="text-gray-500" />,
    },
    {
      key: "employee",
      label: "Employee",
      value: employeeFilter,
      defaultText: "All Employees",
      options: filterOptions.employeeNames,
      onChange: (val) => {
        setEmployeeFilter(val)
        setCurrentPage(1)
      },
      icon: <User size={13} weight="bold" className="text-gray-500" />,
    },
    {
      key: "project",
      label: "Project",
      value: projectFilter,
      defaultText: "All Projects",
      options: filterOptions.projects,
      onChange: (val) => {
        setProjectFilter(val)
        setCurrentPage(1)
      },
      icon: <FolderSimple size={13} weight="bold" className="text-gray-500" />,
    },
    {
      key: "status",
      label: "Status",
      value: statusFilter,
      defaultText: "All Status",
      options: filterOptions.statuses,
      onChange: (val) => {
        setStatusFilter(val)
        setCurrentPage(1)
      },
      icon: <CheckCircle size={13} weight="bold" className="text-gray-500" />,
    },
  ]

  if (viewingWorkHubEmployee) {
    return (
      <HrEmployeeWorkHubDetailView
        employee={viewingWorkHubEmployee}
        activeSubTab={activeEmpSubTab}
        onSubTabChange={(subTab) =>
          updateQueryParams({
            empSubTab:
              subTab === "Assigned Work" ? "assigned-work" : "my-work",
          })
        }
        onBack={() =>
          updateQueryParams({ employee: null, empSubTab: null })
        }
      />
    )
  }

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_310px] gap-5 items-start"
    >
      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs space-y-5 min-w-0">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <PresentationChart size={22} weight="bold" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
              Organization Work
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Filter and select an employee to view their work hub and progress.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {filterConfigs.map((filter) => (
            <div key={filter.key} className="relative space-y-1">
              <p className="text-[11px] font-medium text-gray-400">
                {filter.label}
              </p>
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === filter.key ? null : filter.key
                  )
                }
                className={`w-full flex items-center justify-between gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                  filter.value !== "All"
                    ? "border-[#5B50EC]/40 bg-[#F3F1FE]/50 text-[#5B50EC]"
                    : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span className="shrink-0">{filter.icon}</span>
                  <span className="truncate">
                    {filter.value === "All" ? filter.defaultText : filter.value}
                  </span>
                </span>
                <CaretDown
                  size={11}
                  weight="bold"
                  className="text-gray-400 shrink-0"
                />
              </button>

              {openDropdown === filter.key && (
                <div className="absolute left-0 mt-1 w-44 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-30 max-h-52 overflow-y-auto">
                  {filter.options.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => {
                        filter.onChange(option)
                        setOpenDropdown(null)
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        filter.value === option
                          ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {option === "All" ? filter.defaultText : option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
            <UsersThree size={16} weight="bold" className="text-[#5B50EC]" />
            <span>Employees ({filteredEmployees.length})</span>
          </div>

          <div className="rounded-2xl border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 bg-[#F8F8FD] text-[11px] font-semibold text-gray-500">
                    <th className="py-3 px-3">Employee</th>
                    <th className="py-3 px-3">Role</th>
                    <th className="py-3 px-3">Team</th>
                    <th className="py-3 px-3">Reporting To</th>
                    <th className="py-3 px-2.5 text-center">Total Work</th>
                    <th className="py-3 px-2.5 text-center">Pending</th>
                    <th className="py-3 px-2.5 text-center">In Progress</th>
                    <th className="py-3 px-2.5 text-center">Completed</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {paginatedEmployees.length === 0 ? (
                    <tr>
                      <td
                        colSpan={9}
                        className="py-10 text-center text-xs text-gray-500"
                      >
                        No employees match the selected filters.
                      </td>
                    </tr>
                  ) : (
                    paginatedEmployees.map((emp) => {
                      const isSelected = selectedEmployee?.id === emp.id
                      return (
                        <tr
                          key={emp.id}
                          onClick={() => setSelectedEmployeeId(emp.id)}
                          className={`transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#F3F1FE]/45"
                              : "hover:bg-gray-50/60"
                          }`}
                        >
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2.5">
                              <EmployeeAvatar
                                src={emp.avatar}
                                name={emp.name}
                                initials={emp.initials}
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-gray-900 whitespace-nowrap">
                                  {emp.name}
                                </p>
                                <p className="text-[10px] text-gray-400 font-medium">
                                  {emp.employeeId}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold whitespace-nowrap">
                              {emp.role}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-gray-700 font-medium whitespace-nowrap">
                            {emp.team}
                          </td>
                          <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                            {emp.reportingTo}
                          </td>
                          <td className="py-3 px-2.5 text-center font-bold text-gray-900">
                            {emp.totalWork}
                          </td>
                          <td className="py-3 px-2.5 text-center">
                            <span className="inline-flex items-center justify-center min-w-[26px] px-2 py-0.5 rounded-md bg-amber-50 text-amber-600 font-semibold text-[11px]">
                              {emp.pending}
                            </span>
                          </td>
                          <td className="py-3 px-2.5 text-center">
                            <span className="inline-flex items-center justify-center min-w-[26px] px-2 py-0.5 rounded-md bg-sky-50 text-sky-600 font-semibold text-[11px]">
                              {emp.inProgress}
                            </span>
                          </td>
                          <td className="py-3 px-2.5 text-center">
                            <span className="inline-flex items-center justify-center min-w-[26px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-600 font-semibold text-[11px]">
                              {emp.completed}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                openEmployeeWorkHub(emp)
                              }}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                            >
                              <Eye size={13} weight="bold" />
                              <span>View Work Hub</span>
                            </button>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-gray-500">
              Showing{" "}
              <span className="font-bold text-gray-900">
                {filteredEmployees.length === 0 ? 0 : startIndex + 1}–
                {Math.min(
                  startIndex + ITEMS_PER_PAGE,
                  filteredEmployees.length
                )}
              </span>{" "}
              of{" "}
              <span className="font-bold text-gray-900">
                {filteredEmployees.length}
              </span>{" "}
              employees
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                aria-label="Previous page"
                className="w-8 h-8 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <CaretLeft size={14} weight="bold" />
              </button>

              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      safePage === page
                        ? "bg-[#5B50EC] text-white shadow-xs"
                        : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                aria-label="Next page"
                className="w-8 h-8 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
              >
                <CaretRight size={14} weight="bold" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {selectedEmployee && (
        <div className="bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs space-y-5">
          <h3 className="text-sm font-bold text-gray-900">Selected Employee</h3>

          <div className="rounded-2xl bg-[#F8F8FD] border border-gray-100 p-3.5 flex items-center gap-3">
            <EmployeeAvatar
              src={selectedEmployee.avatar}
              name={selectedEmployee.name}
              initials={selectedEmployee.initials}
              sizeClass="w-11 h-11"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-gray-900 truncate">
                {selectedEmployee.name}
              </p>
              <p className="text-[11px] text-gray-400 font-medium">
                {selectedEmployee.employeeId}
              </p>
              <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-lg bg-[#F3F1FE] text-[#5B50EC] text-[10px] font-semibold">
                {selectedEmployee.role}
              </span>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-gray-400 font-medium">
                <Buildings size={14} weight="bold" />
                <span>Department</span>
              </span>
              <span className="font-bold text-gray-900">
                {selectedEmployee.department}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-gray-400 font-medium">
                <UsersThree size={14} weight="bold" />
                <span>Team</span>
              </span>
              <span className="font-bold text-gray-900">
                {selectedEmployee.team}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-gray-400 font-medium">
                <User size={14} weight="bold" />
                <span>Reporting To</span>
              </span>
              <span className="font-bold text-gray-900">
                {selectedEmployee.reportingTo}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-gray-400 font-medium">
                <FolderSimple size={14} weight="bold" />
                <span>Project(s)</span>
              </span>
              <span className="font-bold text-gray-900">
                {selectedEmployee.projects.length} Projects
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-gray-400 font-medium">
                <CheckCircle size={14} weight="bold" />
                <span>Status</span>
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
                {selectedEmployee.employeeStatus}
              </span>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
              <ChartBar size={15} weight="bold" className="text-[#5B50EC]" />
              <span>Work Summary</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-[#F3F1FE]/70 p-3 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-white text-[#5B50EC] flex items-center justify-center shadow-2xs">
                  <WorkBagIcon size={15} />
                </div>
                <p className="text-lg font-bold text-gray-900 leading-none">
                  {selectedEmployee.totalWork}
                </p>
                <p className="text-[11px] text-gray-500 font-medium">
                  Total Work
                </p>
              </div>

              <div className="rounded-2xl bg-amber-50/80 p-3 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-amber-100/80 text-amber-500 flex items-center justify-center">
                  <Clock size={15} weight="bold" />
                </div>
                <p className="text-lg font-bold text-gray-900 leading-none">
                  {selectedEmployee.pending}
                </p>
                <p className="text-[11px] text-gray-500 font-medium">Pending</p>
              </div>

              <div className="rounded-2xl bg-sky-50/80 p-3 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-sky-100/80 text-sky-600 flex items-center justify-center">
                  <HourglassMedium size={15} weight="bold" />
                </div>
                <p className="text-lg font-bold text-gray-900 leading-none">
                  {selectedEmployee.inProgress}
                </p>
                <p className="text-[11px] text-gray-500 font-medium">
                  In Progress
                </p>
              </div>

              <div className="rounded-2xl bg-emerald-50/80 p-3 space-y-1.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-100/80 text-emerald-600 flex items-center justify-center">
                  <CheckCircle size={15} weight="bold" />
                </div>
                <p className="text-lg font-bold text-gray-900 leading-none">
                  {selectedEmployee.completed}
                </p>
                <p className="text-[11px] text-gray-500 font-medium">
                  Completed
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openEmployeeWorkHub(selectedEmployee)}
            className="w-full py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4b41d4] text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            <Eye size={15} weight="bold" />
            <span>View Work Hub</span>
          </button>
        </div>
      )}
    </div>
  )
}
