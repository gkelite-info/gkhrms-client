"use client"

import React, { useRef, useState } from "react"
import {
  Star,
  CaretDown,
  Eye,
  DownloadSimple,
  CalendarBlank,
  UsersThree,
  Clock,
  Plus,
  Trash,
  ArrowLeft,
  ArrowRight,
  Sparkle,
  Paperclip,
  PaperPlaneTilt,
  ShareNetwork,
  FloppyDisk,
  Image as ImageIcon,
  X,
} from "phosphor-react"
import AddTeamMemberModal from "../../chairman/work-hub/components/AddTeamMemberModal"
import WorkAllocationPdfModal from "../../chairman/work-hub/components/WorkAllocationPdfModal"
import ProjectSavedModal from "../../chairman/work-hub/components/ProjectSavedModal"
import ShareProjectModal from "../../chairman/work-hub/components/ShareProjectModal"
import { TeamMemberAssignment } from "../../chairman/work-hub/components/types"

interface PmCreateProjectViewProps {
  onBackToWorkManagement: () => void
  onGoToWorkSplit: () => void
  portalRole?: "productmanager" | "manager" | "employee"
}

interface TeamRow {
  id: string
  name: string
  avatar: string
  role: string
  capacity: "High" | "Medium" | "Low"
}

interface UploadedDoc {
  id: string
  name: string
  size: string
  kind: "pdf" | "image"
}

interface ChatEntry {
  id: string
  sender: "assistant" | "user"
  text: string
  time: string
  isGreeting?: boolean
}

const ASSIGNED_PROJECTS = [
  "GK Gym Life Revamp – Product Experience & Membership",
  "HRMS Portal Enhancement – Development & Integration",
  "Finance Automation – Workflow & Reporting",
  "Employee Engagement – People & Culture",
  "Client Partnership Program – Client Relations & Delivery",
]

const ROLE_OPTIONS = [
  "Manager (Product)",
  "Team Lead (Development)",
  "UI/UX Designer",
  "Developer",
  "QA Engineer",
]

const INITIAL_TEAM_ROWS: TeamRow[] = [
  {
    id: "pm-tm-1",
    name: "Priya Shah",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    role: "Manager (Product)",
    capacity: "High",
  },
  {
    id: "pm-tm-2",
    name: "Arjun Rao",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    role: "Team Lead (Development)",
    capacity: "Medium",
  },
  {
    id: "pm-tm-3",
    name: "Ravi Kumar",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    role: "UI/UX Designer",
    capacity: "High",
  },
  {
    id: "pm-tm-4",
    name: "Devipriya Saini",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    role: "Developer",
    capacity: "Medium",
  },
  {
    id: "pm-tm-5",
    name: "Pundlik Borse",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
    role: "QA Engineer",
    capacity: "Low",
  },
]

const EXTRA_TEAM_POOL: Omit<TeamRow, "id">[] = [
  {
    name: "Sneha Rao",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    role: "Developer",
    capacity: "High",
  },
  {
    name: "Vikram Kumar",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
    role: "QA Engineer",
    capacity: "Medium",
  },
]

const INITIAL_UPLOADED_FILES: UploadedDoc[] = [
  { id: "uf-1", name: "GK_GymLife_PRD.pdf", size: "4.2 MB", kind: "pdf" },
  {
    id: "uf-2",
    name: "Reference_Screens.png",
    size: "2.8 MB",
    kind: "image",
  },
  { id: "uf-3", name: "User_Flows.pdf", size: "1.9 MB", kind: "pdf" },
]

const INITIAL_CHAT: ChatEntry[] = [
  {
    id: "msg-1",
    sender: "assistant",
    isGreeting: true,
    text: "I'm your Project Assistant. The project setup details are ready. Please share the project requirements, upload any documents (PRD, SRS, wireframes, etc.), or describe what you want to build. I'll analyze everything and create a clear project understanding for you.",
    time: "10:24 AM",
  },
  {
    id: "msg-2",
    sender: "user",
    text: "I've uploaded the requirement document and a few reference screens. The goal is to revamp the GK Gym Life application with a better UI/UX, membership management, trainer booking, payments, and analytics.",
    time: "10:24 AM",
  },
  {
    id: "msg-3",
    sender: "assistant",
    text: "I've analyzed the project documents and prepared a suggested work allocation for the selected Project Managers.",
    time: "10:25 AM",
  },
]

const QUICK_PROMPTS = [
  "Summarize the requirement",
  "Suggest key modules",
  "Identify major work areas",
  "List deliverables",
]

function getCapacityDotColor(capacity: TeamRow["capacity"]): string {
  switch (capacity) {
    case "High":
      return "bg-emerald-500"
    case "Medium":
      return "bg-amber-500"
    case "Low":
      return "bg-rose-500"
  }
}

export default function PmCreateProjectView({
  onBackToWorkManagement,
  onGoToWorkSplit,
  portalRole = "productmanager",
}: PmCreateProjectViewProps) {
  const [selectedProject, setSelectedProject] = useState(ASSIGNED_PROJECTS[0])
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [sharedEmployeeIds, setSharedEmployeeIds] = useState<string[]>([
    "emp-pri",
    "emp-dev",
    "emp-pun",
  ])
  const [breakdownName, setBreakdownName] = useState(
    "Membership & Booking Execution"
  )
  const [priority, setPriority] = useState("High")
  const [startDate, setStartDate] = useState("Dec 01, 2026")
  const [endDate, setEndDate] = useState("Dec 28, 2026")
  const [teamSize, setTeamSize] = useState("5")
  const [workHours, setWorkHours] = useState("320 hrs")
  const [teamRows, setTeamRows] = useState<TeamRow[]>(INITIAL_TEAM_ROWS)
  const [instructions, setInstructions] = useState(
    "Focus on completing the membership module, trainer booking, and payment integration within the timeline. Prioritize high-impact items and consider team capacity while splitting the work."
  )

  const [chatEntries, setChatEntries] = useState<ChatEntry[]>(INITIAL_CHAT)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedDoc[]>(
    INITIAL_UPLOADED_FILES
  )
  const [chatInput, setChatInput] = useState("")
  const [draftSavedNotice, setDraftSavedNotice] = useState(false)
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false)
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false)
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false)

  const aiChatRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAddTeamMember = (member: TeamMemberAssignment) => {
    setTeamRows((prev) => [
      ...prev,
      {
        id: member.id || `pm-tm-${Date.now()}`,
        name: member.name,
        avatar: member.avatar,
        role: member.role,
        capacity: member.workCapacity,
      },
    ])
  }

  const handleUpdateRole = (id: string, role: string) => {
    setTeamRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, role } : row))
    )
  }

  const handleUpdateCapacity = (
    id: string,
    capacity: TeamRow["capacity"]
  ) => {
    setTeamRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, capacity } : row))
    )
  }

  const handleRemoveTeamRow = (id: string) => {
    setTeamRows((prev) => prev.filter((row) => row.id !== id))
  }

  const handleSendMessage = (messageText?: string) => {
    const text = (messageText ?? chatInput).trim()
    if (!text) return
    const nowTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })
    setChatEntries((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        sender: "user",
        text,
        time: nowTime,
      },
      {
        id: `msg-${Date.now() + 1}`,
        sender: "assistant",
        text: `Noted! I've updated the breakdown context for "${breakdownName}" based on your prompt: "${text}".`,
        time: nowTime,
      },
    ])
    if (!messageText) setChatInput("")
  }

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return
    const added: UploadedDoc[] = Array.from(files).map((file, idx) => ({
      id: `uf-${Date.now()}-${idx}`,
      name: file.name,
      size: `${Math.max(0.2, file.size / (1024 * 1024)).toFixed(1)} MB`,
      kind: file.type.startsWith("image/") ? "image" : "pdf",
    }))
    setUploadedFiles((prev) => [...prev, ...added])
  }

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
          <Star size={22} weight="bold" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight">
            Work Breakdown Setup
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Set up the assigned work details, team, and timeline so AI can
            create a smart work breakdown for you.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-[#5B50EC] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            1
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-gray-900">
              Select Assigned Project / Work
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              {portalRole === "manager"
                ? "Choose the project or work assigned to you by the Project Manager."
                : portalRole === "employee"
                ? "Choose the project or work assigned to you by your Team Lead."
                : "Choose the project or work assigned to you by the Chairman."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-7 space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Assigned Project / Work <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                value={selectedProject}
                onChange={(event) => setSelectedProject(event.target.value)}
                className="w-full appearance-none px-3.5 py-2.5 pr-9 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 font-medium focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 cursor-pointer"
              >
                {ASSIGNED_PROJECTS.map((proj) => (
                  <option key={proj} value={proj}>
                    {proj}
                  </option>
                ))}
              </select>
              <CaretDown
                size={14}
                weight="bold"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                  PDF
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider truncate">
                    Chairman&apos;s Work Allocation (Reference)
                  </p>
                  <p className="text-xs font-bold text-gray-900 truncate">
                    GK Gym Life – Work Allocation.pdf
                  </p>
                  <p className="text-[11px] text-gray-400">
                    1.2 MB | Assigned by: Chairman
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  aria-label="Preview reference allocation"
                  className="p-1.5 rounded-lg text-[#5B50EC] hover:bg-[#F3F1FE] transition-colors cursor-pointer"
                >
                  <Eye size={16} weight="bold" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  aria-label="Download reference allocation"
                  className="p-1.5 rounded-lg text-[#5B50EC] hover:bg-[#F3F1FE] transition-colors cursor-pointer"
                >
                  <DownloadSimple size={16} weight="bold" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-[#5B50EC] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            2
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-gray-900">
              Breakdown Details
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Provide the key details for your work breakdown.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Breakdown Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={breakdownName}
              onChange={(event) => setBreakdownName(event.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Priority <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value)}
                className="w-full appearance-none px-3.5 py-2.5 pr-9 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 cursor-pointer"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <CaretDown
                size={14}
                weight="bold"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Start Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <CalendarBlank
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              End Date <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <CalendarBlank
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Estimated Team Size <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <UsersThree
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={teamSize}
                onChange={(event) => setTeamSize(event.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Estimated Work Hours
            </label>
            <div className="relative">
              <Clock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={workHours}
                onChange={(event) => setWorkHours(event.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-[#5B50EC] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900">
                Team Assignment
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Select team members, assign their roles, and set their work
                capacity for this breakdown.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsAddMemberOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Plus size={13} weight="bold" />
            <span>Add Team Member</span>
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-[#F8F8FD] text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
                <th className="py-3 px-4 w-12">#</th>
                <th className="py-3 px-4">Team Member</th>
                <th className="py-3 px-4">
                  Role <span className="text-rose-500">*</span>
                </th>
                <th className="py-3 px-4">
                  Work Capacity <span className="text-rose-500">*</span>
                </th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {teamRows.map((row, index) => (
                <tr key={row.id} className="hover:bg-gray-50/40">
                  <td className="py-3 px-4 text-gray-500 font-medium">
                    {index + 1}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={row.avatar}
                        alt={row.name}
                        className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
                      />
                      <span className="font-semibold text-gray-800 whitespace-nowrap">
                        {row.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="relative max-w-[200px]">
                      <select
                        value={row.role}
                        onChange={(event) =>
                          handleUpdateRole(row.id, event.target.value)
                        }
                        className="w-full appearance-none px-3 py-1.5 pr-7 rounded-xl border border-gray-200 bg-white text-xs text-gray-700 font-medium focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        {ROLE_OPTIONS.map((roleOpt) => (
                          <option key={roleOpt} value={roleOpt}>
                            {roleOpt}
                          </option>
                        ))}
                      </select>
                      <CaretDown
                        size={12}
                        weight="bold"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="relative inline-flex items-center">
                      <span
                        className={`w-1.5 h-1.5 rounded-full absolute left-3 pointer-events-none ${getCapacityDotColor(
                          row.capacity
                        )}`}
                      />
                      <select
                        value={row.capacity}
                        onChange={(event) =>
                          handleUpdateCapacity(
                            row.id,
                            event.target.value as TeamRow["capacity"]
                          )
                        }
                        className="appearance-none pl-6 pr-7 py-1.5 rounded-xl border border-gray-200 bg-white text-xs text-gray-700 font-medium focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>
                      <CaretDown
                        size={12}
                        weight="bold"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleRemoveTeamRow(row.id)}
                      aria-label={`Remove ${row.name}`}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors cursor-pointer"
                    >
                      <Trash size={15} weight="bold" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-[#5B50EC] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
            4
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-gray-900">
              Instructions
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              Add any additional context or specific instructions for AI to
              consider while creating the work breakdown.
            </p>
          </div>
        </div>

        <div className="relative">
          <textarea
            rows={4}
            maxLength={500}
            value={instructions}
            onChange={(event) => setInstructions(event.target.value)}
            className="w-full px-4 py-3 pb-7 rounded-2xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-700 leading-relaxed focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 resize-none"
          />
          <span className="absolute right-3.5 bottom-2.5 text-[11px] text-gray-400">
            {instructions.length} / 500
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 py-1">
        <button
          type="button"
          onClick={onBackToWorkManagement}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
        >
          <ArrowLeft size={14} weight="bold" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() =>
            aiChatRef.current?.scrollIntoView({ behavior: "smooth" })
          }
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold shadow-md shadow-[#5B50EC]/25 transition-colors cursor-pointer"
        >
          <Sparkle size={15} weight="fill" />
          <span>Continue to AI Assistant</span>
          <ArrowRight size={14} weight="bold" />
        </button>
      </div>

      <div
        ref={aiChatRef}
        className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 shadow-2xs space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
            <Sparkle size={22} weight="fill" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight">
              AI Requirement Chat
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
              Share your project requirements, upload documents or images, and
              discuss with AI to capture all details.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {chatEntries.map((entry) => {
            if (entry.sender === "user") {
              return (
                <div
                  key={entry.id}
                  className="flex items-start justify-end gap-3"
                >
                  <div className="max-w-xl space-y-1 text-right">
                    <div className="rounded-2xl bg-[#F8F8FD] border border-gray-100 px-4 py-3 text-left text-xs sm:text-sm text-gray-700 leading-relaxed">
                      {entry.text}
                    </div>
                    <span className="text-[11px] text-gray-400">
                      {entry.time}
                    </span>
                  </div>
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"
                    alt="Eleanor Vance"
                    className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
                  />
                </div>
              )
            }

            return (
              <div key={entry.id} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-[#5B50EC] shrink-0 mt-1" />
                <div className="max-w-2xl space-y-1">
                  <div className="rounded-2xl bg-[#F8F8FD] border border-gray-100 px-4 py-3 text-xs sm:text-sm text-gray-700 leading-relaxed">
                    {entry.isGreeting && (
                      <p className="font-bold text-gray-900 mb-1">Hello! 👋</p>
                    )}
                    <p>{entry.text}</p>
                  </div>
                  {entry.isGreeting && (
                    <span className="text-[11px] text-gray-400">
                      {entry.time}
                    </span>
                  )}
                </div>
              </div>
            )
          })}

          <div className="pl-10">
            <div className="rounded-2xl border border-rose-200 bg-rose-50/15 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 max-w-3xl">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 text-[10px] font-bold flex items-center justify-center shrink-0 border border-rose-100">
                  PDF
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-gray-900">
                    GK Gym Life Revamp – Work Allocation
                  </p>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Project work split, roles, responsibilities, and timelines
                  </p>
                  <p className="text-[10px] text-gray-400 mt-0.5">
                    PDF • 1.2 MB
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Eye size={13} weight="bold" />
                  <span>Open</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPdfModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <DownloadSimple size={13} weight="bold" />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsShareModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <ShareNetwork size={13} weight="bold" />
                  <span>Share</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSavedModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <FloppyDisk size={13} weight="bold" />
                  <span>Save</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 pt-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-600">
            <Paperclip size={14} weight="bold" />
            <span>Uploaded Files ({uploadedFiles.length})</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl border border-gray-100 bg-gray-50/50"
              >
                {file.kind === "image" ? (
                  <div className="w-7 h-7 rounded-lg bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                    <ImageIcon size={14} weight="bold" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-lg bg-rose-50 text-rose-500 text-[9px] font-bold flex items-center justify-center shrink-0">
                    PDF
                  </div>
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate max-w-[160px]">
                    {file.name}
                  </p>
                  <p className="text-[10px] text-gray-400">{file.size}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setUploadedFiles((prev) =>
                      prev.filter((f) => f.id !== file.id)
                    )
                  }
                  aria-label={`Remove ${file.name}`}
                  className="text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X size={13} weight="bold" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs text-gray-400 font-medium mr-1">
            You can also ask:
          </span>
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSendMessage(prompt)}
              className="px-3 py-1 rounded-full border border-[#5B50EC]/20 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={(event) => handleFilesSelected(event.target.files)}
          className="hidden"
        />

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            aria-label="Attach files"
            className="w-10 h-10 rounded-xl border border-gray-200 bg-white text-gray-500 hover:text-[#5B50EC] hover:bg-[#F3F1FE] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <Paperclip size={17} weight="bold" />
          </button>

          <input
            type="text"
            value={chatInput}
            onChange={(event) => setChatInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                handleSendMessage()
              }
            }}
            placeholder="Type your requirement or ask something..."
            className="flex-1 min-w-[200px] px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10"
          />

          <button
            type="button"
            onClick={() => {
              setDraftSavedNotice(true)
              setTimeout(() => setDraftSavedNotice(false), 2500)
            }}
            className="px-4 py-2.5 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold shadow-xs transition-colors shrink-0 cursor-pointer"
          >
            {draftSavedNotice ? "Draft Saved ✓" : "Save to Draft"}
          </button>

          <button
            type="button"
            onClick={() => handleSendMessage()}
            aria-label="Send message"
            className="w-10 h-10 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] flex items-center justify-center shrink-0 shadow-md shadow-[#5B50EC]/25 transition-colors cursor-pointer"
          >
            <PaperPlaneTilt size={17} weight="bold" />
          </button>
        </div>
      </div>

      <AddTeamMemberModal
        isOpen={isAddMemberOpen}
        onClose={() => setIsAddMemberOpen(false)}
        onAddMember={handleAddTeamMember}
      />

      <WorkAllocationPdfModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
      />

      <ProjectSavedModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        onGoToWorkSplit={() => {
          setIsSavedModalOpen(false)
          onGoToWorkSplit()
        }}
      />

      <ShareProjectModal
        isOpen={isShareModalOpen}
        projectName={selectedProject || "GK Gym Life Revamp"}
        initialSelectedIds={sharedEmployeeIds}
        onClose={() => setIsShareModalOpen(false)}
        onShare={(selectedIds) => {
          setSharedEmployeeIds(selectedIds)
          setIsShareModalOpen(false)
        }}
      />
    </div>
  )
}
