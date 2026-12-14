"use client"

import {
  FileText,
  Eye,
  X,
  Calendar,
  Clock,
  Paperclip,
  History,
  Pencil,
} from "lucide-react"
import { AttendanceRecord } from "@/app/(main)/teamlead/components/attendanceData"

interface HrTimesheetDetailsModalProps {
  record: AttendanceRecord | null
  onClose: () => void
}

const DEFAULT_DESCRIPTION_POINTS = [
  "Created detailed wireframes for the Timesheet screen (list, create, edit, view).",
  "Implemented the frontend using React (table, filters and actions - View/Edit/Delete).",
  "Integrated timesheet APIs (create, update, delete, get by date range).",
  "Performed unit testing and fixed UI/validation issues.",
]

const DEFAULT_EDIT_HISTORY = [
  {
    id: "edit-1",
    editedAt: "22 Aug 2025, 05:42 PM",
    isLatest: true,
    changes: [
      "Updated Work Done – added API integration and testing.",
      'Updated Pending Note – "Review from team" → "Review from manager".',
    ],
  },
  {
    id: "edit-2",
    editedAt: "22 Aug 2025, 03:10 PM",
    isLatest: false,
    changes: [
      'Updated Work Done – "Created initial wireframe" → "Designed and implemented the Timesheet module".',
    ],
  },
  {
    id: "edit-3",
    editedAt: "22 Aug 2025, 11:25 AM",
    isLatest: false,
    changes: ["Created timesheet entry and attached UI mockup."],
  },
]

export default function HrTimesheetDetailsModal({
  record,
  onClose,
}: HrTimesheetDetailsModalProps) {
  if (!record) return null

  const statusLabel =
    record.status === "offline"
      ? "Absent"
      : record.status === "warning"
      ? "Pending"
      : "In Progress"

  const statusBadgeClass =
    record.status === "offline"
      ? "bg-red-50 text-red-600 border-red-200"
      : record.status === "warning"
      ? "bg-amber-50 text-amber-600 border-amber-200"
      : "bg-indigo-50 text-indigo-600 border-indigo-200"

  const statusDotClass =
    record.status === "offline"
      ? "bg-red-500"
      : record.status === "warning"
      ? "bg-amber-500"
      : "bg-indigo-500"

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto custom-scrollbar bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 sm:p-6 flex flex-col gap-4 sm:gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="w-10 h-10 rounded-xl bg-[#EFEBFD] text-[#5B50EC] flex items-center justify-center shrink-0">
              <FileText size={18} />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Timesheet Details
              </h3>
              <p className="text-xs text-slate-400 truncate">
                HRMS Portal Revamp • {record.employeeId}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFEBFD] text-[#5B50EC] text-xs font-semibold">
              <Eye size={13} />
              View Mode
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-gray-100 cursor-pointer"
              aria-label="Close timesheet details"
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
                {record.date}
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
                {record.effectiveHours}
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
                className={`mt-0.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${statusBadgeClass}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${statusDotClass}`} />
                {statusLabel}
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
              Designed and implemented the Timesheet module (UI + API) for Employee Portal.
            </p>
          </div>

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Task Description
            </p>
            <div className="border border-gray-100 rounded-xl p-3.5 bg-slate-50/50">
              <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
                {DEFAULT_DESCRIPTION_POINTS.map((point, idx) => (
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
                UI design, frontend implementation, API integration and testing.
              </p>
            </div>

            <div className="rounded-xl p-3.5 bg-amber-50/70 border border-amber-100">
              <p className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Pending Note
              </p>
              <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                Review from manager and incorporate the UI feedback (update filter and date range behavior).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Attachments
            </span>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EFEBFD] text-[#5B50EC] text-xs font-medium">
                <Paperclip size={13} />
                Timesheet_UI_Mockup.png
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <History size={15} className="text-slate-600" />
            Edit History ({DEFAULT_EDIT_HISTORY.length})
          </div>

          <div className="relative pl-5 space-y-3 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gray-200">
            {DEFAULT_EDIT_HISTORY.map((item) => (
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
      </div>
    </div>
  )
}
