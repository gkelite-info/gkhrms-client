"use client"

import React, { useState, useRef, useEffect } from "react"
import {
  Sparkle,
  Paperclip,
  PaperPlaneTilt,
  Eye,
  DownloadSimple,
  ShareNetwork,
  FloppyDisk,
  FilePdf,
  FileImage,
} from "phosphor-react"
import { ChatMessage } from "./types"
import WorkAllocationPdfModal from "./WorkAllocationPdfModal"
import ShareProjectModal from "./ShareProjectModal"

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    sender: "assistant",
    text: "Hello! 👋\nI'm your Project Assistant. The project setup details are ready. Please share the project requirements, upload any documents (PRD, SRS, wireframes, etc.), or describe what you want to build. I'll analyze everything and create a clear project understanding for you.",
    time: "10:24 AM",
  },
  {
    id: "m-2",
    sender: "user",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    text: "I've uploaded the requirement document and a few reference screens. The goal is to revamp the GK Gym Life application with a better UI/UX, membership management, trainer booking, payments, and analytics.",
    time: "11:04 AM",
  },
  {
    id: "m-3",
    sender: "assistant",
    text: "I've analyzed the project documents and prepared a suggested work allocation for the selected Project Managers.",
    time: "11:06 AM",
    workAllocationDocument: {
      title: "GK Gym Life Revamp - Work Allocation",
      subtitle: "Project work split, roles, responsibilities, and timelines",
      date: "April 3, 2024",
    },
    uploadedFiles: [
      {
        id: "f-1",
        name: "GK_Gym_Life_PRD.pdf",
        size: "4.2 MB",
        type: "pdf",
      },
      {
        id: "f-2",
        name: "Reference_Screens.png",
        size: "2.8 MB",
        type: "image",
      },
      {
        id: "f-3",
        name: "SRS_v1.0.pdf",
        size: "1.9 MB",
        type: "pdf",
      },
    ],
    suggestions: [
      "Summarize the requirement",
      "Suggest key modules",
      "Identify major work areas",
      "List deliverables",
    ],
  },
]

interface AIRequirementChatProps {
  onSaveDocument?: () => void
}

export default function AIRequirementChat({
  onSaveDocument,
}: AIRequirementChatProps = {}) {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES)
  const [inputMessage, setInputMessage] = useState("")
  const [pdfModalOpen, setPdfModalOpen] = useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const [sharedEmployeeIds, setSharedEmployeeIds] = useState<string[]>([
    "emp-pri",
    "emp-dev",
    "emp-pun",
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!inputMessage.trim()) return

    const newMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
      text: inputMessage.trim(),
      time: "Just now",
    }

    setMessages((prev) => [...prev, newMsg])
    const promptText = inputMessage.trim()
    setInputMessage("")

    setTimeout(() => {
      const reply: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "assistant",
        text: `Got it! I am analyzing "${promptText}" and updating the work split accordingly with the assigned Project Managers.`,
        time: "Just now",
      }
      setMessages((prev) => [...prev, reply])
    }, 700)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion)
  }

  return (
    <div className="rounded-3xl bg-[#F3F0FE] p-5 sm:p-6 space-y-4 border border-purple-100/60">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-white text-[#5B50EC] shadow-2xs flex items-center justify-center shrink-0 mt-0.5">
          <Sparkle size={18} weight="fill" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gray-900 tracking-tight">
            AI Requirement Chat
          </h3>
          <p className="text-xs text-gray-500 mt-0.5">
            Share your project requirements, upload documents or images, and discuss with AI to capture all details.
          </p>
        </div>
      </div>

      <div className="h-[360px] max-h-[360px] overflow-y-auto custom-scrollbar pr-2 space-y-4">
        {messages.map((message) => {
          const isAssistant = message.sender === "assistant"

          return (
            <div
              key={message.id}
              className={`flex items-start gap-3 ${
                isAssistant ? "" : "flex-row-reverse"
              }`}
            >
              {isAssistant ? (
                <div className="w-8 h-8 rounded-full bg-[#5B50EC] text-white flex items-center justify-center shrink-0 text-xs shadow-xs">
                  <Sparkle size={14} weight="fill" />
                </div>
              ) : (
                <img
                  src={
                    message.avatar ||
                    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"
                  }
                  alt="User"
                  className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200 shrink-0"
                />
              )}

              <div
                className="max-w-[90%] sm:max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm bg-white shadow-2xs border border-purple-100/60 text-gray-800"
              >
                {message.text && (
                  <p className="whitespace-pre-line leading-relaxed">
                    {message.text}
                  </p>
                )}

                {message.workAllocationDocument && (
                  <div className="mt-3.5 p-3.5 rounded-xl bg-white border border-rose-200 shadow-2xs space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 border border-rose-200/80 flex items-center justify-center shrink-0">
                        <FilePdf size={18} weight="fill" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h5 className="text-xs font-bold text-gray-900 leading-snug">
                          {message.workAllocationDocument.title}
                        </h5>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {message.workAllocationDocument.subtitle}
                        </p>
                        <span className="text-[10px] text-gray-400 block mt-1">
                          {message.workAllocationDocument.date}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-2 border-t border-gray-100 text-[11px] font-semibold text-[#5B50EC]">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <Eye size={13} weight="bold" />
                        <span>Open</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPdfModalOpen(true)}
                        className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <DownloadSimple size={13} weight="bold" />
                        <span>Download</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShareModalOpen(true)}
                        className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <ShareNetwork size={13} weight="bold" />
                        <span>Share</span>
                      </button>
                      <button
                        type="button"
                        onClick={onSaveDocument}
                        className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <FloppyDisk size={13} weight="bold" />
                        <span>Save</span>
                      </button>
                    </div>
                  </div>
                )}

                {message.uploadedFiles && message.uploadedFiles.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    <span className="text-[11px] font-semibold text-gray-500 block">
                      Uploaded Files ({message.uploadedFiles.length})
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {message.uploadedFiles.map((file) => (
                        <div
                          key={file.id}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-gray-200 text-[11px] text-gray-700 font-medium shadow-2xs hover:border-gray-300 transition-colors"
                        >
                          {file.type === "pdf" ? (
                            <FilePdf
                              size={14}
                              weight="fill"
                              className="text-rose-500 shrink-0"
                            />
                          ) : (
                            <FileImage
                              size={14}
                              weight="fill"
                              className="text-sky-500 shrink-0"
                            />
                          )}
                          <span className="truncate max-w-[140px]">{file.name}</span>
                          <span className="text-gray-400 text-[10px]">
                            {file.size}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {message.suggestions && message.suggestions.length > 0 && (
                  <div className="mt-3.5 space-y-1.5">
                    <span className="text-[11px] font-medium text-gray-400 block">
                      You can also ask:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {message.suggestions.map((suggestion, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="text-[11px] font-medium text-[#5B50EC] bg-white border border-[#EDE9FE] hover:bg-[#EDE9FE]/40 hover:border-[#5B50EC]/30 px-3 py-1 rounded-full transition-colors cursor-pointer"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div
                  className={`text-[10px] text-gray-400 mt-2 ${
                    isAssistant ? "text-left" : "text-right"
                  }`}
                >
                  {message.time}
                </div>
              </div>
            </div>
          )
        })}
        <div ref={messagesEndRef} />
      </div>

      <form
        onSubmit={handleSendMessage}
        className="flex items-center gap-2.5 sm:gap-3 bg-white border border-purple-200/70 rounded-full px-4 py-2.5 shadow-2xs focus-within:border-[#5B50EC] focus-within:ring-1 focus-within:ring-[#5B50EC]"
      >
        <button
          type="button"
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer shrink-0"
          title="Attach files or screenshots"
        >
          <Paperclip size={18} weight="bold" />
        </button>

        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          placeholder="Type your requirement or ask something..."
          className="flex-1 bg-transparent text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
        />

        <button
          type="submit"
          disabled={!inputMessage.trim()}
          className="w-9 h-9 rounded-full bg-[#5B50EC] hover:bg-[#4F46E5] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-xs"
          aria-label="Send message"
        >
          <PaperPlaneTilt size={16} weight="fill" />
        </button>
      </form>

      <WorkAllocationPdfModal
        isOpen={pdfModalOpen}
        onClose={() => setPdfModalOpen(false)}
      />

      <ShareProjectModal
        isOpen={shareModalOpen}
        projectName="GK Gym Life Revamp"
        initialSelectedIds={sharedEmployeeIds}
        onClose={() => setShareModalOpen(false)}
        onShare={(selectedIds) => {
          setSharedEmployeeIds(selectedIds)
          setShareModalOpen(false)
        }}
      />
    </div>
  )
}
