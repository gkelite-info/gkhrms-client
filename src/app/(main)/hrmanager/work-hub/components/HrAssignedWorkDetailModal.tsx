"use client"

import React, { useEffect } from "react"
import {
  X,
  FolderSimple,
  CalendarBlank,
  Flag,
  Sparkle,
  Paperclip,
  DownloadSimple,
} from "phosphor-react"
import { WorkBagIcon } from "../../../chairman/work-hub/components/WorkManagementView"
import {
  HrAttachment,
  HrWorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from "../hrWorkHubData"

interface HrAssignedWorkDetailModalProps {
  item: HrWorkItem | null
  onClose: () => void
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

function getStatusPill(status: WorkItemStatus): {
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

function getAttachmentBadge(fileType: HrAttachment["fileType"]): {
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

export default function HrAssignedWorkDetailModal({
  item,
  onClose,
}: HrAssignedWorkDetailModalProps) {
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

  const statusStyles = getStatusPill(item.status)
  const assignees = item.assignees ?? ["Amit Sharma", "Priya Kulkarni"]
  const attachments: HrAttachment[] = item.attachments ?? [
    {
      id: "default-hr-aw-att",
      name: "Work Details.pdf",
      size: "2.4 MB",
      fileType: "pdf",
    },
  ]

  const handleDownloadAttachment = (attachment: HrAttachment) => {
    const content = [
      `Work Item: ${item.title}`,
      `Category: ${item.category}`,
      `Assigned To: ${assignees.join(", ")}`,
      `Start Date: ${item.startDate}`,
      `Due Date: ${item.dueDate}`,
      `Priority: ${item.priority}`,
      `Status: ${item.status}`,
      "",
      `Description:`,
      item.description,
    ].join("\n")

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = attachment.name
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg max-h-[84vh] bg-white rounded-3xl border border-gray-100 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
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
                {item.category}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2 rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-start gap-3">
              <span className="text-gray-500 mt-0.5 shrink-0">
                <WorkBagIcon size={16} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 font-medium">
                  Assigned To
                </p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {assignees.map((person) => (
                    <span
                      key={person}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold"
                    >
                      {person}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-start gap-3">
              <CalendarBlank
                size={16}
                className="text-gray-500 mt-0.5 shrink-0"
              />
              <div>
                <p className="text-[11px] text-gray-400 font-medium">
                  Start Date
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  {item.startDate}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-start gap-3">
              <CalendarBlank
                size={16}
                className="text-gray-500 mt-0.5 shrink-0"
              />
              <div>
                <p className="text-[11px] text-gray-400 font-medium">
                  Due Date
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  {item.dueDate}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-start gap-3">
              <Flag size={16} className="text-gray-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400 font-medium">
                  Priority
                </p>
                <span
                  className={`mt-1 inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${getPriorityBadge(
                    item.priority
                  )}`}
                >
                  {item.priority}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3 flex items-start gap-3">
              <Sparkle size={16} className="text-gray-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] text-gray-400 font-medium">Status</p>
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

          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
              <Paperclip size={15} weight="bold" className="text-gray-500" />
              <span>Work Details</span>
            </div>

            <div className="space-y-2">
              {attachments.map((attachment) => {
                const badge = getAttachmentBadge(attachment.fileType)
                return (
                  <div
                    key={attachment.id}
                    className="rounded-2xl border border-gray-100 bg-gray-50/50 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl ${badge.bgClass} text-white text-[11px] font-bold flex items-center justify-center shrink-0`}
                      >
                        {badge.label}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-900 truncate">
                          {attachment.name}
                        </p>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {attachment.size}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDownloadAttachment(attachment)}
                      aria-label={`Download ${attachment.name}`}
                      className="w-8 h-8 rounded-xl border border-gray-200 bg-white text-gray-600 hover:text-[#5B50EC] hover:border-[#5B50EC]/30 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <DownloadSimple size={15} weight="bold" />
                    </button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center justify-end gap-2.5 px-6 py-4 border-t border-gray-100">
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
