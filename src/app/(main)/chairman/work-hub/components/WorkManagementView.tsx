"use client"

import React, { useState, useMemo, useRef, useEffect } from "react"
import {
  TextAlignLeft,
  ArrowsLeftRight,
  HourglassMedium,
  CheckCircle,
  CalendarBlank,
  MagnifyingGlass,
  Funnel,
  Flag,
  FolderSimple,
  CaretDown,
  ChatText,
  Eye,
  Plus,
} from "phosphor-react"
import {
  INITIAL_ASSIGNED_WORK_ITEMS,
  INITIAL_MY_WORK_ITEMS,
  WorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from "./workManagementData"
import WorkItemDetailModal from "./WorkItemDetailModal"
import AddWorkModal from "./AddWorkModal"
import AssignedWorkTabView from "./AssignedWorkTabView"
import AssignedWorkDetailModal from "./AssignedWorkDetailModal"

type WorkSubTab = "My Work" | "Assigned Work"
type DropdownKind = "status" | "priority" | "project" | null

export function WorkBagIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="3.5"
        y="12"
        width="17"
        height="8.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M6.5 12V10C6.5 8.89543 7.39543 8 8.5 8H15.5C16.6046 8 17.5 8.89543 17.5 10V12"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8.5 8V6.2C8.5 5.09543 9.39543 4.2 10.5 4.2H13.5C14.6046 4.2 15.5 5.09543 15.5 6.2V8"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}

function DueSoonCalendarIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="4"
        y="5.5"
        width="16"
        height="14.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8.5 3.5V6.5M15.5 3.5V6.5M9 12.5H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

const STATUS_OPTIONS: WorkItemStatus[] = [
  "In Progress",
  "Pending",
  "Completed",
]

function getStatusPillStyle(status: WorkItemStatus): string {
  switch (status) {
    case "In Progress":
    case "Completed":
      return "bg-emerald-50 text-emerald-700 border-emerald-200/70 hover:bg-emerald-100/70"
    case "Pending":
      return "bg-gray-100 text-gray-600 border-gray-200/80 hover:bg-gray-200/60"
  }
}

function getPriorityPillStyle(priority: WorkItemPriority): string {
  switch (priority) {
    case "High":
      return "bg-rose-50 text-rose-600 border-rose-200/60"
    case "Medium":
      return "bg-[#F3F1FE] text-[#5B50EC] border-[#5B50EC]/15"
    case "Low":
      return "bg-sky-50 text-sky-600 border-sky-200/60"
  }
}

export default function WorkManagementView() {
  const [activeSubTab, setActiveSubTab] = useState<WorkSubTab>("My Work")
  const [myWorkItems, setMyWorkItems] = useState<WorkItem[]>(
    INITIAL_MY_WORK_ITEMS
  )
  const [assignedWorkItems, setAssignedWorkItems] = useState<WorkItem[]>(
    INITIAL_ASSIGNED_WORK_ITEMS
  )

  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<"All" | WorkItemStatus>(
    "All"
  )
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | WorkItemPriority
  >("All")
  const [projectFilter, setProjectFilter] = useState<string>("All")

  const [openFilterDropdown, setOpenFilterDropdown] =
    useState<DropdownKind>(null)
  const [openCardStatusId, setOpenCardStatusId] = useState<string | null>(null)
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null)
  const [isAddWorkModalOpen, setIsAddWorkModalOpen] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenFilterDropdown(null)
        setOpenCardStatusId(null)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const currentItems =
    activeSubTab === "My Work" ? myWorkItems : assignedWorkItems

  const projectOptions = useMemo(() => {
    const uniqueProjects = Array.from(
      new Set(currentItems.map((item) => item.project))
    )
    return ["All", ...uniqueProjects]
  }, [currentItems])

  const kpiStats = useMemo(() => {
    const total = currentItems.length
    const inProgress = currentItems.filter(
      (item) => item.status === "In Progress"
    ).length
    const completed = currentItems.filter(
      (item) => item.status === "Completed"
    ).length
    const dueSoon = currentItems.filter(
      (item) => item.isDueSoon && item.status !== "Completed"
    ).length

    return { total, inProgress, completed, dueSoon }
  }, [currentItems])

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return currentItems.filter((item) => {
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.project.toLowerCase().includes(query)
      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter
      const matchesPriority =
        priorityFilter === "All" || item.priority === priorityFilter
      const matchesProject =
        projectFilter === "All" || item.project === projectFilter

      return (
        matchesQuery && matchesStatus && matchesPriority && matchesProject
      )
    })
  }, [currentItems, searchQuery, statusFilter, priorityFilter, projectFilter])

  const selectedItem = useMemo(
    () => currentItems.find((item) => item.id === selectedItemId) ?? null,
    [currentItems, selectedItemId]
  )

  const handleSubTabChange = (tab: WorkSubTab) => {
    setActiveSubTab(tab)
    setSearchQuery("")
    setStatusFilter("All")
    setPriorityFilter("All")
    setProjectFilter("All")
    setOpenFilterDropdown(null)
    setOpenCardStatusId(null)
    setSelectedItemId(null)
  }

  const handleStatusUpdate = (id: string, nextStatus: WorkItemStatus) => {
    const updater = (items: WorkItem[]) =>
      items.map((item) =>
        item.id === id ? { ...item, status: nextStatus } : item
      )

    if (activeSubTab === "My Work") {
      setMyWorkItems(updater)
    } else {
      setAssignedWorkItems(updater)
    }
    setOpenCardStatusId(null)
  }

  const handleToggleCheckpoint = (itemId: string, checkpointId: string) => {
    const updater = (items: WorkItem[]): WorkItem[] =>
      items.map((item) => {
        if (item.id !== itemId || !item.checkpoints) return item
        return {
          ...item,
          checkpoints: item.checkpoints.map((cp) =>
            cp.id === checkpointId
              ? {
                  ...cp,
                  status:
                    cp.status === "Completed" ? "Pending" : "Completed",
                }
              : cp
          ),
        }
      })

    if (activeSubTab === "My Work") {
      setMyWorkItems(updater)
    } else {
      setAssignedWorkItems(updater)
    }
  }

  const handleAddWork = (newItem: WorkItem) => {
    if (activeSubTab === "My Work") {
      setMyWorkItems((prev) => [newItem, ...prev])
    } else {
      setAssignedWorkItems((prev) => [newItem, ...prev])
    }
    setIsAddWorkModalOpen(false)
  }

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    statusFilter !== "All" ||
    priorityFilter !== "All" ||
    projectFilter !== "All"

  const resetFilters = () => {
    setSearchQuery("")
    setStatusFilter("All")
    setPriorityFilter("All")
    setProjectFilter("All")
  }

  return (
    <div
      ref={containerRef}
      className="w-full bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 shadow-2xs space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <WorkBagIcon size={24} />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              {activeSubTab}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              {activeSubTab === "My Work"
                ? "Track the work items and responsibilities assigned to you."
                : "Monitor and manage work items assigned across your teams."}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsAddWorkModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold shadow-xs transition-colors shrink-0 cursor-pointer"
        >
          <Plus size={15} weight="bold" />
          <span>Add Work</span>
        </button>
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
        <AssignedWorkTabView
          items={assignedWorkItems}
          onStatusChange={handleStatusUpdate}
          onViewItem={(id) => setSelectedItemId(id)}
          DueSoonIcon={DueSoonCalendarIcon}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-2xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <WorkBagIcon size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">
              {activeSubTab === "My Work" ? "Total My Work" : "Total Assigned"}
            </p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.total}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-2xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#EEF2FF] text-[#5B50EC] flex items-center justify-center shrink-0">
            <HourglassMedium size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">In Progress</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.inProgress}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-2xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle size={20} weight="bold" />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Completed</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.completed}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-2xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
            <DueSoonCalendarIcon size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500">Due Soon</p>
            <p className="text-xl font-bold text-gray-900 mt-0.5 leading-none">
              {kpiStats.dueSoon}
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
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search work title or project..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenFilterDropdown((prev) =>
                  prev === "status" ? null : "status"
                )
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <Funnel size={14} weight="bold" />
              <span>
                {statusFilter === "All" ? "All Status" : statusFilter}
              </span>
              <CaretDown size={13} weight="bold" className="text-gray-400" />
            </button>

            {openFilterDropdown === "status" && (
              <div className="absolute right-0 mt-1.5 w-40 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {(["All", ...STATUS_OPTIONS] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setStatusFilter(option)
                      setOpenFilterDropdown(null)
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
                setOpenFilterDropdown((prev) =>
                  prev === "priority" ? null : "priority"
                )
              }
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                priorityFilter !== "All"
                  ? "border-[#5B50EC]/40 bg-[#F3F1FE]/60 text-[#5B50EC]"
                  : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              <WorkBagIcon size={14} />
              <span>
                {priorityFilter === "All" ? "All Priority" : priorityFilter}
              </span>
              <CaretDown size={13} weight="bold" className="text-gray-400" />
            </button>

            {openFilterDropdown === "priority" && (
              <div className="absolute right-0 mt-1.5 w-40 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {(["All", "High", "Medium", "Low"] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setPriorityFilter(option)
                      setOpenFilterDropdown(null)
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
                setOpenFilterDropdown((prev) =>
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
              <span className="max-w-[140px] truncate">
                {projectFilter === "All" ? "All Projects" : projectFilter}
              </span>
              <CaretDown size={13} weight="bold" className="text-gray-400" />
            </button>

            {openFilterDropdown === "project" && (
              <div className="absolute right-0 mt-1.5 w-52 rounded-2xl bg-white border border-gray-100 shadow-lg py-1.5 z-20">
                {projectOptions.map((project) => (
                  <button
                    key={project}
                    type="button"
                    onClick={() => {
                      setProjectFilter(project)
                      setOpenFilterDropdown(null)
                    }}
                    className={`w-full text-left px-3.5 py-2 text-xs font-medium truncate transition-colors cursor-pointer ${
                      projectFilter === project
                        ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {project === "All" ? "All Projects" : project}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/50 p-10 text-center space-y-2.5">
          <p className="text-sm font-semibold text-gray-800">
            No matching work items found
          </p>
          <p className="text-xs text-gray-500">
            Try adjusting your search query or clearing active filters.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-1 inline-flex items-center px-3.5 py-1.5 rounded-xl bg-[#5B50EC] text-white text-xs font-semibold hover:bg-[#4b41d4] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isStatusOpen = openCardStatusId === item.id
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-2xs hover:shadow-sm hover:border-[#5B50EC]/30 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                        <WorkBagIcon size={18} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm sm:text-[15px] font-bold text-gray-900 leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">
                          Project: {item.project}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="relative">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenCardStatusId((prev) =>
                              prev === item.id ? null : item.id
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer ${getStatusPillStyle(
                            item.status
                          )}`}
                        >
                          <span>{item.status}</span>
                          <CaretDown size={11} weight="bold" />
                        </button>

                        {isStatusOpen && (
                          <div className="absolute right-0 mt-1.5 w-36 rounded-xl bg-white border border-gray-100 shadow-lg py-1 z-20">
                            {STATUS_OPTIONS.map((statusOption) => (
                              <button
                                key={statusOption}
                                type="button"
                                onClick={() =>
                                  handleStatusUpdate(item.id, statusOption)
                                }
                                className={`w-full text-left px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                                  item.status === statusOption
                                    ? "bg-[#F3F1FE] text-[#5B50EC] font-semibold"
                                    : "text-gray-700 hover:bg-gray-50"
                                }`}
                              >
                                {statusOption}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {item.priority && (
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-semibold ${getPriorityPillStyle(
                            item.priority
                          )}`}
                        >
                          {item.priority !== "High" && (
                            <Flag size={11} weight="bold" />
                          )}
                          <span>{item.priority}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarBlank size={14} className="text-gray-400" />
                        <span>Start: {item.startDate}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarBlank size={14} className="text-gray-400" />
                        <span>Due: {item.dueDate}</span>
                      </span>
                    </div>

                    {item.assignee && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-gray-600">
                        <img
                          src={item.assignee.avatar}
                          alt={item.assignee.name}
                          className="w-5 h-5 rounded-full object-cover border border-gray-200"
                        />
                        <span>{item.assignee.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-2 min-w-0 flex-1 text-xs text-gray-500">
                    <ChatText
                      size={15}
                      className="text-gray-400 shrink-0"
                    />
                    <span className="truncate">{item.description}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedItemId(item.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors shrink-0 cursor-pointer"
                  >
                    <Eye size={14} weight="bold" />
                    <span>View</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
        </>
      )}

      <WorkItemDetailModal
        item={activeSubTab === "My Work" ? selectedItem : null}
        onClose={() => setSelectedItemId(null)}
        onStatusChange={handleStatusUpdate}
        onToggleCheckpoint={handleToggleCheckpoint}
      />

      <AssignedWorkDetailModal
        item={activeSubTab === "Assigned Work" ? selectedItem : null}
        onClose={() => setSelectedItemId(null)}
      />

      <AddWorkModal
        isOpen={isAddWorkModalOpen}
        onClose={() => setIsAddWorkModalOpen(false)}
        onSave={handleAddWork}
        projects={projectOptions.filter((proj) => proj !== "All")}
      />
    </div>
  )
}
