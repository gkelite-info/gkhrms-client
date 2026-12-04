"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import {
  Clock,
  ArrowsClockwise,
  CheckCircle,
  MagnifyingGlass,
  User,
  UsersThree,
  Flag,
  Activity,
  FolderSimple,
  CaretDown,
  CaretLeft,
  CaretRight,
  Eye,
} from "phosphor-react"
import { WorkBagIcon } from "../../chairman/work-hub/components/WorkManagementView"
import {
  PmAssignedRoleType,
  PmWorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from "./pmWorkHubData"

interface PmAssignedWorkTabViewProps {
  items: PmWorkItem[]
  onStatusChange: (id: string, status: WorkItemStatus) => void
  onViewItem: (id: string) => void
}

type FilterDropdown = "assignedTo" | "priority" | "status" | "project" | null

const ITEMS_PER_PAGE = 6
const STATUS_OPTIONS: WorkItemStatus[] = [
  "In Progress",
  "Pending",
  "Completed",
]

function getAssignedToPill(type?: PmAssignedRoleType): {
  classes: string
  isGroup: boolean
} {
  switch (type) {
    case "Team Lead":
      return {
        classes: "bg-[#F3F1FE] text-[#5B50EC]",
        isGroup: true,
      }
    case "Team":
      return {
        classes: "bg-emerald-50 text-emerald-600",
        isGroup: true,
      }
    case "Individual":
      return {
        classes: "bg-sky-50 text-sky-600",
        isGroup: false,
      }
    case "Manager":
    default:
      return {
        classes: "bg-sky-50 text-sky-600",
        isGroup: false,
      }
  }
}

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
        pill: "bg-sky-50 text-sky-600 border-sky-200/70 hover:bg-sky-100/70",
        dot: "bg-sky-500",
      }
    case "Pending":
      return {
        pill: "bg-amber-50 text-amber-600 border-amber-200/70 hover:bg-amber-100/70",
        dot: "bg-amber-500",
      }
    case "Completed":
      return {
        pill: "bg-emerald-50 text-emerald-600 border-emerald-200/70 hover:bg-emerald-100/70",
        dot: "bg-emerald-500",
      }
  }
}

export default function PmAssignedWorkTabView({
  items,
  onStatusChange,
  onViewItem,
}: PmAssignedWorkTabViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [assignedToFilter, setAssignedToFilter] = useState<
    "All" | PmAssignedRoleType
  >("All")
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | WorkItemPriority
  >("All")
  const [statusFilter, setStatusFilter] = useState<"All" | WorkItemStatus>(
    "All"
  )
  const [projectFilter, setProjectFilter] = useState<string>("All")
  const [openDropdown, setOpenDropdown] = useState<FilterDropdown>(null)
  const [openRowStatusId, setOpenRowStatusId] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenDropdown(null)
        setOpenRowStatusId(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const projectOptions = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.title)))
    return ["All", ...unique]
  }, [items])

  const kpiStats = useMemo(() => {
    const total = items.length
    const pending = items.filter((item) => item.status === "Pending").length
    const inProgress = items.filter(
      (item) => item.status === "In Progress"
    ).length
    const completed = items.filter(
      (item) => item.status === "Completed"
    ).length
    return { total, pending, inProgress, completed }
  }, [items])

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return items.filter((item) => {
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.project.toLowerCase().includes(query)
      const matchesAssignedTo =
        assignedToFilter === "All" || item.assignedToType === assignedToFilter
      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter
      const matchesProject =
        projectFilter === "All" || item.title === projectFilter

      return (
        matchesQuery &&
        matchesAssignedTo &&
        matchesPriority &&
        matchesStatus &&
        matchesProject
      )
    })
  }, [
    items,
    searchQuery,
    assignedToFilter,
    priorityFilter,
    statusFilter,
    projectFilter,
  ])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / ITEMS_PER_PAGE)
  )
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  )

  const handleClearAll = () => {
    setSearchQuery("")
    setAssignedToFilter("All")
    setPriorityFilter("All")
    setStatusFilter("All")
    setProjectFilter("All")
    setCurrentPage(1)
  }

  return (
    <div ref={containerRef} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-gray-100 bg-gray-50/40 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <WorkBagIcon size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Total Assigned</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.total}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-amber-50/30 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-100/70 text-amber-500 flex items-center justify-center shrink-0">
            <Clock size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Pending</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.pending}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-[#F3F1FE]/35 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EAE6FD] text-[#5B50EC] flex items-center justify-center shrink-0">
            <ArrowsClockwise size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">In Progress</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.inProgress}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-emerald-50/35 p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Completed</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.completed}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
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
            placeholder="Search by project or work name..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50/40 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-[#5B50EC] transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "assignedTo" ? null : "assignedTo"
                )
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                assignedToFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <User size={14} weight="bold" />
              <span>
                {assignedToFilter === "All" ? "Assigned To" : assignedToFilter}
              </span>
              <CaretDown size={12} weight="bold" className="text-gray-400" />
            </button>

            {openDropdown === "assignedTo" && (
              <div className="absolute right-0 mt-1.5 w-40 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {(
                  ["All", "Manager", "Team Lead", "Team", "Individual"] as const
                ).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setAssignedToFilter(option)
                      setOpenDropdown(null)
                      setCurrentPage(1)
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      assignedToFilter === option
                        ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {option === "All" ? "All Roles" : option}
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                priorityFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Flag size={14} weight="bold" />
              <span>{priorityFilter === "All" ? "Priority" : priorityFilter}</span>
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
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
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
                {(["All", ...STATUS_OPTIONS] as const).map((option) => (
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

          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown((prev) =>
                  prev === "project" ? null : "project"
                )
              }
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                projectFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <FolderSimple size={14} weight="bold" />
              <span className="max-w-[110px] truncate">
                {projectFilter === "All" ? "Project" : projectFilter}
              </span>
              <CaretDown size={12} weight="bold" className="text-gray-400" />
            </button>

            {openDropdown === "project" && (
              <div className="absolute right-0 mt-1.5 w-52 max-h-60 overflow-y-auto rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {projectOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setProjectFilter(option)
                      setOpenDropdown(null)
                      setCurrentPage(1)
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium truncate transition-colors cursor-pointer ${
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
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-[#F8F8FD] text-[11px] font-semibold text-gray-500 uppercase tracking-wider">
                <th className="py-3 px-3 w-10">#</th>
                <th className="py-3 px-3">Project / Work Name</th>
                <th className="py-3 px-3">Assigned To</th>
                <th className="py-3 px-3">Start Date</th>
                <th className="py-3 px-3">Due Date</th>
                <th className="py-3 px-3">Priority</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {paginatedItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="py-10 text-center text-xs text-gray-500"
                  >
                    No assigned work items match your filters.
                  </td>
                </tr>
              ) : (
                paginatedItems.map((item, idx) => {
                  const rowNum = startIndex + idx + 1
                  const assignedPill = getAssignedToPill(item.assignedToType)
                  const statusStyle = getStatusPill(item.status)
                  const isRowStatusOpen = openRowStatusId === item.id

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3 px-3 font-medium text-gray-500">
                        {rowNum}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                            <FolderSimple size={16} weight="bold" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-gray-900 truncate">
                              {item.title}
                            </p>
                            <p className="text-[11px] text-gray-400 truncate">
                              {item.project}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap ${assignedPill.classes}`}
                        >
                          {assignedPill.isGroup ? (
                            <UsersThree size={12} weight="bold" />
                          ) : (
                            <User size={12} weight="bold" />
                          )}
                          <span>{item.assignedToType ?? "Manager"}</span>
                        </span>
                      </td>
                      <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                        {item.startDate}
                      </td>
                      <td className="py-3 px-3 text-gray-600 whitespace-nowrap">
                        {item.dueDate}
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${getPriorityPill(
                            item.priority
                          )}`}
                        >
                          {item.priority}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <div className="relative inline-block">
                          <button
                            type="button"
                            onClick={() =>
                              setOpenRowStatusId((prev) =>
                                prev === item.id ? null : item.id
                              )
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${statusStyle.pill}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}
                            />
                            <span>{item.status}</span>
                            <CaretDown size={11} weight="bold" />
                          </button>

                          {isRowStatusOpen && (
                            <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white border border-gray-100 shadow-lg py-1 z-20">
                              {STATUS_OPTIONS.map((option) => (
                                <button
                                  key={option}
                                  type="button"
                                  onClick={() => {
                                    onStatusChange(item.id, option)
                                    setOpenRowStatusId(null)
                                  }}
                                  className={`w-full text-left px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                    item.status === option
                                      ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                                      : "text-gray-700 hover:bg-gray-50"
                                  }`}
                                >
                                  {option}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <button
                          type="button"
                          onClick={() => onViewItem(item.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <Eye size={13} weight="bold" />
                          <span>View</span>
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
            {filteredItems.length === 0 ? 0 : startIndex + 1}–
            {Math.min(startIndex + ITEMS_PER_PAGE, filteredItems.length)}
          </span>{" "}
          of{" "}
          <span className="font-bold text-gray-900">
            {filteredItems.length}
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
