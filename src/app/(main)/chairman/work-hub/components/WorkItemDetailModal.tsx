"use client"

import React, { useEffect, useState } from "react"
import {
  X,
  Stack,
  CalendarBlank,
  Flag,
  CaretDown,
  FileText,
  ListBullets,
  Paperclip,
  DownloadSimple,
  Check,
} from "phosphor-react"
import {
  WorkAttachment,
  WorkCheckpoint,
  WorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from "./workManagementData"

interface WorkItemDetailModalProps {
  item: WorkItem | null
  onClose: () => void
  onStatusChange: (id: string, status: WorkItemStatus) => void
  onToggleCheckpoint: (itemId: string, checkpointId: string) => void
}

const STATUS_OPTIONS: WorkItemStatus[] = [
  "In Progress",
  "Pending",
  "Completed",
]

function getStatusPillClasses(status: WorkItemStatus): {
  pill: string
  dot: string
} {
  switch (status) {
    case "In Progress":
      return {
        pill: "bg-[#F3F1FE] text-[#5B50EC] border-[#5B50EC]/20 hover:bg-[#EAE6FD]",
        dot: "bg-[#5B50EC]",
      }
    case "Completed":
      return {
        pill: "bg-emerald-50 text-emerald-700 border-emerald-200/70 hover:bg-emerald-100/70",
        dot: "bg-emerald-500",
      }
    case "Pending":
      return {
        pill: "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200/60",
        dot: "bg-gray-500",
      }
  }
}

function getPriorityBadgeClasses(priority: WorkItemPriority): string {
  switch (priority) {
    case "High":
      return "bg-rose-50 text-rose-600 border-rose-200/60"
    case "Medium":
      return "bg-[#F3F1FE] text-[#5B50EC] border-[#5B50EC]/15"
    case "Low":
      return "bg-sky-50 text-sky-600 border-sky-200/60"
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

export default function WorkItemDetailModal({
  item,
  onClose,
  onStatusChange,
  onToggleCheckpoint,
}: WorkItemDetailModalProps) {
  const [isStatusMenuOpen, setIsStatusMenuOpen] = useState(false)

  useEffect(() => {
    setIsStatusMenuOpen(false)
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

  const checkpoints: WorkCheckpoint[] = item.checkpoints ?? []
  const attachments: WorkAttachment[] = item.attachments ?? []
  const statusStyles = getStatusPillClasses(item.status)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[76vh] bg-white rounded-3xl border border-gray-100 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(event) => {
          event.stopPropagation()
          if (isStatusMenuOpen) setIsStatusMenuOpen(false)
        }}
      >
        <div className="shrink-0 flex items-start justify-between gap-4 px-6 sm:px-7 pt-5 pb-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Stack size={22} weight="bold" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight leading-snug">
                Work Details
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5 truncate">
                {item.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close work details"
            className="w-8 h-8 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-7 py-3 space-y-5">
          <div className="rounded-2xl border border-gray-100 bg-white px-4 py-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 items-center">
            <div className="flex items-center gap-2.5 min-w-0 lg:border-r lg:border-gray-100 lg:pr-3">
              <CalendarBlank
                size={17}
                weight="bold"
                className="text-[#5B50EC] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-gray-400">Project</p>
                <p className="text-xs font-bold text-gray-900 mt-0.5 leading-snug">
                  {item.project}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 min-w-0 lg:border-r lg:border-gray-100 lg:pr-3">
              <CalendarBlank
                size={17}
                weight="bold"
                className="text-[#5B50EC] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-gray-400">
                  Start Date
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  {item.startDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 min-w-0 lg:border-r lg:border-gray-100 lg:pr-3">
              <CalendarBlank
                size={17}
                weight="bold"
                className="text-[#5B50EC] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-gray-400">
                  Due Date
                </p>
                <p className="text-xs font-bold text-gray-900 mt-0.5">
                  {item.dueDate}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 min-w-0 lg:border-r lg:border-gray-100 lg:pr-3">
              <Flag
                size={17}
                weight="bold"
                className="text-[#5B50EC] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-gray-400">
                  Priority
                </p>
                {item.priority ? (
                  <span
                    className={`mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${getPriorityBadgeClasses(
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

            <div className="min-w-0 col-span-2 sm:col-span-1">
              <p className="text-[11px] font-medium text-gray-400">Status</p>
              <div className="relative mt-1 inline-block">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    setIsStatusMenuOpen((prev) => !prev)
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold transition-colors cursor-pointer ${statusStyles.pill}`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`}
                  />
                  <span>{item.status}</span>
                  <CaretDown size={11} weight="bold" />
                </button>

                {isStatusMenuOpen && (
                  <div
                    className="absolute left-0 sm:right-0 sm:left-auto mt-1.5 w-36 rounded-xl bg-white border border-gray-100 shadow-lg py-1 z-30"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {STATUS_OPTIONS.map((statusOption) => (
                      <button
                        key={statusOption}
                        type="button"
                        onClick={() => {
                          onStatusChange(item.id, statusOption)
                          setIsStatusMenuOpen(false)
                        }}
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
            </div>
          </div>

          <div className="space-y-1.5 pt-4 border-t border-gray-100">
            <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
              <FileText size={16} weight="bold" className="text-[#5B50EC]" />
              <span>Description</span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <ListBullets
                  size={16}
                  weight="bold"
                  className="text-[#5B50EC]"
                />
                <span>Key Checkpoints ({checkpoints.length})</span>
              </div>

              {checkpoints.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-200 px-4 py-5 text-center text-xs text-gray-400">
                  No checkpoints added yet.
                </div>
              ) : (
                <div className="space-y-2">
                  {checkpoints.map((checkpoint) => {
                    const isDone = checkpoint.status === "Completed"
                    return (
                      <button
                        key={checkpoint.id}
                        type="button"
                        onClick={() =>
                          onToggleCheckpoint(item.id, checkpoint.id)
                        }
                        className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-colors text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                              isDone
                                ? "bg-emerald-600 border-emerald-600 text-white"
                                : "bg-white border-gray-300"
                            }`}
                          >
                            {isDone && <Check size={11} weight="bold" />}
                          </span>
                          <span className="text-xs sm:text-[13px] font-medium text-gray-800 truncate">
                            {checkpoint.title}
                          </span>
                        </div>

                        <span
                          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            isDone
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-amber-50 text-amber-600"
                          }`}
                        >
                          {checkpoint.status}
                        </span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <Paperclip
                  size={16}
                  weight="bold"
                  className="text-[#5B50EC]"
                />
                <span>Attachments ({attachments.length})</span>
              </div>

              {attachments.length === 0 ? (
                <div className="rounded-xl border border-dashed border-gray-200 px-4 py-5 text-center text-xs text-gray-400">
                  No attachments available.
                </div>
              ) : (
                <div className="space-y-2">
                  {attachments.map((attachment) => {
                    const badge = getAttachmentBadge(attachment.fileType)
                    return (
                      <div
                        key={attachment.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border border-gray-100 bg-white hover:border-gray-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-9 h-9 rounded-xl ${badge.bgClass} text-white text-[10px] font-bold flex items-center justify-center shrink-0`}
                          >
                            {badge.label}
                          </div>
                          <div className="min-w-0 flex items-baseline gap-1.5">
                            <span className="text-xs sm:text-[13px] font-semibold text-gray-900 truncate">
                              {attachment.name}
                            </span>
                            <span className="text-xs text-gray-400 shrink-0">
                              ({attachment.size})
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          aria-label={`Download ${attachment.name}`}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-[#5B50EC] hover:bg-[#F3F1FE] transition-colors shrink-0 cursor-pointer"
                        >
                          <DownloadSimple size={16} weight="bold" />
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 px-6 sm:px-7 py-3.5 border-t border-gray-100 flex justify-end bg-white">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
