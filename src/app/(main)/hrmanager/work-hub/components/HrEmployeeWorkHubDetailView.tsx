"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import {
  CaretLeft,
  CaretRight,
  CaretDown,
  Clock,
  HourglassMedium,
  CheckCircle,
  TextAlignLeft,
  User,
  Info,
  MagnifyingGlass,
  FolderSimple,
  Flag,
  Activity,
  FileText,
} from "phosphor-react"
import { WorkBagIcon } from "../../../chairman/work-hub/components/WorkManagementView"
import {
  OrgWorkEmployee,
  OrgWorkTask,
  WorkItemPriority,
  WorkItemStatus,
} from "../hrWorkHubData"

interface HrEmployeeWorkHubDetailViewProps {
  employee: OrgWorkEmployee
  activeSubTab?: DetailSubTab
  onSubTabChange?: (subTab: DetailSubTab) => void
  onBack: () => void
}

type DetailSubTab = "My Work" | "Assigned Work"
type FilterDropdown = "project" | "priority" | "status" | null

const ITEMS_PER_PAGE = 6

function getPriorityPill(priority: WorkItemPriority): string {
  switch (priority) {
    case "High":
      return "bg-rose-50 text-rose-600"
    case "Medium":
      return "bg-amber-50 text-amber-600"
    case "Low":
      return "bg-[#F3F1FE] text-[#5B50EC]"
  }
}

function getStatusPill(status: WorkItemStatus): {
  pill: string
  dot: string
} {
  switch (status) {
    case "In Progress":
      return {
        pill: "bg-sky-50 text-sky-600",
        dot: "bg-sky-500",
      }
    case "Pending":
      return {
        pill: "bg-amber-50 text-amber-600",
        dot: "bg-amber-500",
      }
    case "Completed":
      return {
        pill: "bg-emerald-50 text-emerald-600",
        dot: "bg-emerald-500",
      }
  }
}

function EmployeeAvatar({
  src,
  name,
  initials,
}: {
  src: string
  name: string
  initials: string
}) {
  const [imgError, setImgError] = useState(false)

  if (imgError) {
    return (
      <div className="w-12 h-12 rounded-full bg-[#F3F1FE] text-[#5B50EC] font-bold text-sm flex items-center justify-center shrink-0">
        {initials}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setImgError(true)}
      className="w-12 h-12 rounded-full object-cover shrink-0 border border-gray-100"
    />
  )
}

export default function HrEmployeeWorkHubDetailView({
  employee,
  activeSubTab: controlledSubTab,
  onSubTabChange,
  onBack,
}: HrEmployeeWorkHubDetailViewProps) {
  const [internalSubTab, setInternalSubTab] = useState<DetailSubTab>("My Work")
  const activeSubTab = controlledSubTab ?? internalSubTab
  const handleSubTabChange = (nextTab: DetailSubTab) => {
    if (onSubTabChange) {
      onSubTabChange(nextTab)
    } else {
      setInternalSubTab(nextTab)
    }
  }
  const [searchQuery, setSearchQuery] = useState("")
  const [projectFilter, setProjectFilter] = useState<string>("All")
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | WorkItemPriority
  >("All")
  const [statusFilter, setStatusFilter] = useState<"All" | WorkItemStatus>(
    "All"
  )
  const [openDropdown, setOpenDropdown] = useState<FilterDropdown>(null)
  const [currentPage, setCurrentPage] = useState(1)

  const containerRef = useRef<HTMLDivElement>(null)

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

  const scopedTasks: OrgWorkTask[] = useMemo(() => {
    return employee.tasks.filter((task) => {
      const type = task.workType ?? "My Work"
      return type === activeSubTab
    })
  }, [employee.tasks, activeSubTab])

  const projectOptions = useMemo(() => {
    const unique = Array.from(new Set(scopedTasks.map((t) => t.project)))
    return ["All", ...unique]
  }, [scopedTasks])

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return scopedTasks.filter((task) => {
      const matchesQuery =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.project.toLowerCase().includes(query) ||
        (task.description ?? "").toLowerCase().includes(query)
      const matchesProject =
        projectFilter === "All" || task.project === projectFilter
      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter
      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter

      return (
        matchesQuery &&
        matchesProject &&
        matchesPriority &&
        matchesStatus
      )
    })
  }, [scopedTasks, searchQuery, projectFilter, priorityFilter, statusFilter])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTasks.length / ITEMS_PER_PAGE)
  )
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedTasks = filteredTasks.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  const handleClearAll = () => {
    setSearchQuery("")
    setProjectFilter("All")
    setPriorityFilter("All")
    setStatusFilter("All")
    setCurrentPage(1)
  }

  return (
    <div
      ref={containerRef}
      className="w-full bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 shadow-2xs space-y-5"
    >
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F1FE] text-[#5B50EC] hover:bg-[#EAE6FD] text-xs font-semibold transition-colors cursor-pointer"
        >
          <CaretLeft size={13} weight="bold" />
          <span>Organization Work / {employee.name}</span>
        </button>
      </div>

      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
          <WorkBagIcon size={22} />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
            Employee Work Hub
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Monitor the selected employee&apos;s work and delegated tasks.
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-[#F8F8FD] border border-gray-100 px-4 sm:px-5 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-center">
        <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-1">
          <EmployeeAvatar
            src={employee.avatar}
            name={employee.name}
            initials={employee.initials}
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">
              {employee.name}
            </p>
            <p className="text-[11px] text-gray-400 font-medium">
              {employee.employeeId}
            </p>
          </div>
        </div>

        <div>
          <p className="text-[11px] text-gray-400 font-medium">Role</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">
            {employee.role}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-gray-400 font-medium">Department</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">
            {employee.department}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-gray-400 font-medium">Team</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">
            {employee.team}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-gray-400 font-medium">Reporting To</p>
          <p className="text-xs font-bold text-gray-900 mt-0.5">
            {employee.reportingTo}
          </p>
        </div>

        <div>
          <p className="text-[11px] text-gray-400 font-medium">Status</p>
          <span className="mt-0.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>{employee.employeeStatus}</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-gray-100 bg-[#F3F1FE]/35 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EAE6FD] text-[#5B50EC] flex items-center justify-center shrink-0">
            <WorkBagIcon size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Total Work</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {employee.totalWork}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-amber-50/40 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-100/70 text-amber-500 flex items-center justify-center shrink-0">
            <Clock size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Pending</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {employee.pending}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-[#F3F1FE]/35 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EAE6FD] text-[#5B50EC] flex items-center justify-center shrink-0">
            <HourglassMedium size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">In Progress</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {employee.inProgress}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-emerald-50/40 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Completed</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {employee.completed}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              handleSubTabChange("My Work")
              setProjectFilter("All")
              setCurrentPage(1)
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeSubTab === "My Work"
                ? "bg-[#5B50EC] text-white shadow-xs"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <TextAlignLeft size={15} weight="bold" />
            <span>My Work</span>
          </button>

          <button
            type="button"
            onClick={() => {
              handleSubTabChange("Assigned Work")
              setProjectFilter("All")
              setCurrentPage(1)
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeSubTab === "Assigned Work"
                ? "bg-[#5B50EC] text-white shadow-xs"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <User size={15} weight="bold" />
            <span>Assigned Work</span>
          </button>
        </div>

        <div className="flex-1 rounded-xl border border-gray-100 bg-gray-50/70 px-3.5 py-2 text-xs text-gray-500 flex items-center gap-2">
          <Info size={15} weight="bold" className="text-gray-400 shrink-0" />
          <span>
            My Work shows tasks received by this employee. Assigned Work shows
            tasks delegated by this employee.
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlass
            size={16}
            weight="bold"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value)
              setCurrentPage(1)
            }}
            placeholder="Search work by title, project, or keyword..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50/40 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-[#5B50EC] transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "project" ? null : "project"
                )
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                projectFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <FolderSimple size={14} weight="bold" />
              <span>{projectFilter === "All" ? "Project" : projectFilter}</span>
              <CaretDown size={12} weight="bold" className="text-gray-400" />
            </button>

            {openDropdown === "project" && (
              <div className="absolute right-0 mt-1.5 w-44 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {projectOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setProjectFilter(option)
                      setOpenDropdown(null)
                      setCurrentPage(1)
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      projectFilter === option
                        ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {option === "All" ? "All Projects" : option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "priority" ? null : "priority"
                )
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                priorityFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Flag size={14} weight="bold" />
              <span>
                {priorityFilter === "All" ? "Priority" : priorityFilter}
              </span>
              <CaretDown size={12} weight="bold" className="text-gray-400" />
            </button>

            {openDropdown === "priority" && (
              <div className="absolute right-0 mt-1.5 w-36 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {(["All", "High", "Medium", "Low"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setPriorityFilter(option)
                      setOpenDropdown(null)
                      setCurrentPage(1)
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      priorityFilter === option
                        ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {option === "All" ? "All Priority" : option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) => (prev === "status" ? null : "status"))
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Activity size={14} weight="bold" />
              <span>{statusFilter === "All" ? "Status" : statusFilter}</span>
              <CaretDown size={12} weight="bold" className="text-gray-400" />
            </button>

            {openDropdown === "status" && (
              <div className="absolute right-0 mt-1.5 w-40 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {(
                  ["All", "Pending", "In Progress", "Completed"] as const
                ).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setStatusFilter(option)
                      setOpenDropdown(null)
                      setCurrentPage(1)
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      statusFilter === option
                        ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {option === "All" ? "All Status" : option}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleClearAll}
            className="px-2 py-1.5 text-xs font-semibold text-[#5B50EC] hover:text-[#4b41d4] hover:underline transition-colors cursor-pointer"
          >
            Clear All
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-[#F8F8FD] text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                <th className="py-3 px-3 w-10">#</th>
                <th className="py-3 px-3">Work Title</th>
                <th className="py-3 px-3">Project</th>
                <th className="py-3 px-3">
                  {activeSubTab === "My Work" ? "Assigned By" : "Assigned To"}
                </th>
                <th className="py-3 px-3">Due Date</th>
                <th className="py-3 px-3">Priority</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {paginatedTasks.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-xs text-gray-500"
                  >
                    No tasks match your filters.
                  </td>
                </tr>
              ) : (
                paginatedTasks.map((task, idx) => {
                  const rowNum = startIndex + idx + 1
                  const statusStyle = getStatusPill(task.status)
                  return (
                    <tr
                      key={task.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3 px-3 font-medium text-gray-500">
                        {rowNum}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                            <FileText size={16} weight="bold" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-gray-900 truncate">
                              {task.title}
                            </p>
                            {task.description && (
                              <p className="text-[11px] text-gray-400 truncate">
                                {task.description}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 font-medium text-gray-700 whitespace-nowrap">
                        {task.project}
                      </td>
                      <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                        {activeSubTab === "My Work"
                          ? task.assignedBy ?? employee.reportingTo
                          : task.assignedTo ?? "Team Member"}
                      </td>
                      <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                        {task.dueDate}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${getPriorityPill(
                            task.priority
                          )}`}
                        >
                          {task.priority}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${statusStyle.pill}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}
                          />
                          <span>{task.status}</span>
                        </span>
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
            {filteredTasks.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredTasks.length)}
          </span>{" "}
          of{" "}
          <span className="font-bold text-gray-900">
            {filteredTasks.length}
          </span>{" "}
          items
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
  )
}
