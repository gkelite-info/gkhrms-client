"use client"

import React, { useEffect, useRef, useState } from "react"
import {
  X,
  Stack,
  CalendarBlank,
  Flag,
  Lightning,
  CaretDown,
  ListBullets,
  Trash,
  Plus,
  Paperclip,
  UploadSimple,
  Check,
} from "phosphor-react"
import {
  WorkAttachment,
  WorkCheckpoint,
  WorkItem,
  WorkItemPriority,
  WorkItemStatus,
} from "./workManagementData"

interface AddWorkModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (newItem: WorkItem) => void
  projects: string[]
}

interface DraftCheckpoint {
  id: string
  title: string
  completed: boolean
}

const DEFAULT_PROJECTS = [
  "GK Gym Life Revamp",
  "Finance Strategy",
  "HR Expansion",
  "Business Growth",
  "HRMS Portal Enhancement",
  "Operations Review",
]

const CHECKPOINT_PLACEHOLDERS = [
  "Review expansion locations",
  "Review estimated cost",
  "Review hiring impact",
]

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return ""
  const parsed = new Date(`${isoDate}T00:00:00`)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

function getAttachmentType(fileName: string): WorkAttachment["fileType"] {
  const lower = fileName.toLowerCase()
  if (lower.endsWith(".xls") || lower.endsWith(".xlsx") || lower.endsWith(".csv")) {
    return "xls"
  }
  if (lower.endsWith(".doc") || lower.endsWith(".docx")) {
    return "doc"
  }
  return "pdf"
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function AddWorkModal({
  isOpen,
  onClose,
  onSave,
  projects,
}: AddWorkModalProps) {
  const [title, setTitle] = useState("")
  const [project, setProject] = useState("")
  const [startDate, setStartDate] = useState("")
  const [dueDate, setDueDate] = useState("")
  const [priority, setPriority] = useState<"" | WorkItemPriority>("")
  const [status, setStatus] = useState<WorkItemStatus>("Pending")
  const [description, setDescription] = useState("")
  const [checkpoints, setCheckpoints] = useState<DraftCheckpoint[]>([
    { id: "draft-1", title: "", completed: false },
    { id: "draft-2", title: "", completed: false },
    { id: "draft-3", title: "", completed: false },
  ])
  const [attachments, setAttachments] = useState<WorkAttachment[]>([])
  const [errorMessage, setErrorMessage] = useState("")
  const [isDragging, setIsDragging] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const projectOptions =
    projects.length > 0 ? projects : DEFAULT_PROJECTS

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const resetForm = () => {
    setTitle("")
    setProject("")
    setStartDate("")
    setDueDate("")
    setPriority("")
    setStatus("Pending")
    setDescription("")
    setCheckpoints([
      { id: "draft-1", title: "", completed: false },
      { id: "draft-2", title: "", completed: false },
      { id: "draft-3", title: "", completed: false },
    ])
    setAttachments([])
    setErrorMessage("")
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleAddCheckpoint = () => {
    setCheckpoints((prev) => [
      ...prev,
      { id: `draft-${Date.now()}`, title: "", completed: false },
    ])
  }

  const handleCheckpointChange = (id: string, value: string) => {
    setCheckpoints((prev) =>
      prev.map((cp) => (cp.id === id ? { ...cp, title: value } : cp))
    )
  }

  const handleCheckpointToggle = (id: string) => {
    setCheckpoints((prev) =>
      prev.map((cp) =>
        cp.id === id ? { ...cp, completed: !cp.completed } : cp
      )
    )
  }

  const handleRemoveCheckpoint = (id: string) => {
    setCheckpoints((prev) => prev.filter((cp) => cp.id !== id))
  }

  const handleFilesAdded = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const nextAttachments: WorkAttachment[] = Array.from(fileList).map(
      (file, index) => ({
        id: `att-${Date.now()}-${index}`,
        name: file.name,
        size: formatFileSize(file.size),
        fileType: getAttachmentType(file.name),
      })
    )
    setAttachments((prev) => [...prev, ...nextAttachments])
  }

  const handleRemoveAttachment = (id: string) => {
    setAttachments((prev) => prev.filter((att) => att.id !== id))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    if (!title.trim() || !project || !startDate || !dueDate || !priority) {
      setErrorMessage("Please fill in all required fields marked with *.")
      return
    }

    const formattedCheckpoints: WorkCheckpoint[] = checkpoints
      .filter((cp) => cp.title.trim() !== "")
      .map((cp, index) => ({
        id: `cp-${Date.now()}-${index}`,
        title: cp.title.trim(),
        status: cp.completed ? "Completed" : "Pending",
      }))

    const newItem: WorkItem = {
      id: `work-${Date.now()}`,
      title: title.trim(),
      project,
      startDate: formatDisplayDate(startDate),
      dueDate: formatDisplayDate(dueDate),
      status,
      priority,
      description:
        description.trim() || "No description provided for this work item.",
      checkpoints: formattedCheckpoints,
      attachments,
    }

    onSave(newItem)
    resetForm()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-[2px] p-4"
      onClick={handleClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-2xl max-h-[84vh] bg-white rounded-3xl border border-gray-100 shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="shrink-0 flex items-center justify-between gap-4 px-6 sm:px-7 pt-5 pb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Stack size={20} weight="bold" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">
              Add Work
            </h3>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close add work modal"
            className="w-8 h-8 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-7 py-3 space-y-4">
          {errorMessage && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2 text-xs font-medium text-rose-600">
              {errorMessage}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Work Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(event) => {
                setTitle(event.target.value)
                if (errorMessage) setErrorMessage("")
              }}
              placeholder="Enter work title"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Project <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <select
                value={project}
                onChange={(event) => {
                  setProject(event.target.value)
                  if (errorMessage) setErrorMessage("")
                }}
                className={`w-full appearance-none px-3.5 py-2.5 pr-9 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all cursor-pointer ${
                  project ? "text-gray-900" : "text-gray-400"
                }`}
              >
                <option value="">Select project</option>
                {projectOptions.map((proj) => (
                  <option key={proj} value={proj} className="text-gray-900">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                  type={startDate ? "date" : "text"}
                  value={startDate}
                  placeholder="Select date"
                  onFocus={(event) => {
                    event.currentTarget.type = "date"
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.value) {
                      event.currentTarget.type = "text"
                    }
                  }}
                  onChange={(event) => {
                    setStartDate(event.target.value)
                    if (errorMessage) setErrorMessage("")
                  }}
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all ${
                    startDate ? "text-gray-900" : "text-gray-400"
                  }`}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Due Date <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <CalendarBlank
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
                <input
                  type={dueDate ? "date" : "text"}
                  value={dueDate}
                  placeholder="Select date"
                  onFocus={(event) => {
                    event.currentTarget.type = "date"
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.value) {
                      event.currentTarget.type = "text"
                    }
                  }}
                  onChange={(event) => {
                    setDueDate(event.target.value)
                    if (errorMessage) setErrorMessage("")
                  }}
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all ${
                    dueDate ? "text-gray-900" : "text-gray-400"
                  }`}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-gray-800">
                Priority <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Flag
                  size={15}
                  weight="bold"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5B50EC] pointer-events-none"
                />
                <select
                  value={priority}
                  onChange={(event) => {
                    setPriority(event.target.value as "" | WorkItemPriority)
                    if (errorMessage) setErrorMessage("")
                  }}
                  className={`w-full appearance-none pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all cursor-pointer ${
                    priority ? "text-gray-900" : "text-gray-400"
                  }`}
                >
                  <option value="">Select priority</option>
                  <option value="High" className="text-gray-900">
                    High
                  </option>
                  <option value="Medium" className="text-gray-900">
                    Medium
                  </option>
                  <option value="Low" className="text-gray-900">
                    Low
                  </option>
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
                Status <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lightning
                  size={15}
                  weight="bold"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5B50EC] pointer-events-none"
                />
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as WorkItemStatus)
                  }
                  className="w-full appearance-none pl-9 pr-9 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all cursor-pointer"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <CaretDown
                  size={14}
                  weight="bold"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-gray-800">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter work description..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-2 focus:ring-[#5B50EC]/10 transition-all resize-none"
            />
          </div>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
              <ListBullets
                size={16}
                weight="bold"
                className="text-[#5B50EC]"
              />
              <span>Key Checkpoints / Milestones</span>
            </div>

            <div className="space-y-2">
              {checkpoints.map((checkpoint, index) => (
                <div
                  key={checkpoint.id}
                  className="flex items-center gap-2.5"
                >
                  <button
                    type="button"
                    onClick={() => handleCheckpointToggle(checkpoint.id)}
                    aria-label="Toggle checkpoint completion"
                    className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                      checkpoint.completed
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    {checkpoint.completed && <Check size={11} weight="bold" />}
                  </button>

                  <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 bg-white focus-within:border-[#5B50EC]">
                    <input
                      type="text"
                      value={checkpoint.title}
                      onChange={(event) =>
                        handleCheckpointChange(
                          checkpoint.id,
                          event.target.value
                        )
                      }
                      placeholder={
                        CHECKPOINT_PLACEHOLDERS[index] ??
                        `Checkpoint ${index + 1}`
                      }
                      className="w-full text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none bg-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveCheckpoint(checkpoint.id)}
                      aria-label="Remove checkpoint"
                      className="text-gray-400 hover:text-rose-500 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash size={14} weight="bold" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddCheckpoint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
            >
              <Plus size={13} weight="bold" />
              <span>Add Checkpoint</span>
            </button>
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-900">
              <Paperclip
                size={15}
                weight="bold"
                className="text-[#5B50EC]"
              />
              <span>Attachments (Optional)</span>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
              onChange={(event) => handleFilesAdded(event.target.files)}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(event) => {
                event.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(event) => {
                event.preventDefault()
                setIsDragging(false)
                handleFilesAdded(event.dataTransfer.files)
              }}
              className={`rounded-2xl border border-dashed p-5 text-center transition-colors cursor-pointer ${
                isDragging
                  ? "border-[#5B50EC] bg-[#F3F1FE]/50"
                  : "border-gray-200 bg-gray-50/30 hover:border-[#5B50EC]/50"
              }`}
            >
              <UploadSimple
                size={20}
                weight="bold"
                className="mx-auto text-[#5B50EC]"
              />
              <p className="text-xs text-gray-600 mt-1.5">
                <span className="font-bold text-gray-900">Upload files</span>{" "}
                or drag and drop
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                PDF, DOC, XLS, PPT (Max 10 MB)
              </p>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-1.5">
                {attachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gray-100 bg-gray-50/50 text-xs"
                  >
                    <span className="font-medium text-gray-800 truncate">
                      {att.name}{" "}
                      <span className="text-gray-400">({att.size})</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAttachment(att.id)}
                      className="text-gray-400 hover:text-rose-500 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash size={14} weight="bold" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="shrink-0 px-6 sm:px-7 py-3.5 border-t border-gray-100 flex items-center justify-end gap-2.5 bg-white">
          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 rounded-xl border border-[#5B50EC]/30 bg-white text-[#5B50EC] hover:bg-[#F3F1FE] text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  )
}
