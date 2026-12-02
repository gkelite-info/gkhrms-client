"use client"

import React, { useEffect } from "react"
import {
  X,
  FolderSimple,
  User,
  UsersThree,
  Stack,
  CalendarBlank,
  Flag,
  Activity,
  ChatText,
  Paperclip,
  DownloadSimple,
} from "phosphor-react"
import {
  WorkAttachment,
  WorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from "./workManagementData"

interface AssignedWorkDetailModalProps {
  item: WorkItem | null
  onClose: () => void
}

function getInitialsColor(initials: string): string {
  switch (initials) {
    case "AR":
      return "bg-rose-100 text-rose-600"
    case "PS":
      return "bg-indigo-100 text-indigo-600"
    case "VK":
      return "bg-emerald-100 text-emerald-600"
    case "ND":
      return "bg-purple-100 text-purple-600"
    default:
      return "bg-sky-100 text-sky-600"
  }
}

function getPriorityBadge(priority: WorkItemPriority): string {
  switch (priority) {
    case "High":
      return "bg-rose-50 text-rose-600"
    case "Medium":
      return "bg-amber-50 text-amber-600"
    case "Low":
      return "bg-[#F3F1FE] text-[#5B50EC]"
  }
}

function getStatusBadge(status: WorkItemStatus): {
  pill: string
  dot: string
} {
  switch (status) {
    case "In Progress":
      return { pill: "bg-sky-50 text-sky-600", dot: "bg-sky-500" }
    case "Pending":
      return { pill: "bg-amber-50 text-amber-600", dot: "bg-amber-500" }
    case "Completed":
      return { pill: "bg-emerald-50 text-emerald-600", dot: "bg-emerald-500" }
  }
}

function getAttachmentBadge(fileType: WorkAttachment["fileType"]): {
  label: string
  bgClass: string
} {
  switch (fileType) {
    case "pdf":
      return { label: "PDF", bgClass: "bg-rose-500" }
    case "xls":
      return { label: "XLS", bgClass: "bg-emerald-600" }
    case "doc":
      return { label: "DOC", bgClass: "bg-[#5B50EC]" }
  }
}

export default function AssignedWorkDetailModal({
  item,
  onClose,
}: AssignedWorkDetailModalProps) {
  useEffect(() => {
    if (!item) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  const statusStyles = getStatusBadge(item.status)
  const attachments: WorkAttachment[] = item.attachments ?? [
    {
      id: "default-att",
      name: "Work Details.pdf",
      size: "2.4 MB",
      fileType: "pdf",
    },
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl max-h-[84vh] bg-white rounded-3xl border border-gray-100 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="shrink-0 flex items-center justify-between gap-4 px-6 pt-5 pb-3">
          <h3 className="text-lg font-bold text-gray-900 tracking-tight">
            Assigned Work Details
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assigned work details"
            className="w-8 h-8 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-6 py-2 space-y-5">
          <div className="rounded-2xl bg-[#F3F1FE]/60 border border-[#5B50EC]/10 p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white border border-gray-100 text-[#5B50EC] flex items-center justify-center shrink-0 shadow-2xs">
              <FolderSimple size={20} weight="bold" />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm sm:text-base font-bold text-gray-900 truncate">
                {item.title}
              </h4>
              <p className="text-xs text-gray-500 mt-0.5 truncate">
                Project: {item.project}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <User size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Assigned To
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5 truncate">
                  {item.assignee?.name ?? "Unassigned"}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <UsersThree size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Role / Team
                </p>
                <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold">
                  {item.assignmentType ?? "Project Manager"}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <Stack size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Allocation Source
                </p>
                <span className="mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold">
                  {item.allocationSource ?? "Work Split"}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <CalendarBlank size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Start Date
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  {item.startDate}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <CalendarBlank size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Due Date
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  {item.dueDate}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <Flag size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Priority
                </p>
                {item.priority ? (
                  <span
                    className={`mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getPriorityBadge(
                      item.priority
                    )}`}
                  >
                    {item.priority !== "High" && (
                      <Flag size={11} weight="bold" />
                    )}
                    <span>{item.priority}</span>
                  </span>
                ) : (
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">
                    Normal
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center gap-3">
              <Activity size={16} className="text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Current Status
                </p>
                <span
                  className={`mt-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyles.pill}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`}
                  />
                  <span>{item.status}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-900">
              <ChatText size={16} weight="bold" className="text-gray-700" />
              <span>Latest Update</span>
            </div>

            <div className="rounded-2xl bg-[#F8F8FD] border border-gray-100 p-4 flex items-start gap-3">
              {item.assignee?.isTeam ? (
                <div className="w-8 h-8 rounded-full bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <UsersThree size={15} weight="bold" />
                </div>
              ) : (
                <div
                  className={`w-8 h-8 rounded-full text-[11px] font-bold flex items-center justify-center shrink-0 ${getInitialsColor(
                    item.assignee?.initials ?? "AR"
                  )}`}
                >
                  {item.assignee?.initials ??
                    item.assignee?.name?.slice(0, 2).toUpperCase() ??
                    "NA"}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-xs font-bold text-gray-900">
                    {item.assignee?.name ?? "Assignee"}
                  </span>
                  <span className="text-[11px] text-gray-400">
                    Updated on{" "}
                    {item.latestUpdate?.timestamp ?? "03 Dec 2026, 04:20 PM"}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {item.latestUpdate?.message ?? item.description}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 pb-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-900">
              <Paperclip size={16} weight="bold" className="text-gray-700" />
              <span>Project / Reference Files</span>
            </div>

            <div className="space-y-2">
              {attachments.map((att) => {
                const badge = getAttachmentBadge(att.fileType)
                return (
                  <div
                    key={att.id}
                    className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-xl ${badge.bgClass} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}
                      >
                        {badge.label}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-[13px] font-bold text-gray-900 truncate">
                          {att.name}
                        </p>
                        <p className="text-[11px] text-gray-400">{att.size}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`Download ${att.name}`}
                      className="w-8 h-8 rounded-xl border border-gray-100 text-gray-500 hover:text-[#5B50EC] hover:bg-[#F3F1FE] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                    >
                      <DownloadSimple size={16} weight="bold" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="shrink-0 px-6 py-3.5 border-t border-gray-100 flex justify-end bg-white">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
