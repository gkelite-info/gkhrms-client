"use client"

import React, { useMemo, useState } from "react"
import {
  AlertTriangle,
  Calendar,
  Clock,
  Eye,
  FileText,
  History,
  Info,
  Layers,
  Paperclip,
  Pencil,
  Search,
  Trash2,
  UserSquare2,
  Users,
  X,
  ChevronDown,
} from "lucide-react"

export type TimesheetStatus = "In Progress" | "Completed" | "Pending Review"

export interface TimesheetEditHistoryItem {
  id: string
  editedAt: string
  isLatest?: boolean
  changes: string[]
}

export interface TimesheetAttachment {
  name: string
  size?: string
  uploadedAt?: string
}

export interface HrTimesheetEntry {
  id: string
  date: string
  taskSummary: string
  detailedTitle: string
  descriptionPoints: string[]
  workDone: string
  pending: string
  pendingNote: string
  loggedHours: string
  status: TimesheetStatus
  projectName: string
  employeeId: string
  attachments: TimesheetAttachment[]
  editHistory: TimesheetEditHistoryItem[]
}

const INITIAL_TIMESHEETS: HrTimesheetEntry[] = [
  {
    id: "ts-1",
    date: "22 Aug 2025",
    taskSummary: "Created wireframes for HRMS",
    detailedTitle:
      "Designed and implemented the Timesheet module (UI + API) for Employee Portal.",
    descriptionPoints: [
      "Created detailed wireframes for the Timesheet screen (list, create, edit, view).",
      "Implemented the frontend using React (table, filters and actions - View/Edit/Delete).",
      "Integrated timesheet APIs (create, update, delete, get by date range).",
      "Performed unit testing and fixed UI/validation issues.",
    ],
    workDone:
      "UI design, frontend implementation, API integration and testing.",
    pending: "Review from manager",
    pendingNote:
      "Review from manager and incorporate the UI feedback (update filter and date range behavior).",
    loggedHours: "4h 30m",
    status: "In Progress",
    projectName: "HRMS Portal Revamp",
    employeeId: "EMP03672",
    attachments: [
      {
        name: "Timesheet_UI_Mockup.png",
        size: "2.4 MB",
        uploadedAt: "Uploaded on 22 Aug 2025, 11:08 AM",
      },
    ],
    editHistory: [
      {
        id: "eh-1",
        editedAt: "22 Aug 2025, 05:42 PM",
        isLatest: true,
        changes: [
          "Updated Work Done - added API integration and testing.",
          'Updated Pending Note - "Review from team" -> "Review from manager".',
        ],
      },
      {
        id: "eh-2",
        editedAt: "22 Aug 2025, 03:10 PM",
        changes: [
          'Updated Work Done - "Created initial wireframes" -> "Designed and implemented the Timesheet module".',
        ],
      },
      {
        id: "eh-3",
        editedAt: "22 Aug 2025, 11:15 AM",
        changes: ["Initial timesheet entry created."],
      },
    ],
  },
  {
    id: "ts-2",
    date: "21 Aug 2025",
    taskSummary: "Designed dashboard UI",
    detailedTitle: "Designed HR Manager dashboard KPI cards and layout.",
    descriptionPoints: [
      "Created responsive layout grid for summary cards and data tables.",
      "Standardized color tokens and typography across dashboard widgets.",
    ],
    workDone: "Completed dashboard UI mockups and component structure.",
    pending: "Need stakeholder feedback",
    pendingNote: "Need stakeholder feedback on final card spacing and colors.",
    loggedHours: "6h 15m",
    status: "Pending Review",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [
      {
        name: "HRMS_Dashboard_Specs.pdf",
        size: "1.8 MB",
        uploadedAt: "Uploaded on 21 Aug 2025, 04:20 PM",
      },
    ],
    editHistory: [
      {
        id: "eh-21",
        editedAt: "21 Aug 2025, 04:45 PM",
        isLatest: true,
        changes: ["Updated Pending Note for stakeholder review."],
      },
    ],
  },
  {
    id: "ts-3",
    date: "20 Aug 2025",
    taskSummary: "Conducted user testing (mock)",
    detailedTitle: "Conducted mock usability testing for attendance workflows.",
    descriptionPoints: [
      "Ran 4 usability sessions with internal HR team members.",
      "Documented navigation friction points in leave and exception requests.",
    ],
    workDone: "Completed 4 user testing sessions and compiled raw notes.",
    pending: "Report preparation pending",
    pendingNote: "Report preparation pending for weekly sync presentation.",
    loggedHours: "5h 00m",
    status: "In Progress",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
  {
    id: "ts-4",
    date: "19 Aug 2025",
    taskSummary: "Updated style guide",
    detailedTitle: "Updated HRMS design system tokens and button variants.",
    descriptionPoints: [
      "Unified primary purple accent (#5B50EC) across modals and pills.",
      "Added status badge states for In Progress, Completed, and Pending.",
    ],
    workDone: "Updated Tailwind tokens and shared button styles.",
    pending: "Color palette finalization",
    pendingNote: "Color palette finalization with brand team.",
    loggedHours: "3h 45m",
    status: "In Progress",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
  {
    id: "ts-5",
    date: "18 Aug 2025",
    taskSummary: "Timesheet update",
    detailedTitle: "Weekly timesheet submission and sprint reconciliation.",
    descriptionPoints: [
      "Verified logged hours for all assigned HRMS portal tasks.",
      "Submitted sprint summary before EOD.",
    ],
    workDone: "Reconciled sprint hours and submitted weekly timesheet.",
    pending: "None",
    pendingNote: "None",
    loggedHours: "7h 30m",
    status: "Completed",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
  {
    id: "ts-6",
    date: "17 Aug 2025",
    taskSummary: "Created wireframes for HRMS",
    detailedTitle: "Initial wireframe exploration for employee self-service.",
    descriptionPoints: [
      "Sketched low-fidelity flows for profile, documents, and assets.",
    ],
    workDone: "Delivered initial low-fidelity wireframes.",
    pending: "Review from manager",
    pendingNote: "Review from manager scheduled for Monday.",
    loggedHours: "4h 00m",
    status: "Pending Review",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
  {
    id: "ts-7",
    date: "16 Aug 2025",
    taskSummary: "Designed dashboard UI",
    detailedTitle: "Refined charts and attendance summary cards.",
    descriptionPoints: [
      "Updated circular progress ring sizing and legend labels.",
    ],
    workDone: "Updated attendance and performance ring widgets.",
    pending: "Need stakeholder feedback",
    pendingNote: "Need stakeholder feedback on chart legends.",
    loggedHours: "5h 15m",
    status: "In Progress",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
  {
    id: "ts-8",
    date: "15 Aug 2025",
    taskSummary: "Conducted user testing (mock)",
    detailedTitle: "Prepared user testing script and prototype links.",
    descriptionPoints: [
      "Created interactive Figma prototype for timesheet actions.",
    ],
    workDone: "Finalized prototype and test script.",
    pending: "Report preparation pending",
    pendingNote: "Report preparation pending after sessions.",
    loggedHours: "4h 45m",
    status: "Completed",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
  {
    id: "ts-9",
    date: "14 Aug 2025",
    taskSummary: "Updated style guide",
    detailedTitle: "Documented modal spacing and form input styles.",
    descriptionPoints: [
      "Standardized modal headers, badges, and footer action alignment.",
    ],
    workDone: "Published updated modal specifications.",
    pending: "Color palette finalization",
    pendingNote: "Color palette finalization pending sign-off.",
    loggedHours: "3h 30m",
    status: "Completed",
    projectName: "HRMS Employee Portal",
    employeeId: "0903672",
    attachments: [],
    editHistory: [],
  },
]

const DATE_RANGE_OPTIONS = [
  "18 Aug 2025 – 24 Aug 2025",
  "11 Aug 2025 – 17 Aug 2025",
  "All Dates",
] as const

const STATUS_BADGE_CLASSES: Record<TimesheetStatus, string> = {
  "In Progress": "bg-[#EEF2FF] text-[#5B50EC] border-[#E0E7FF]",
  Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Pending Review": "bg-amber-50 text-amber-700 border-amber-200",
}

const STATUS_DOT_CLASSES: Record<TimesheetStatus, string> = {
  "In Progress": "bg-[#5B50EC]",
  Completed: "bg-emerald-500",
  "Pending Review": "bg-amber-500",
}

export default function ProductManagerTimesheetView() {
  const [entries, setEntries] = useState<HrTimesheetEntry[]>(INITIAL_TIMESHEETS)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRange, setSelectedRange] = useState<string>(
    DATE_RANGE_OPTIONS[0]
  )
  const [viewingEntry, setViewingEntry] = useState<HrTimesheetEntry | null>(
    null
  )
  const [editingEntry, setEditingEntry] = useState<HrTimesheetEntry | null>(
    null
  )
  const [deletingEntry, setDeletingEntry] = useState<HrTimesheetEntry | null>(
    null
  )

  const [editForm, setEditForm] = useState<{
    date: string
    loggedHours: string
    status: TimesheetStatus
    detailedTitle: string
    descriptionText: string
    workDone: string
    pendingNote: string
  }>({
    date: "",
    loggedHours: "",
    status: "In Progress",
    detailedTitle: "",
    descriptionText: "",
    workDone: "",
    pendingNote: "",
  })

  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return entries.filter((item) => {
      const matchesQuery =
        !query ||
        item.taskSummary.toLowerCase().includes(query) ||
        item.pending.toLowerCase().includes(query) ||
        item.date.toLowerCase().includes(query)

      if (!matchesQuery) return false

      if (selectedRange === "18 Aug 2025 – 24 Aug 2025") {
        const day = parseInt(item.date.split(" ")[0] || "0", 10)
        return day >= 14
      }
      if (selectedRange === "11 Aug 2025 – 17 Aug 2025") {
        const day = parseInt(item.date.split(" ")[0] || "0", 10)
        return day >= 11 && day <= 17
      }
      return true
    })
  }, [entries, searchQuery, selectedRange])

  const openEditModal = (entry: HrTimesheetEntry) => {
    setEditingEntry(entry)
    setEditForm({
      date: entry.date,
      loggedHours: entry.loggedHours,
      status: entry.status,
      detailedTitle: entry.detailedTitle,
      descriptionText: entry.descriptionPoints.join("\n"),
      workDone: entry.workDone,
      pendingNote: entry.pendingNote,
    })
  }

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingEntry) return

    const changes: string[] = []
    if (editForm.workDone !== editingEntry.workDone) {
      changes.push(`Updated Work Done - ${editForm.workDone}`)
    }
    if (editForm.pendingNote !== editingEntry.pendingNote) {
      changes.push(
        `Updated Pending Note - "${editingEntry.pendingNote}" -> "${editForm.pendingNote}"`
      )
    }
    if (editForm.status !== editingEntry.status) {
      changes.push(
        `Updated Status - "${editingEntry.status}" -> "${editForm.status}"`
      )
    }
    if (editForm.loggedHours !== editingEntry.loggedHours) {
      changes.push(
        `Updated Logged Hours - "${editingEntry.loggedHours}" -> "${editForm.loggedHours}"`
      )
    }
    if (changes.length === 0) {
      changes.push("Updated timesheet entry details.")
    }

    const now = new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date())

    const newHistoryItem: TimesheetEditHistoryItem = {
      id: `eh-${Date.now()}`,
      editedAt: now,
      isLatest: true,
      changes,
    }

    const updatedDescriptionPoints = editForm.descriptionText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)

    const updatedPendingShort =
      editForm.pendingNote.length > 35
        ? `${editForm.pendingNote.slice(0, 32)}...`
        : editForm.pendingNote || "None"

    setEntries((prev) =>
      prev.map((item) => {
        if (item.id !== editingEntry.id) return item
        const prevHistory = item.editHistory.map((h) => ({
          ...h,
          isLatest: false,
        }))
        return {
          ...item,
          date: editForm.date,
          loggedHours: editForm.loggedHours,
          status: editForm.status,
          detailedTitle: editForm.detailedTitle,
          descriptionPoints: updatedDescriptionPoints,
          workDone: editForm.workDone,
          pendingNote: editForm.pendingNote,
          pending: updatedPendingShort,
          editHistory: [newHistoryItem, ...prevHistory],
        }
      })
    )

    setEditingEntry(null)
  }

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id))
    if (viewingEntry?.id === id) setViewingEntry(null)
    if (editingEntry?.id === id) setEditingEntry(null)
    if (deletingEntry?.id === id) setDeletingEntry(null)
  }

  return (
    <div className="w-full max-w-full flex flex-col gap-4 sm:gap-5">
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4">
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-xs border border-gray-100 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center">
            <Layers size={18} />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Project Name</p>
            <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 truncate">
              HRMS Employee Portal
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xs border border-gray-100 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center">
            <UserSquare2 size={18} />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Employee ID</p>
            <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
              0903672
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-xs border border-gray-100 p-4 sm:p-5 flex flex-col justify-between gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center">
            <Users size={18} />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Manager</p>
            <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5 truncate">
              John Doe
            </p>
          </div>
        </div>

        <div className="sm:col-span-2 lg:col-span-5 bg-white rounded-2xl shadow-xs border border-gray-100 p-4 sm:p-5 grid grid-cols-2 divide-x divide-gray-100">
          <div className="pr-4 flex flex-col justify-between gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center">
              <Calendar size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">
                Project Start Date
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                18 Aug 2025
              </p>
            </div>
          </div>

          <div className="pl-4 sm:pl-6 flex flex-col justify-between gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center">
              <Calendar size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400">
                Project End Date
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                24 Aug 2025
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full bg-white rounded-2xl shadow-xs border border-gray-100 p-4 sm:p-6 flex flex-col gap-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
          Timesheets Log
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search timesheet tasks, e.g., wireframes, testing..."
              className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl text-slate-700 placeholder:text-slate-400 focus:outline-none focus:border-[#5B50EC]"
            />
          </div>

          <div className="relative inline-flex items-center">
            <Calendar
              size={15}
              className="absolute left-3.5 text-slate-600 pointer-events-none"
            />
            <select
              value={selectedRange}
              onChange={(e) => setSelectedRange(e.target.value)}
              className="appearance-none bg-white border border-gray-200 rounded-xl pl-9 pr-9 py-2 text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              {DATE_RANGE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="absolute right-3 text-slate-500 pointer-events-none"
            />
          </div>
        </div>

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[700px] text-left border-collapse">
            <thead>
              <tr className="bg-[#EFEBFD] text-slate-800 text-xs sm:text-sm font-semibold">
                <th className="py-3 px-4 rounded-l-xl">Date</th>
                <th className="py-3 px-4">Task Summary</th>
                <th className="py-3 px-4">Pending</th>
                <th className="py-3 px-4 rounded-r-xl">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs sm:text-sm text-slate-700">
              {filteredEntries.map((entry) => (
                <tr
                  key={entry.id}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-3.5 px-4 font-medium whitespace-nowrap">
                    {entry.date}
                  </td>
                  <td className="py-3.5 px-4">{entry.taskSummary}</td>
                  <td className="py-3.5 px-4 text-slate-600">
                    {entry.pending}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setViewingEntry(entry)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEBFD] text-[#5B50EC] hover:bg-[#E4DEFC] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Eye size={13} />
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => openEditModal(entry)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 text-slate-700 hover:bg-gray-200 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Pencil size={13} />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingEntry(entry)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-500 hover:bg-red-100 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Trash2 size={13} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredEntries.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="py-8 text-center text-sm text-slate-400"
                  >
                    No timesheet entries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {viewingEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
          onClick={() => setViewingEntry(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 sm:p-6 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Timesheet Details
                  </h3>
                  <p className="text-xs text-slate-400">
                    {viewingEntry.projectName} • {viewingEntry.employeeId}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEBFD] text-[#5B50EC] text-xs font-semibold">
                  <Eye size={13} />
                  View Mode
                </span>
                <button
                  type="button"
                  onClick={() => setViewingEntry(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="border border-gray-100 rounded-xl p-3 flex items-center gap-3 bg-slate-50/40">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 text-slate-500 flex items-center justify-center shrink-0">
                  <Calendar size={15} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Date
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    {viewingEntry.date}
                  </p>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl p-3 flex items-center gap-3 bg-slate-50/40">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 text-slate-500 flex items-center justify-center shrink-0">
                  <Clock size={15} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Logged Hours
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    {viewingEntry.loggedHours}
                  </p>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl p-3 flex items-center gap-3 bg-slate-50/40">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 text-slate-500 flex items-center justify-center shrink-0">
                  <FileText size={15} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Status
                  </p>
                  <span
                    className={`mt-0.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE_CLASSES[viewingEntry.status]}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT_CLASSES[viewingEntry.status]}`}
                    />
                    {viewingEntry.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 pb-2 border-b border-gray-100">
                <FileText size={15} className="text-[#5B50EC]" />
                Task Details
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Task Summary
                </p>
                <p className="text-sm font-bold text-slate-900 mt-1">
                  {viewingEntry.detailedTitle}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Task Description
                </p>
                <div className="border border-gray-100 rounded-xl p-3.5 bg-slate-50/50">
                  <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                    {viewingEntry.descriptionPoints.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl p-3.5 bg-emerald-50/70 border border-emerald-100">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                    Work Done
                  </p>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {viewingEntry.workDone}
                  </p>
                </div>

                <div className="rounded-xl p-3.5 bg-amber-50/70 border border-amber-100">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    Pending Note
                  </p>
                  <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                    {viewingEntry.pendingNote}
                  </p>
                </div>
              </div>

              {viewingEntry.attachments.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Attachments
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {viewingEntry.attachments.map((file, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EFEBFD] text-[#5B50EC] text-xs font-medium"
                      >
                        <Paperclip size={13} />
                        {file.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {viewingEntry.editHistory.length > 0 && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <History size={15} className="text-slate-600" />
                  Edit History ({viewingEntry.editHistory.length})
                </div>

                <div className="relative pl-5 space-y-3 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
                  {viewingEntry.editHistory.map((item) => (
                    <div key={item.id} className="relative">
                      <span
                        className={`absolute -left-5 top-3 w-3.5 h-3.5 rounded-full border-2 border-white ${
                          item.isLatest ? "bg-[#5B50EC]" : "bg-[#B7B0F7]"
                        }`}
                      />
                      <div className="border border-gray-100 rounded-xl p-3 bg-slate-50/40">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                            <Pencil size={12} className="text-slate-500" />
                            Edited – {item.editedAt}
                          </span>
                          {item.isLatest && (
                            <span className="px-2 py-0.5 rounded-full bg-[#5B50EC] text-white text-[10px] font-semibold">
                              Latest
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-semibold text-slate-500 mt-1.5">
                          Changes:
                        </p>
                        <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600">
                          {item.changes.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {editingEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
          onClick={() => setEditingEntry(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 sm:p-6 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <Pencil size={18} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Edit Timesheet
                  </h3>
                  <p className="text-xs text-slate-400">
                    Update your timesheet entry details
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="border border-[#ECE9FE] rounded-xl p-3 bg-[#FAF9FE]">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                  <Calendar size={14} className="text-[#5B50EC]" />
                  Date
                </label>
                <input
                  type="text"
                  value={editForm.date}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, date: e.target.value }))
                  }
                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="border border-[#ECE9FE] rounded-xl p-3 bg-[#FAF9FE]">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                  <Clock size={14} className="text-[#5B50EC]" />
                  Logged Hours
                </label>
                <input
                  type="text"
                  value={editForm.loggedHours}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      loggedHours: e.target.value,
                    }))
                  }
                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-[#5B50EC]"
                />
              </div>

              <div className="border border-[#ECE9FE] rounded-xl p-3 bg-[#FAF9FE]">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                  <FileText size={14} className="text-[#5B50EC]" />
                  Status
                </label>
                <select
                  value={editForm.status}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      status: e.target.value as TimesheetStatus,
                    }))
                  }
                  className="w-full bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:outline-none focus:border-[#5B50EC]"
                >
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Pending Review">Pending Review</option>
                </select>
              </div>
            </div>

            <div className="border border-gray-100 rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-800 pb-2 border-b border-gray-100">
                <FileText size={15} className="text-[#5B50EC]" />
                Task Details
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Task Title / Summary
                </label>
                <input
                  type="text"
                  value={editForm.detailedTitle}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      detailedTitle: e.target.value,
                    }))
                  }
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#5B50EC] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Detailed Description
                </label>
                <textarea
                  rows={4}
                  value={editForm.descriptionText}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      descriptionText: e.target.value,
                    }))
                  }
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#5B50EC] focus:bg-white resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Work Done
                  </label>
                  <textarea
                    rows={3}
                    value={editForm.workDone}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        workDone: e.target.value,
                      }))
                    }
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#5B50EC] resize-y"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pending Note
                  </label>
                  <textarea
                    rows={3}
                    value={editForm.pendingNote}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        pendingNote: e.target.value,
                      }))
                    }
                    className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#5B50EC] resize-y"
                  />
                </div>
              </div>

              {editingEntry.attachments.length > 0 && (
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                    <Paperclip size={13} />
                    Attachments
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {editingEntry.attachments.map((file, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-gray-200"
                      >
                        <span className="px-2 py-1 rounded-lg bg-[#EFEBFD] text-[#5B50EC] text-[10px] font-bold uppercase">
                          {file.name.split(".").pop() || "FILE"}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-800">
                            {file.name}
                          </p>
                          {(file.size || file.uploadedAt) && (
                            <p className="text-[10px] text-slate-400">
                              {[file.size, file.uploadedAt]
                                .filter(Boolean)
                                .join(" • ")}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {editingEntry.editHistory.length > 0 && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                  <History size={15} className="text-slate-600" />
                  Edit History ({editingEntry.editHistory.length})
                </div>

                <div className="relative pl-5 space-y-3 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
                  {editingEntry.editHistory.map((item) => (
                    <div key={item.id} className="relative">
                      <span
                        className={`absolute -left-5 top-3 w-3.5 h-3.5 rounded-full border-2 border-white ${
                          item.isLatest ? "bg-[#5B50EC]" : "bg-[#B7B0F7]"
                        }`}
                      />
                      <div className="border border-gray-100 rounded-xl p-3 bg-slate-50/40">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                            <Pencil size={12} className="text-slate-500" />
                            Edited – {item.editedAt}
                          </span>
                          {item.isLatest && (
                            <span className="px-2 py-0.5 rounded-full bg-[#5B50EC] text-white text-[10px] font-semibold">
                              Latest
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-semibold text-slate-500 mt-1.5">
                          Changes:
                        </p>
                        <ul className="mt-1 space-y-0.5 text-[11px] text-slate-600">
                          {item.changes.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-gray-100">
              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="px-4 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-gray-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
              >
                Update Timesheet
              </button>
            </div>
          </form>
        </div>
      )}

      {deletingEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
          onClick={() => setDeletingEntry(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 sm:p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <AlertTriangle size={18} />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    Delete Timesheet
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                    Are you sure you want to delete this timesheet entry? This
                    action cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDeletingEntry(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            <div className="border border-gray-100 rounded-xl divide-y divide-gray-100 bg-slate-50/40">
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                  <Layers size={14} className="text-[#5B50EC]" />
                  Task Summary
                </span>
                <span className="text-xs font-bold text-slate-900 text-right truncate max-w-[200px]">
                  {deletingEntry.taskSummary}
                </span>
              </div>

              <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                  <Info size={14} className="text-slate-400" />
                  Current Status
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${STATUS_BADGE_CLASSES[deletingEntry.status]}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT_CLASSES[deletingEntry.status]}`}
                  />
                  {deletingEntry.status}
                </span>
              </div>
            </div>

            <div className="bg-red-50/80 border border-red-100 rounded-xl p-3 flex items-start gap-2.5 text-xs text-red-600">
              <AlertTriangle size={15} className="shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Deleting this timesheet entry will permanently remove the logged
                hours, task details, and edit history.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setDeletingEntry(null)}
                className="px-4 py-2 rounded-xl border border-[#5B50EC]/30 text-xs sm:text-sm font-semibold text-[#5B50EC] hover:bg-[#EFEBFD]/50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deletingEntry.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
