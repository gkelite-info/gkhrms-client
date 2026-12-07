"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  Stack,
  Table,
  FolderSimplePlus,
  UsersThree,
  TextAlignLeft,
  ArrowsLeftRight,
  Clock,
  HourglassMedium,
  CheckCircle,
  MagnifyingGlass,
  User,
  Flag,
  Activity,
  CaretDown,
  CaretLeft,
  CaretRight,
  FolderSimple,
  Eye,
  Robot,
  ArrowsOutLineHorizontal,
} from "phosphor-react"
import { WorkBagIcon } from "../../../chairman/work-hub/components/WorkManagementView"
import WorkSplitView from "../../../chairman/work-hub/components/WorkSplitView"
import PmCreateProjectView from "../../../productmanager/workhub/PmCreateProjectView"
import PmCreateTeamView, {
  PmTeamSubTab,
} from "../../../productmanager/workhub/PmCreateTeamView"
import {
  HrWorkItem,
  INITIAL_HR_ASSIGNED_WORK_ITEMS,
  INITIAL_HR_MY_WORK_ITEMS,
  WorkItemPriority,
  WorkItemStatus,
} from "../hrWorkHubData"
import HrMyWorkDetailModal from "./HrMyWorkDetailModal"
import HrAssignedWorkTabView from "./HrAssignedWorkTabView"
import HrAssignedWorkDetailModal from "./HrAssignedWorkDetailModal"
import HrOrganizationWorkView from "./HrOrganizationWorkView"

type ScopeTab = "My HR Work" | "Organization Work"
type MainTab = "Work Management" | "Create Project" | "Create Team"
type SubTab = "My Work" | "Assigned Work"
type CreateProjectSubTab = "AI Project Assistant" | "Work Split"
type FilterDropdown = "assignedBy" | "priority" | "status" | null

const ITEMS_PER_PAGE = 6
const STATUS_OPTIONS: WorkItemStatus[] = [
  "In Progress",
  "Pending",
  "Completed",
]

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

export default function HrManagerWorkHubView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const rawScope = searchParams.get("scope")
  const activeScopeTab: ScopeTab =
    rawScope === "organization" ? "Organization Work" : "My HR Work"

  const rawTab = searchParams.get("tab")
  const activeMainTab: MainTab =
    rawTab === "create-project"
      ? "Create Project"
      : rawTab === "create-team"
      ? "Create Team"
      : "Work Management"

  const rawSubTab = searchParams.get("subTab")
  const activeSubTab: SubTab =
    rawSubTab === "assigned-work" ? "Assigned Work" : "My Work"

  const activeCreateProjectSubTab: CreateProjectSubTab =
    rawSubTab === "work-split" ? "Work Split" : "AI Project Assistant"

  const activeCreateTeamSubTab: PmTeamSubTab =
    rawSubTab === "my-structures"
      ? "My Team Structures"
      : "Create Team Structure"

  const selectedItemId = searchParams.get("view")

  const [myWorkItems, setMyWorkItems] = useState<HrWorkItem[]>(
    INITIAL_HR_MY_WORK_ITEMS
  )
  const [assignedWorkItems, setAssignedWorkItems] = useState<HrWorkItem[]>(
    INITIAL_HR_ASSIGNED_WORK_ITEMS
  )

  const [searchQuery, setSearchQuery] = useState("")
  const [assignedByFilter, setAssignedByFilter] = useState<string>("All")
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | WorkItemPriority
  >("All")
  const [statusFilter, setStatusFilter] = useState<"All" | WorkItemStatus>(
    "All"
  )
  const [openDropdown, setOpenDropdown] = useState<FilterDropdown>(null)
  const [openRowStatusId, setOpenRowStatusId] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)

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

  const handleScopeTabChange = (scope: ScopeTab) => {
    if (scope === "Organization Work") {
      updateQueryParams({
        scope: "organization",
        tab: null,
        subTab: null,
        view: null,
        employee: null,
        empSubTab: null,
      })
    } else {
      updateQueryParams({
        scope: null,
        tab: "work-management",
        subTab: "my-work",
        view: null,
        employee: null,
        empSubTab: null,
      })
    }
  }

  const handleMainTabChange = (tab: MainTab) => {
    if (tab === "Create Project") {
      updateQueryParams({
        scope: null,
        tab: "create-project",
        subTab: null,
        view: null,
      })
    } else if (tab === "Create Team") {
      updateQueryParams({
        scope: null,
        tab: "create-team",
        subTab: null,
        view: null,
      })
    } else {
      updateQueryParams({
        scope: null,
        tab: "work-management",
        subTab: "my-work",
        view: null,
      })
    }
  }

  const handleSubTabChange = (subTab: SubTab) => {
    updateQueryParams({
      tab: "work-management",
      subTab: subTab === "Assigned Work" ? "assigned-work" : "my-work",
      view: null,
    })
  }

  const handleCreateProjectSubTabChange = (subTab: CreateProjectSubTab) => {
    updateQueryParams({
      tab: "create-project",
      subTab: subTab === "Work Split" ? "work-split" : null,
      view: null,
    })
  }

  const handleCreateTeamSubTabChange = (subTab: PmTeamSubTab) => {
    updateQueryParams({
      tab: "create-team",
      subTab: subTab === "My Team Structures" ? "my-structures" : null,
      view: null,
    })
  }

  const assignedByOptions = useMemo(() => {
    const names = Array.from(
      new Set(
        myWorkItems
          .map((item) => item.assignedBy)
          .filter((name): name is string => Boolean(name))
      )
    )
    return ["All", ...names]
  }, [myWorkItems])

  const kpiStats = useMemo(() => {
    const total = myWorkItems.length
    const pending = myWorkItems.filter((item) => item.status === "Pending").length
    const inProgress = myWorkItems.filter(
      (item) => item.status === "In Progress"
    ).length
    const completed = myWorkItems.filter(
      (item) => item.status === "Completed"
    ).length
    return { total, pending, inProgress, completed }
  }, [myWorkItems])

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return myWorkItems.filter((item) => {
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      const matchesAssignedBy =
        assignedByFilter === "All" || item.assignedBy === assignedByFilter
      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter

      return (
        matchesQuery &&
        matchesAssignedBy &&
        matchesPriority &&
        matchesStatus
      )
    })
  }, [
    myWorkItems,
    searchQuery,
    assignedByFilter,
    priorityFilter,
    statusFilter,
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

  const selectedMyWorkItem = useMemo(
    () =>
      activeSubTab === "My Work" && selectedItemId
        ? myWorkItems.find((item) => item.id === selectedItemId) ?? null
        : null,
    [activeSubTab, myWorkItems, selectedItemId]
  )

  const selectedAssignedWorkItem = useMemo(
    () =>
      (activeSubTab === "Assigned Work" ||
        activeScopeTab === "Organization Work") &&
      selectedItemId
        ? assignedWorkItems.find((item) => item.id === selectedItemId) ?? null
        : null,
    [activeSubTab, activeScopeTab, assignedWorkItems, selectedItemId]
  )

  const handleMyWorkStatusUpdate = (id: string, nextStatus: WorkItemStatus) => {
    setMyWorkItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    )
    setOpenRowStatusId(null)
  }

  const handleAssignedWorkStatusUpdate = (
    id: string,
    nextStatus: WorkItemStatus
  ) => {
    setAssignedWorkItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )
    )
  }

  const handleClearAll = () => {
    setSearchQuery("")
    setAssignedByFilter("All")
    setPriorityFilter("All")
    setStatusFilter("All")
    setCurrentPage(1)
  }

  return (
    <div
      ref={containerRef}
      className="w-full min-h-full p-4 sm:p-6 lg:p-7 space-y-4"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleScopeTabChange("My HR Work")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeScopeTab === "My HR Work"
              ? "bg-[#5B50EC] text-white shadow-xs"
              : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
          }`}
        >
          <Stack size={16} weight="bold" />
          <span>My HR Work</span>
        </button>

        <button
          type="button"
          onClick={() => handleScopeTabChange("Organization Work")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeScopeTab === "Organization Work"
              ? "bg-[#5B50EC] text-white shadow-xs"
              : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
          }`}
        >
          <UsersThree size={16} weight="bold" />
          <span>Organization Work</span>
        </button>
      </div>

      {activeScopeTab === "My HR Work" && (
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleMainTabChange("Work Management")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeMainTab === "Work Management"
                ? "bg-[#5B50EC] text-white shadow-xs"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Table size={16} weight="bold" />
            <span>Work Management</span>
          </button>

          <button
            type="button"
            onClick={() => handleMainTabChange("Create Project")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeMainTab === "Create Project"
                ? "bg-[#5B50EC] text-white shadow-xs"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <FolderSimplePlus size={16} weight="bold" />
            <span>Create Project</span>
          </button>

          <button
            type="button"
            onClick={() => handleMainTabChange("Create Team")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              activeMainTab === "Create Team"
                ? "bg-[#5B50EC] text-white shadow-xs"
                : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <UsersThree size={16} weight="bold" />
            <span>Create Team</span>
          </button>
        </div>
      )}

      {activeScopeTab === "Organization Work" ? (
        <HrOrganizationWorkView />
      ) : (
        <>
          {activeMainTab === "Work Management" && (
            <div className="w-full bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 shadow-2xs space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <WorkBagIcon size={24} />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                    Work Management
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    Track and manage HR tasks assigned to you and delegated to
                    HR Executives.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSubTabChange("My Work")}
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
                  onClick={() => handleSubTabChange("Assigned Work")}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    activeSubTab === "Assigned Work"
                      ? "bg-[#5B50EC] text-white shadow-xs"
                      : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <ArrowsLeftRight size={15} weight="bold" />
                  <span>Assigned Work</span>
                </button>
              </div>

              {activeSubTab === "Assigned Work" ? (
                <HrAssignedWorkTabView
                  items={assignedWorkItems}
                  onStatusChange={handleAssignedWorkStatusUpdate}
                  onViewItem={(id) => updateQueryParams({ view: id })}
                />
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-gray-100 bg-[#F3F1FE]/35 p-4 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#EAE6FD] text-[#5B50EC] flex items-center justify-center shrink-0">
                        <WorkBagIcon size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Total My Work
                        </p>
                        <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
                          {kpiStats.total}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-amber-50/40 p-4 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-amber-100/70 text-amber-500 flex items-center justify-center shrink-0">
                        <Clock size={20} weight="bold" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Pending
                        </p>
                        <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
                          {kpiStats.pending}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-[#F3F1FE]/35 p-4 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-[#EAE6FD] text-[#5B50EC] flex items-center justify-center shrink-0">
                        <HourglassMedium size={20} weight="bold" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          In Progress
                        </p>
                        <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
                          {kpiStats.inProgress}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-emerald-50/40 p-4 flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center shrink-0">
                        <CheckCircle size={20} weight="bold" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-500">
                          Completed
                        </p>
                        <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
                          {kpiStats.completed}
                        </p>
                      </div>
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
                        placeholder="Search work items by title or context..."
                        className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 bg-gray-50/40 text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-[#5B50EC] transition-all"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDropdown((prev) =>
                              prev === "assignedBy" ? null : "assignedBy"
                            )
                          }
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                            assignedByFilter !== "All"
                              ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <User size={14} weight="bold" />
                          <span>
                            {assignedByFilter === "All"
                              ? "Assigned By"
                              : assignedByFilter}
                          </span>
                          <CaretDown
                            size={12}
                            weight="bold"
                            className="text-gray-400"
                          />
                        </button>

                        {openDropdown === "assignedBy" && (
                          <div className="absolute right-0 mt-1.5 w-48 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                            {assignedByOptions.map((option) => (
                              <button
                                key={option}
                                type="button"
                                onClick={() => {
                                  setAssignedByFilter(option)
                                  setOpenDropdown(null)
                                  setCurrentPage(1)
                                }}
                                className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                                  assignedByFilter === option
                                    ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                                    : "text-gray-700 hover:bg-gray-50"
                                }`}
                              >
                                {option === "All" ? "All Assigners" : option}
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
                            {priorityFilter === "All"
                              ? "Priority"
                              : priorityFilter}
                          </span>
                          <CaretDown
                            size={12}
                            weight="bold"
                            className="text-gray-400"
                          />
                        </button>

                        {openDropdown === "priority" && (
                          <div className="absolute right-0 mt-1.5 w-36 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                            {(["All", "High", "Medium", "Low"] as const).map(
                              (option) => (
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
                              )
                            )}
                          </div>
                        )}
                      </div>

                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDropdown((prev) =>
                              prev === "status" ? null : "status"
                            )
                          }
                          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                            statusFilter !== "All"
                              ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                              : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <Activity size={14} weight="bold" />
                          <span>
                            {statusFilter === "All" ? "Status" : statusFilter}
                          </span>
                          <CaretDown
                            size={12}
                            weight="bold"
                            className="text-gray-400"
                          />
                        </button>

                        {openDropdown === "status" && (
                          <div className="absolute right-0 mt-1.5 w-40 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                            {(["All", ...STATUS_OPTIONS] as const).map(
                              (option) => (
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
                              )
                            )}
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
                          <tr className="border-b border-gray-100 bg-[#F8F8FD] text-[11px] font-semibold text-gray-500 tracking-wider">
                            <th className="py-3 px-3 w-10">#</th>
                            <th className="py-3 px-3">Work Title</th>
                            <th className="py-3 px-3">Assigned By</th>
                            <th className="py-3 px-3">Due Date</th>
                            <th className="py-3 px-3">Priority</th>
                            <th className="py-3 px-3">Status</th>
                            <th className="py-3 px-3 text-right">View</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-xs">
                          {paginatedItems.length === 0 ? (
                            <tr>
                              <td
                                colSpan={7}
                                className="py-10 text-center text-xs text-gray-500"
                              >
                                No work items match your filters.
                              </td>
                            </tr>
                          ) : (
                            paginatedItems.map((item, idx) => {
                              const rowNum = startIndex + idx + 1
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
                                          {item.category}
                                        </p>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="py-3 px-3 font-medium text-gray-700 whitespace-nowrap">
                                    {item.assignedBy ?? "Chairman"}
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
                                              onClick={() =>
                                                handleMyWorkStatusUpdate(
                                                  item.id,
                                                  option
                                                )
                                              }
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
                                      onClick={() =>
                                        updateQueryParams({ view: item.id })
                                      }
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
                        {Math.min(
                          startIndex + ITEMS_PER_PAGE,
                          filteredItems.length
                        )}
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
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(1, prev - 1))
                        }
                        aria-label="Previous page"
                        className="w-8 h-8 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <CaretLeft size={14} weight="bold" />
                      </button>

                      {Array.from(
                        { length: totalPages },
                        (_, index) => index + 1
                      ).map((page) => (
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
                      ))}

                      <button
                        type="button"
                        disabled={safePage >= totalPages}
                        onClick={() =>
                          setCurrentPage((prev) =>
                            Math.min(totalPages, prev + 1)
                          )
                        }
                        aria-label="Next page"
                        className="w-8 h-8 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <CaretRight size={14} weight="bold" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeMainTab === "Create Project" && (
            <div className="space-y-5">
              <div className="flex items-center gap-6 border-b border-gray-200/50">
                <button
                  type="button"
                  onClick={() =>
                    handleCreateProjectSubTabChange("AI Project Assistant")
                  }
                  className={`inline-flex items-center gap-2 pb-2.5 text-xs sm:text-sm transition-all border-b-2 cursor-pointer ${
                    activeCreateProjectSubTab === "AI Project Assistant"
                      ? "border-[#5B50EC] text-[#5B50EC] font-bold"
                      : "border-transparent text-gray-500 hover:text-gray-800 font-semibold"
                  }`}
                >
                  <Robot size={16} weight="bold" />
                  <span>AI Project Assistant /</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleCreateProjectSubTabChange("Work Split")}
                  className={`inline-flex items-center gap-2 pb-2.5 text-xs sm:text-sm transition-all border-b-2 cursor-pointer ${
                    activeCreateProjectSubTab === "Work Split"
                      ? "border-[#5B50EC] text-[#5B50EC] font-bold"
                      : "border-transparent text-gray-500 hover:text-gray-800 font-semibold"
                  }`}
                >
                  <ArrowsOutLineHorizontal size={16} weight="bold" />
                  <span>Work Split</span>
                </button>
              </div>

              {activeCreateProjectSubTab === "AI Project Assistant" ? (
                <PmCreateProjectView
                  portalRole="manager"
                  onBackToWorkManagement={() =>
                    handleMainTabChange("Work Management")
                  }
                  onGoToWorkSplit={() =>
                    handleCreateProjectSubTabChange("Work Split")
                  }
                />
              ) : (
                <WorkSplitView
                  portalRole="manager"
                  onEditProject={() =>
                    handleCreateProjectSubTabChange("AI Project Assistant")
                  }
                />
              )}
            </div>
          )}

          {activeMainTab === "Create Team" && (
            <PmCreateTeamView
              activeSubTab={activeCreateTeamSubTab}
              onSubTabChange={handleCreateTeamSubTabChange}
              onCancel={() => handleMainTabChange("Work Management")}
            />
          )}
        </>
      )}

      <HrMyWorkDetailModal
        item={selectedMyWorkItem}
        onClose={() => updateQueryParams({ view: null })}
        onStatusChange={handleMyWorkStatusUpdate}
      />

      <HrAssignedWorkDetailModal
        item={selectedAssignedWorkItem}
        onClose={() => updateQueryParams({ view: null })}
      />
    </div>
  )
}
