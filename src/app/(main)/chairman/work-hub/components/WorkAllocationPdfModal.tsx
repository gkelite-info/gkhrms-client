"use client"

import React, { useState, useEffect } from "react"
import { jsPDF } from "jspdf"
import {
  X,
  DownloadSimple,
  Minus,
  Plus,
  SquaresFour,
  FileText,
  CalendarBlank,
  Flag,
  UsersThree,
  Briefcase,
  Code,
} from "phosphor-react"

interface WorkAllocationPdfModalProps {
  isOpen: boolean
  fileName?: string
  projectName?: string
  onClose: () => void
}

export default function WorkAllocationPdfModal({
  isOpen,
  fileName = "GK_Gym_Life_Revamp_Work_Allocation.pdf",
  projectName = "GK Gym Life Revamp",
  onClose,
}: WorkAllocationPdfModalProps) {
  const [zoom, setZoom] = useState(100)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown)
      setZoom(100)
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleDownloadPdf = () => {
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "pt",
      format: "a4",
    })

    const pageWidth = doc.internal.pageSize.getWidth()
    const margin = 40
    const contentWidth = pageWidth - margin * 2
    let y = 44

    doc.setFont("helvetica", "bold")
    doc.setFontSize(13)
    doc.setTextColor(91, 80, 236)
    doc.text("GK-HRMS", margin, y)

    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(120, 125, 135)
    doc.text("|   Project Work Allocation Document", margin + 68, y)

    y += 14
    doc.setDrawColor(235, 237, 240)
    doc.line(margin, y, pageWidth - margin, y)

    y += 28
    doc.setFont("helvetica", "bold")
    doc.setFontSize(18)
    doc.setTextColor(17, 24, 39)
    doc.text(projectName, margin, y)

    y += 15
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(91, 80, 236)
    doc.text("Project Work Allocation", margin, y)

    y += 18
    doc.setFillColor(250, 248, 255)
    doc.setDrawColor(237, 233, 254)
    doc.roundedRect(margin, y, contentWidth, 46, 8, 8, "FD")

    const summaryItems = [
      { label: "Project Duration", value: "12 Apr 2026 - 30 Jun 2026" },
      { label: "Priority", value: "High" },
      { label: "Project Managers", value: "2" },
      { label: "Work Areas", value: "2" },
    ]
    const colW = contentWidth / 4
    summaryItems.forEach((item, idx) => {
      const x = margin + 12 + idx * colW
      doc.setFont("helvetica", "normal")
      doc.setFontSize(8.5)
      doc.setTextColor(130, 135, 145)
      doc.text(item.label, x, y + 17)
      doc.setFont("helvetica", "bold")
      doc.setFontSize(9.5)
      doc.setTextColor(17, 24, 39)
      doc.text(item.value, x, y + 32)
    })

    y += 66
    const drawSectionBar = (title: string) => {
      doc.setFillColor(237, 233, 254)
      doc.roundedRect(margin, y, contentWidth, 22, 5, 5, "F")
      doc.setFont("helvetica", "bold")
      doc.setFontSize(10)
      doc.setTextColor(76, 29, 149)
      doc.text(title, margin + 10, y + 14.5)
      y += 32
    }

    drawSectionBar("1. Project Overview")

    const overviewRows = [
      ["Project Name", projectName],
      ["Project Category", "Mobile Application, Web Application"],
      ["Project Duration", "12 Apr 2026 - 30 Jun 2026"],
      ["Priority", "High"],
      ["Expected Team Size", "25"],
    ]
    overviewRows.forEach(([label, val]) => {
      doc.setFont("helvetica", "bold")
      doc.setFontSize(9)
      doc.setTextColor(75, 85, 99)
      doc.text(label, margin + 8, y)
      doc.setFont("helvetica", "normal")
      doc.setTextColor(31, 41, 55)
      doc.text(val, margin + 135, y)
      y += 16
    })

    y += 4
    doc.setFont("helvetica", "bold")
    doc.setFontSize(9.5)
    doc.setTextColor(17, 24, 39)
    doc.text("Project Summary:", margin + 8, y)
    y += 13
    doc.setFont("helvetica", "normal")
    doc.setFontSize(9)
    doc.setTextColor(75, 85, 99)
    const summaryLines = doc.splitTextToSize(
      "Revamp of the existing gym management platform with improved UI/UX, membership management, trainer booking, payments, and analytics.",
      contentWidth - 16
    )
    doc.text(summaryLines, margin + 8, y)
    y += summaryLines.length * 12 + 16

    drawSectionBar("2. Project Manager Allocation")

    const pmRows = [
      ["1", "Priya Shah", "Project Manager", "Product Experience & Membership", "12 Apr 2026 - 23 May 2026"],
      ["2", "Arjun Rao", "Project Manager", "Development & Integrations", "24 May 2026 - 30 Jun 2026"],
    ]
    doc.setFont("helvetica", "bold")
    doc.setFontSize(8.5)
    doc.setTextColor(107, 114, 128)
    doc.text("#", margin + 8, y)
    doc.text("Project Manager", margin + 32, y)
    doc.text("Role", margin + 135, y)
    doc.text("Work Area", margin + 225, y)
    doc.text("Allocation Period", margin + 390, y)
    y += 14

    pmRows.forEach(([num, pm, role, area, period]) => {
      doc.setFont("helvetica", "normal")
      doc.setFontSize(8.5)
      doc.setTextColor(31, 41, 55)
      doc.text(num, margin + 8, y)
      doc.setFont("helvetica", "bold")
      doc.text(pm, margin + 32, y)
      doc.setFont("helvetica", "normal")
      doc.text(role, margin + 135, y)
      doc.text(area, margin + 225, y)
      doc.text(period, margin + 390, y)
      y += 18
    })

    y += 10
    drawSectionBar("3. Work Area Details")

    const areas = [
      {
        title: "3.1 Product Experience & Membership",
        period: "12 Apr 2026 - 23 May 2026",
        pm: "Priya Shah",
        scope: [
          "UI/UX enhancement",
          "Membership plans & management",
          "Trainer booking & scheduling",
          "User journey improvements",
        ],
        outcome: "Improved user experience and streamlined membership & booking management.",
      },
      {
        title: "3.2 Development & Integrations",
        period: "24 May 2026 - 30 Jun 2026",
        pm: "Arjun Rao",
        scope: [
          "Backend development & enhancements",
          "Payment gateway integration",
          "Third-party integrations (e.g., devices, notifications)",
          "Testing, validation, and release readiness",
        ],
        outcome: "Stable, integrated, and production-ready application.",
      },
    ]

    areas.forEach((area) => {
      doc.setFont("helvetica", "bold")
      doc.setFontSize(9.5)
      doc.setTextColor(17, 24, 39)
      doc.text(area.title, margin + 8, y)
      doc.setFont("helvetica", "normal")
      doc.setFontSize(8.5)
      doc.setTextColor(107, 114, 128)
      doc.text(area.period, pageWidth - margin - 125, y)
      y += 14

      doc.setFont("helvetica", "bold")
      doc.setTextColor(75, 85, 99)
      doc.text(`Project Manager: `, margin + 8, y)
      doc.setFont("helvetica", "normal")
      doc.setTextColor(31, 41, 55)
      doc.text(area.pm, margin + 92, y)
      y += 14

      area.scope.forEach((s) => {
        doc.text(`• ${s}`, margin + 16, y)
        y += 12
      })

      doc.setFont("helvetica", "bold")
      doc.setTextColor(75, 85, 99)
      doc.text("Expected Outcome: ", margin + 8, y)
      doc.setFont("helvetica", "normal")
      doc.setTextColor(31, 41, 55)
      doc.text(area.outcome, margin + 98, y)
      y += 22
    })

    const footerY = doc.internal.pageSize.getHeight() - 28
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8.5)
    doc.setTextColor(156, 163, 175)
    doc.text("GK-HRMS — Project Work Allocation", margin, footerY)
    doc.text("Page 1 of 6", pageWidth - margin - 48, footerY)

    doc.save(fileName)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      <div className="relative z-10 w-full max-w-[920px] h-[92vh] bg-[#2D3036] rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col">
        <div className="h-12 px-4 bg-[#1E2025] border-b border-white/10 flex items-center justify-between gap-3 text-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-5 h-5 rounded-sm bg-[#DC2626] flex items-center justify-center shrink-0">
              <FileText size={12} weight="bold" className="text-white" />
            </span>
            <span className="text-xs font-medium text-gray-200 truncate">
              {fileName}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-md bg-white/10 text-[11px] font-medium text-gray-200">
              1 / 6
            </span>
            <div className="flex items-center gap-1 bg-white/5 rounded-md px-1.5 py-0.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(70, z - 10))}
                aria-label="Zoom out"
                className="p-1 text-gray-300 hover:text-white cursor-pointer"
              >
                <Minus size={12} weight="bold" />
              </button>
              <span className="text-[11px] font-medium text-gray-200 w-10 text-center">
                {zoom}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(140, z + 10))}
                aria-label="Zoom in"
                className="p-1 text-gray-300 hover:text-white cursor-pointer"
              >
                <Plus size={12} weight="bold" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-gray-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <DownloadSimple size={14} weight="regular" />
              <span className="hidden sm:inline">Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close PDF preview"
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X size={15} weight="bold" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-7 flex justify-center bg-[#2D3036]">
          <div
            style={{ zoom: `${zoom}%` }}
            className="w-full max-w-[740px] bg-white rounded-md shadow-xl p-6 sm:p-9 space-y-5 text-gray-900 h-fit"
          >
            <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100">
              <SquaresFour
                size={22}
                weight="regular"
                className="text-[#5B50EC] shrink-0"
              />
              <span className="text-sm font-extrabold text-gray-900 tracking-tight">
                GK-HRMS
              </span>
              <span className="h-4 w-px bg-gray-200" />
              <span className="text-xs text-gray-400 font-medium">
                Project Work Allocation Document
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                <FileText size={22} weight="regular" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 leading-tight">
                  {projectName}
                </h2>
                <p className="text-xs font-semibold text-[#5B50EC] mt-0.5">
                  Project Work Allocation
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#EDE9FE] bg-[#FAF8FF] p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex items-start gap-2.5">
                <CalendarBlank
                  size={16}
                  className="text-[#5B50EC] shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">
                    Project Duration
                  </p>
                  <p className="text-xs font-bold text-gray-900 mt-0.5">
                    12 Apr 2026 – 30 Jun 2026
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Flag size={16} className="text-[#5B50EC] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">
                    Priority
                  </p>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#EF4444] text-[10px] font-semibold mt-0.5">
                    High
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <UsersThree
                  size={16}
                  className="text-[#5B50EC] shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">
                    Project Managers
                  </p>
                  <p className="text-xs font-bold text-gray-900 mt-0.5">2</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Briefcase
                  size={16}
                  className="text-[#5B50EC] shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[10px] text-gray-400 font-medium">
                    Work Areas
                  </p>
                  <p className="text-xs font-bold text-gray-900 mt-0.5">2</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-[#EDE9FE]/70 text-[#4C1D95] px-3.5 py-1.5 rounded-lg text-xs font-bold">
                1. Project Overview
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr] gap-3.5">
                <div className="rounded-xl border border-gray-200/80 divide-y divide-gray-100 text-xs overflow-hidden">
                  <div className="grid grid-cols-[130px_1fr] px-3.5 py-2">
                    <span className="font-semibold text-gray-600">
                      Project Name
                    </span>
                    <span className="text-gray-800">{projectName}</span>
                  </div>
                  <div className="grid grid-cols-[130px_1fr] px-3.5 py-2">
                    <span className="font-semibold text-gray-600">
                      Project Category
                    </span>
                    <span className="text-gray-800">
                      Mobile Application, Web Application
                    </span>
                  </div>
                  <div className="grid grid-cols-[130px_1fr] px-3.5 py-2">
                    <span className="font-semibold text-gray-600">
                      Project Duration
                    </span>
                    <span className="text-gray-800">
                      12 Apr 2026 – 30 Jun 2026
                    </span>
                  </div>
                  <div className="grid grid-cols-[130px_1fr] px-3.5 py-2 items-center">
                    <span className="font-semibold text-gray-600">
                      Priority
                    </span>
                    <span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#EF4444] text-[10px] font-semibold">
                        High
                      </span>
                    </span>
                  </div>
                  <div className="grid grid-cols-[130px_1fr] px-3.5 py-2">
                    <span className="font-semibold text-gray-600">
                      Expected Team Size
                    </span>
                    <span className="font-bold text-gray-900">25</span>
                  </div>
                </div>

                <div className="rounded-xl border border-[#EDE9FE] bg-[#FAF8FF] p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gray-900">
                    <FileText size={14} className="text-[#5B50EC]" />
                    <span>Project Summary</span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    Revamp of the existing gym management platform with improved
                    UI/UX, membership management, trainer booking, payments, and
                    analytics.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-[#EDE9FE]/70 text-[#4C1D95] px-3.5 py-1.5 rounded-lg text-xs font-bold">
                2. Project Manager Allocation
              </div>

              <div className="rounded-xl border border-gray-200/80 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-gray-100 text-[11px] font-semibold text-gray-600">
                      <th className="py-2.5 px-3 w-10">#</th>
                      <th className="py-2.5 px-3">Project Manager</th>
                      <th className="py-2.5 px-3">Role</th>
                      <th className="py-2.5 px-3">Work Area</th>
                      <th className="py-2.5 px-3">Allocation Period</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr>
                      <td className="py-2.5 px-3 text-gray-500">1</td>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <img
                            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                            alt="Priya Shah"
                            className="w-6 h-6 rounded-full object-cover shrink-0"
                          />
                          <span className="font-semibold text-gray-800">
                            Priya Shah
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2.5 py-0.5 rounded-full border border-gray-200 text-[11px] text-gray-600">
                          Project Manager
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-[#EDE9FE] text-[#5B50EC] text-[10px] font-semibold">
                          Product Experience & Membership
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-gray-600 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarBlank
                            size={13}
                            className="text-[#5B50EC]"
                          />
                          12 Apr 2026 – 23 May 2026
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 text-gray-500">2</td>
                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-2">
                          <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
                            alt="Arjun Rao"
                            className="w-6 h-6 rounded-full object-cover shrink-0"
                          />
                          <span className="font-semibold text-gray-800">
                            Arjun Rao
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2.5 py-0.5 rounded-full border border-gray-200 text-[11px] text-gray-600">
                          Project Manager
                        </span>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="inline-block px-2.5 py-1 rounded-full bg-[#EDE9FE] text-[#5B50EC] text-[10px] font-semibold">
                          Development & Integrations
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-[11px] text-gray-600 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarBlank
                            size={13}
                            className="text-[#5B50EC]"
                          />
                          24 May 2026 – 30 Jun 2026
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-[#EDE9FE]/70 text-[#4C1D95] px-3.5 py-1.5 rounded-lg text-xs font-bold">
                3. Work Area Details
              </div>

              <div className="rounded-xl border border-gray-200/80 overflow-hidden grid grid-cols-1 sm:grid-cols-[56px_1fr]">
                <div className="bg-[#FAF8FF] border-b sm:border-b-0 sm:border-r border-gray-100 flex items-center justify-center p-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center">
                    <UsersThree size={16} />
                  </div>
                </div>
                <div className="divide-y divide-gray-100 text-xs">
                  <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-gray-900">
                      3.1 Product Experience & Membership
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
                      <CalendarBlank size={13} className="text-[#5B50EC]" />
                      12 Apr 2026 – 23 May 2026
                    </span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] px-4 py-2">
                    <span className="text-gray-500 font-medium">
                      Project Manager
                    </span>
                    <span className="font-semibold text-gray-800">
                      Priya Shah
                    </span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] px-4 py-2.5">
                    <span className="text-gray-500 font-medium">Scope</span>
                    <ul className="space-y-1 text-[11px] text-gray-600 list-disc pl-4 marker:text-[#5B50EC]">
                      <li>UI/UX enhancement</li>
                      <li>Membership plans & management</li>
                      <li>Trainer booking & scheduling</li>
                      <li>User journey improvements</li>
                    </ul>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] px-4 py-2">
                    <span className="text-gray-500 font-medium">
                      Expected Outcome
                    </span>
                    <span className="text-[11px] text-gray-700">
                      Improved user experience and streamlined membership &
                      booking management.
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-gray-200/80 overflow-hidden grid grid-cols-1 sm:grid-cols-[56px_1fr]">
                <div className="bg-[#FAF8FF] border-b sm:border-b-0 sm:border-r border-gray-100 flex items-center justify-center p-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center">
                    <Code size={16} />
                  </div>
                </div>
                <div className="divide-y divide-gray-100 text-xs">
                  <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-gray-900">
                      3.2 Development & Integrations
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-gray-500">
                      <CalendarBlank size={13} className="text-[#5B50EC]" />
                      24 May 2026 – 30 Jun 2026
                    </span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] px-4 py-2">
                    <span className="text-gray-500 font-medium">
                      Project Manager
                    </span>
                    <span className="font-semibold text-gray-800">
                      Arjun Rao
                    </span>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] px-4 py-2.5">
                    <span className="text-gray-500 font-medium">Scope</span>
                    <ul className="space-y-1 text-[11px] text-gray-600 list-disc pl-4 marker:text-[#5B50EC]">
                      <li>Backend development & enhancements</li>
                      <li>Payment gateway integration</li>
                      <li>
                        Third-party integrations (e.g., devices, notifications)
                      </li>
                      <li>Testing, validation, and release readiness</li>
                    </ul>
                  </div>
                  <div className="grid grid-cols-[120px_1fr] px-4 py-2">
                    <span className="text-gray-500 font-medium">
                      Expected Outcome
                    </span>
                    <span className="text-[11px] text-gray-700">
                      Stable, integrated, and production-ready application.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400">
              <span>GK-HRMS — Project Work Allocation</span>
              <span className="font-semibold text-gray-600">Page 1 of 6</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
