"use client"

import React, { useState } from "react"
import {
  Stack,
  MagnifyingGlass,
  Funnel,
  CaretDown,
  SortAscending,
  User,
  CalendarBlank,
  Briefcase,
  Eye,
  PencilSimple,
  ShareNetwork,
  Trash,
  Check,
} from "phosphor-react"
import EditAllocationModal, {
  AllocationFormData,
} from "./EditAllocationModal"
import ShareProjectModal from "./ShareProjectModal"
import DeleteProjectModal from "./DeleteProjectModal"
import AllocateProjectModal from "./AllocateProjectModal"
import ViewProjectModal from "./ViewProjectModal"

export interface WorkSplitProject {
  id: string
  name: string
  description: string
  status: "Active" | "Pending"
  themeColor: "purple" | "emerald"
  projectManagers: string[]
  duration: string
  workAreas: number
  lastUpdated: string
  allocation?: AllocationFormData
}

const DEFAULT_PROJECTS: WorkSplitProject[] = [
  {
    id: "proj-1",
    name: "GK Gym Life Revamp",
    description:
      "Revamp of the existing gym management platform with improved UI/UX, membership.",
    status: "Active",
    themeColor: "purple",
    projectManagers: ["Priya Shah", "Arjun Rao"],
    duration: "Apr 12, 2026 – Jun 30, 2026",
    workAreas: 2,
    lastUpdated: "Nov 30, 2026, 10:24 AM",
  },
  {
    id: "proj-2",
    name: "HRMS Portal Enhancement",
    description:
      "Enhancements to HRMS including attendance, leave, finance and reporting modules.",
    status: "Pending",
    themeColor: "emerald",
    projectManagers: ["Devipriya Sairi", "Pundlik Borse"],
    duration: "Mar 01, 2026 – Apr 30, 2026",
    workAreas: 2,
    lastUpdated: "Nov 30, 2026, 10:24 AM",
  },
  {
    id: "proj-3",
    name: "GK Gym Life Revamp",
    description:
      "Revamp of the existing gym management platform with improved UI/UX, membership.",
    status: "Active",
    themeColor: "purple",
    projectManagers: ["Priya Shah", "Arjun Rao"],
    duration: "Apr 12, 2026 – Jun 30, 2026",
    workAreas: 2,
    lastUpdated: "Nov 30, 2026, 10:24 AM",
  },
  {
    id: "proj-4",
    name: "HRMS Portal Enhancement",
    description:
      "Enhancements to HRMS including attendance, leave, finance and reporting modules.",
    status: "Pending",
    themeColor: "emerald",
    projectManagers: ["Devipriya Sairi", "Pundlik Borse"],
    duration: "Mar 01, 2026 – Apr 30, 2026",
    workAreas: 2,
    lastUpdated: "Nov 30, 2026, 10:24 AM",
  },
]

interface WorkSplitViewProps {
  onEditProject?: (projectName: string) => void
  portalRole?: "chairman" | "productmanager" | "manager"
}

export default function WorkSplitView({
  onEditProject,
  portalRole = "chairman",
}: WorkSplitViewProps) {
  const [projects, setProjects] = useState<WorkSplitProject[]>(DEFAULT_PROJECTS)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("Status")
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(false)
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false)
  const [sortBy, setSortBy] = useState("Last Updated")
  const [openStatusCardId, setOpenStatusCardId] = useState<string | null>(null)
  const [viewingProjectId, setViewingProjectId] = useState<string | null>(null)
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [sharingProjectId, setSharingProjectId] = useState<string | null>(null)
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null)
  const [allocatingProjectId, setAllocatingProjectId] = useState<string | null>(null)
  const [sharedEmployeeIdsByProject, setSharedEmployeeIdsByProject] = useState<
    Record<string, string[]>
  >({})

  const handleStatusChange = (id: string, status: "Active" | "Pending") => {
    setProjects((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status } : p))
    )
    setOpenStatusCardId(null)
  }

  const handleDelete = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id))
  }

  const getInitialAllocation = (project: WorkSplitProject): AllocationFormData => {
    if (project.allocation) return project.allocation
    const [rawStart = "12 Apr 2026", rawEnd = "23 May 2026"] =
      project.duration.split("–").map((part) => part.trim())
    return {
      projectManager: project.projectManagers[0] || "Priya Shah",
      responsibilityTitle: "Product Experience & Membership",
      startDate: rawStart,
      endDate: rawEnd,
      workScope:
        "• Member onboarding\n• Membership plans\n• Trainer discovery\n• Trainer booking\n• Member dashboard",
      expectedOutcome:
        "• Finalized user flows\n• Approved screens/prototypes\n• Membership and booking modules ready for development",
      priority: "High",
    }
  }

  const handleSaveAllocation = (updated: AllocationFormData) => {
    if (!editingProjectId) return
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== editingProjectId) return p
        const updatedManagers = p.projectManagers.includes(updated.projectManager)
          ? p.projectManagers
          : [updated.projectManager, ...p.projectManagers.slice(1)]
        return {
          ...p,
          projectManagers: updatedManagers,
          duration: `${updated.startDate} – ${updated.endDate}`,
          allocation: updated,
        }
      })
    )
    setEditingProjectId(null)
  }

  const viewingProject = projects.find((p) => p.id === viewingProjectId) || null
  const editingProject = projects.find((p) => p.id === editingProjectId) || null
  const sharingProject = projects.find((p) => p.id === sharingProjectId) || null
  const deletingProject = projects.find((p) => p.id === deletingProjectId) || null
  const allocatingProject = projects.find((p) => p.id === allocatingProjectId) || null

  const handleConfirmAllocate = ({
    mode,
    assignee,
  }: {
    mode: "manager" | "team"
    assignee: string
  }) => {
    if (!allocatingProjectId) return
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== allocatingProjectId) return p
        const nextManagers =
          mode === "manager" && !p.projectManagers.includes(assignee)
            ? [assignee, ...p.projectManagers]
            : p.projectManagers
        return {
          ...p,
          status: "Active",
          projectManagers: nextManagers,
        }
      })
    )
    setAllocatingProjectId(null)
  }

  const handleConfirmDelete = () => {
    if (!deletingProjectId) return
    handleDelete(deletingProjectId)
    setDeletingProjectId(null)
  }

  const handleConfirmShare = (selectedEmployeeIds: string[]) => {
    if (!sharingProjectId) return
    setSharedEmployeeIdsByProject((prev) => ({
      ...prev,
      [sharingProjectId]: selectedEmployeeIds,
    }))
    handleStatusChange(sharingProjectId, "Active")
    setSharingProjectId(null)
  }

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.projectManagers.some((pm) =>
        pm.toLowerCase().includes(searchQuery.toLowerCase())
      )

    const matchesStatus =
      statusFilter === "Status" ||
      statusFilter === "All Status" ||
      project.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <Stack size={24} weight="regular" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
              Work Split
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Manage saved projects with AI work allocation and share them with
              Project Managers.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <MagnifyingGlass
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by name or Project manager"
            className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-200/80 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC] shadow-2xs"
          />
        </div>

        <div className="flex items-center gap-2.5 self-end sm:self-auto">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setStatusDropdownOpen((prev) => !prev)
                setSortDropdownOpen(false)
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-gray-700 hover:bg-gray-50 shadow-2xs cursor-pointer transition-colors"
            >
              <Funnel size={14} className="text-gray-600" weight="regular" />
              <span>{statusFilter}</span>
              <CaretDown size={12} className="text-gray-500" />
            </button>

            {statusDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-20 space-y-0.5">
                {["All Status", "Active", "Pending"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => {
                      setStatusFilter(status)
                      setStatusDropdownOpen(false)
                    }}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer transition-colors ${
                      statusFilter === status
                        ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{status}</span>
                    {statusFilter === status && (
                      <Check size={12} weight="bold" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setSortDropdownOpen((prev) => !prev)
                setStatusDropdownOpen(false)
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-gray-200/80 text-xs font-semibold text-gray-700 hover:bg-gray-50 shadow-2xs cursor-pointer transition-colors"
            >
              <SortAscending
                size={14}
                className="text-gray-600"
                weight="regular"
              />
              <span>{sortBy}</span>
              <CaretDown size={12} className="text-gray-500" />
            </button>

            {sortDropdownOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-20 space-y-0.5">
                {["Last Updated", "Project Name", "Duration"].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setSortBy(s)
                      setSortDropdownOpen(false)
                    }}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer transition-colors ${
                      sortBy === s
                        ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span>{s}</span>
                    {sortBy === s && <Check size={12} weight="bold" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {filteredProjects.map((project) => {
          const isPurple = project.themeColor === "purple"
          const isActive = project.status === "Active"

          return (
            <div
              key={project.id}
              className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs hover:shadow-md transition-shadow space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      isPurple
                        ? "bg-[#EDE9FE] text-[#5B50EC]"
                        : "bg-[#E6F7F2] text-[#10B981]"
                    }`}
                  >
                    <Stack size={21} weight="regular" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-gray-900 leading-snug truncate">
                      {project.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenStatusCardId((prev) =>
                        prev === project.id ? null : project.id
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      isActive
                        ? "bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]/60"
                        : "bg-[#FEFCE8] text-[#D97706] border border-[#FDE68A]/70"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        isActive ? "bg-[#10B981]" : "bg-[#F59E0B]"
                      }`}
                    />
                    <span>{project.status}</span>
                    <CaretDown size={11} />
                  </button>

                  {openStatusCardId === project.id && (
                    <div className="absolute right-0 top-full mt-1 w-28 bg-white rounded-xl shadow-lg border border-gray-100 p-1 z-20 space-y-0.5">
                      {(["Active", "Pending"] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => handleStatusChange(project.id, st)}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer ${
                            project.status === st
                              ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                              : "text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          <span>{st}</span>
                          {project.status === st && (
                            <Check size={11} weight="bold" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium mb-2">
                    <User size={14} className="text-[#5B50EC]" weight="regular" />
                    <span>
                      {portalRole === "manager" ? "Team Leads" : "Project Managers"}{" "}
                      ({project.projectManagers.length})
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1.5">
                    {project.projectManagers.map((pm, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0]/80 text-gray-700 text-xs font-medium"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#CBD5E1] shrink-0" />
                        <span className="truncate">{pm}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                      <CalendarBlank
                        size={14}
                        className="text-[#5B50EC]"
                        weight="regular"
                      />
                      <span>Project Duration</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 mt-1">
                      {project.duration}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
                      <Briefcase
                        size={14}
                        className="text-[#5B50EC]"
                        weight="regular"
                      />
                      <span>Work Areas</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 mt-1">
                      {project.workAreas}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 space-y-2.5">
                <p className="text-[11px] text-gray-400">
                  Last Updated: {project.lastUpdated}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewingProjectId(project.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#C4B5FD] text-[#5B50EC] hover:bg-purple-50/60 bg-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Eye size={14} weight="regular" />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProjectId(project.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#C4B5FD] text-[#5B50EC] hover:bg-purple-50/60 bg-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <PencilSimple size={14} weight="regular" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSharingProjectId(project.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#C4B5FD] text-[#5B50EC] hover:bg-purple-50/60 bg-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <ShareNetwork size={14} weight="regular" />
                    <span>Share</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAllocatingProjectId(project.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                  >
                    <Stack size={14} weight="regular" />
                    <span>Allocate</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingProjectId(project.id)}
                    aria-label="Delete project"
                    className="w-8 h-8 rounded-full border border-[#FECACA] bg-[#FEF2F2]/60 hover:bg-[#FEE2E2] text-[#EF4444] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <Trash size={14} weight="regular" />
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {viewingProject && (
        <ViewProjectModal
          isOpen={Boolean(viewingProject)}
          project={viewingProject}
          allocation={getInitialAllocation(viewingProject)}
          portalRole={portalRole}
          onClose={() => setViewingProjectId(null)}
          onEdit={() => {
            const id = viewingProject.id
            setViewingProjectId(null)
            setEditingProjectId(id)
          }}
        />
      )}

      {editingProject && (
        <EditAllocationModal
          isOpen={Boolean(editingProject)}
          initialData={getInitialAllocation(editingProject)}
          availableManagers={editingProject.projectManagers}
          portalRole={portalRole}
          onClose={() => setEditingProjectId(null)}
          onSave={handleSaveAllocation}
        />
      )}

      {sharingProject && (
        <ShareProjectModal
          isOpen={Boolean(sharingProject)}
          projectName={sharingProject.name}
          initialSelectedIds={
            sharedEmployeeIdsByProject[sharingProject.id] || [
              "emp-pri",
              "emp-dev",
              "emp-pun",
            ]
          }
          onClose={() => setSharingProjectId(null)}
          onShare={handleConfirmShare}
        />
      )}

      {deletingProject && (
        <DeleteProjectModal
          isOpen={Boolean(deletingProject)}
          projectName={deletingProject.name}
          status={deletingProject.status}
          onClose={() => setDeletingProjectId(null)}
          onConfirmDelete={handleConfirmDelete}
        />
      )}

      {allocatingProject && (
        <AllocateProjectModal
          isOpen={Boolean(allocatingProject)}
          availableManagers={allocatingProject.projectManagers}
          portalRole={portalRole}
          onClose={() => setAllocatingProjectId(null)}
          onAllocate={handleConfirmAllocate}
        />
      )}
    </div>
  )
}
