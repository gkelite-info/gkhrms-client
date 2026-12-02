"use client"

import React, { useState, useEffect } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import {
  Stack,
  FolderSimplePlus,
  UsersThree,
  Table,
  Robot,
  ArrowsOutLineHorizontal,
} from "phosphor-react"
import ProjectDetailsForm from "./ProjectDetailsForm"
import AIRequirementChat from "./AIRequirementChat"
import ProjectOverviewCard from "./ProjectOverviewCard"
import AddTeamMemberModal from "./AddTeamMemberModal"
import ProjectSavedModal from "./ProjectSavedModal"
import WorkSplitView from "./WorkSplitView"
import CreateTeamView from "./CreateTeamView"
import WorkManagementView from "./WorkManagementView"
import { TeamMemberAssignment } from "./types"

const INITIAL_TEAM_MEMBERS: TeamMemberAssignment[] = [
  {
    id: "tm-1",
    name: "Priya Shah",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    role: "Project Manager",
    workCapacity: "High",
  },
  {
    id: "tm-2",
    name: "Arjun Rao",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    role: "Manager (Development)",
    workCapacity: "Medium",
  },
  {
    id: "tm-3",
    name: "Ravi Kumar",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    role: "Manager (QA)",
    workCapacity: "High",
  },
  {
    id: "tm-4",
    name: "Devipriya Saini",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    role: "Employee (UI/UX)",
    workCapacity: "Medium",
  },
  {
    id: "tm-5",
    name: "Devipriya Saini",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    role: "Employee (UI/UX)",
    workCapacity: "Low",
  },
]

type MainTab = "Work Management" | "Create Project" | "Create Team"
type SubTab = "AI Project Assistant" | "Work Split"

export default function ChairmanWorkHubView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const rawTab = searchParams.get("tab")
  const activeMainTab: MainTab =
    rawTab === "work-management"
      ? "Work Management"
      : rawTab === "create-team"
      ? "Create Team"
      : "Create Project"

  const rawSubTab = searchParams.get("subTab")
  const activeSubTab: SubTab =
    rawSubTab === "work-split" ? "Work Split" : "AI Project Assistant"

  const isAddMemberModalOpen = searchParams.get("modal") === "add-member"
  const isProjectSavedModalOpen =
    searchParams.get("modal") === "project-saved"

  const [teamMembers, setTeamMembers] =
    useState<TeamMemberAssignment[]>(INITIAL_TEAM_MEMBERS)
  const [startDate, setStartDate] = useState("Dec 05, 2024")
  const [endDate, setEndDate] = useState("Mar 30, 2025")
  const [priority, setPriority] = useState("High")
  const [teamSize, setTeamSize] = useState<number | string>("25")

  useEffect(() => {
    if (!searchParams.get("tab")) {
      const params = new URLSearchParams(searchParams.toString())
      params.set("tab", "create-project")
      const queryString = params.toString()
      const targetUrl = `${pathname}?${queryString}`
      window.history.replaceState(null, "", targetUrl)
      router.replace(targetUrl, { scroll: false })
    }
  }, [searchParams, pathname, router])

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

  const handleMainTabChange = (tab: MainTab) => {
    if (tab === "Create Project") {
      updateQueryParams({ tab: "create-project" })
    } else if (tab === "Work Management") {
      updateQueryParams({ tab: "work-management", subTab: null })
    } else if (tab === "Create Team") {
      updateQueryParams({ tab: "create-team", subTab: null })
    }
  }

  const handleSubTabChange = (subTab: SubTab) => {
    if (subTab === "Work Split") {
      updateQueryParams({ subTab: "work-split" })
    } else {
      updateQueryParams({ subTab: null })
    }
  }

  const handleOpenAddMemberModal = () => {
    updateQueryParams({ modal: "add-member" })
  }

  const handleCloseAddMemberModal = () => {
    updateQueryParams({ modal: null })
  }

  const handleOpenProjectSavedModal = () => {
    updateQueryParams({ modal: "project-saved" })
  }

  const handleCloseProjectSavedModal = () => {
    updateQueryParams({ modal: null })
  }

  const handleGoToWorkSplit = () => {
    updateQueryParams({ subTab: "work-split", modal: null })
  }

  const handleAddMember = (member: TeamMemberAssignment) => {
    setTeamMembers((prev) => [...prev, member])
  }

  return (
    <div className="w-full min-h-full p-4 sm:p-6 lg:p-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        {activeMainTab === "Create Project" &&
          activeSubTab === "AI Project Assistant" && (
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 shadow-2xs transition-colors cursor-pointer"
            >
              <UsersThree size={15} weight="bold" />
              <span>Drafts</span>
            </button>
          )}
      </div>

      {activeMainTab === "Create Project" && (
        <>
          <div className="flex items-center gap-6 border-b border-gray-200/50">
            <button
              type="button"
              onClick={() => handleSubTabChange("AI Project Assistant")}
              className={`inline-flex items-center gap-2 pb-2.5 text-xs sm:text-sm transition-all border-b-2 cursor-pointer ${
                activeSubTab === "AI Project Assistant"
                  ? "border-[#5B50EC] text-[#5B50EC] font-bold"
                  : "border-transparent text-gray-500 hover:text-gray-800 font-semibold"
              }`}
            >
              <Robot size={16} weight="bold" />
              <span>AI Project Assistant /</span>
            </button>

            <button
              type="button"
              onClick={() => handleSubTabChange("Work Split")}
              className={`inline-flex items-center gap-2 pb-2.5 text-xs sm:text-sm transition-all border-b-2 cursor-pointer ${
                activeSubTab === "Work Split"
                  ? "border-[#5B50EC] text-[#5B50EC] font-bold"
                  : "border-transparent text-gray-500 hover:text-gray-800 font-semibold"
              }`}
            >
              <ArrowsOutLineHorizontal size={16} weight="bold" />
              <span>Work Split</span>
            </button>
          </div>

          {activeSubTab === "AI Project Assistant" ? (
            <>
              <div className="flex items-center gap-3.5">
                <div
                  style={{ backgroundColor: "#DDD6FE80" }}
                  className="w-14 h-14 rounded-[22px] text-[#5B50EC] flex items-center justify-center shrink-0 shadow-2xs"
                >
                  <Stack size={28} weight="bold" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                    Create Project – Project Setup
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                    Add the key project details so the AI can analyze your requirement and create a work plan.
                  </p>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row items-start gap-6">
                <div className="flex-1 min-w-0 w-full bg-white rounded-3xl border border-gray-100 p-6 sm:p-7 shadow-2xs space-y-7">
                  <ProjectDetailsForm
                    teamMembers={teamMembers}
                    setTeamMembers={setTeamMembers}
                    startDate={startDate}
                    setStartDate={setStartDate}
                    endDate={endDate}
                    setEndDate={setEndDate}
                    priority={priority}
                    setPriority={setPriority}
                    teamSize={teamSize}
                    setTeamSize={setTeamSize}
                    onOpenAddMemberModal={handleOpenAddMemberModal}
                  />

                  <AIRequirementChat
                    onSaveDocument={handleOpenProjectSavedModal}
                  />
                </div>

                <div className="w-full lg:w-[320px] xl:w-[350px] shrink-0">
                  <ProjectOverviewCard
                    teamMembers={teamMembers}
                    startDate={startDate}
                    endDate={endDate}
                    priority={priority}
                    teamSize={teamSize}
                  />
                </div>
              </div>
            </>
          ) : (
            <WorkSplitView
              onEditProject={() => handleSubTabChange("AI Project Assistant")}
            />
          )}
        </>
      )}

      {activeMainTab === "Work Management" && <WorkManagementView />}

      {activeMainTab === "Create Team" && <CreateTeamView />}

      <AddTeamMemberModal
        isOpen={isAddMemberModalOpen}
        onClose={handleCloseAddMemberModal}
        onAddMember={handleAddMember}
      />

      <ProjectSavedModal
        isOpen={isProjectSavedModalOpen}
        onClose={handleCloseProjectSavedModal}
        onGoToWorkSplit={handleGoToWorkSplit}
      />
    </div>
  )
}
