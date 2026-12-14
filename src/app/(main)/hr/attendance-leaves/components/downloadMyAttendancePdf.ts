import { jsPDF } from "jspdf"
import { AttendanceRecord } from "@/app/(main)/teamlead/components/attendanceData"

export interface LeaveBalancePdfItem {
  label: string
  count: string
  fillPercent: number
  color: [number, number, number]
}

export interface MyAttendancePdfPayload {
  userName: string
  employeeId: string
  department: string
  attendancePercent: number
  performanceScore: number
  totalRequests: number
  pendingRequests: number
  statsPeriod: string
  avgHrs: string
  avgPercent: string
  currentTime: string
  isCheckedIn: boolean
  shiftLabel: string
  shiftDuration: string
  breakMinutes: string
  actionDate: string
  lastLoginDuration: string
  leaveBalances: LeaveBalancePdfItem[]
  dateFilterLabel: string
  records: AttendanceRecord[]
}

const MOOD_LABEL_MAP: Record<string, string> = {
  "😃": "Great",
  "😊": "Happy",
  "🙂": "Good",
  "😐": "Neutral",
  "😴": "Tired",
}

function drawCardShell(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number
) {
  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(231, 229, 246)
  doc.setLineWidth(0.3)
  doc.roundedRect(x, y, w, h, 3, 3, "FD")
}

function drawDonutGauge(
  doc: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  value: number
) {
  doc.setDrawColor(236, 234, 254)
  doc.setLineWidth(2.4)
  doc.circle(cx, cy, radius, "S")

  const clamped = Math.max(0, Math.min(100, value))
  if (clamped > 0) {
    doc.setDrawColor(109, 93, 246)
    doc.setLineWidth(2.4)
    const segments = Math.max(12, Math.round((clamped / 100) * 60))
    const startAngle = -Math.PI / 2
    const endAngle = startAngle + (clamped / 100) * Math.PI * 2
    for (let i = 0; i < segments; i++) {
      const a1 = startAngle + ((endAngle - startAngle) * i) / segments
      const a2 = startAngle + ((endAngle - startAngle) * (i + 1)) / segments
      doc.line(
        cx + Math.cos(a1) * radius,
        cy + Math.sin(a1) * radius,
        cx + Math.cos(a2) * radius,
        cy + Math.sin(a2) * radius
      )
    }
  }

  doc.setFont("helvetica", "bold")
  doc.setFontSize(8)
  doc.setTextColor(31, 36, 51)
  doc.text(`${value} %`, cx, cy + 1, { align: "center", baseline: "middle" })
}

export function downloadMyAttendancePdf(payload: MyAttendancePdfPayload) {
  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 12
  const contentWidth = pageWidth - margin * 2
  const gap = 4

  const drawPageBackground = () => {
    doc.setFillColor(242, 241, 253)
    doc.rect(0, 0, pageWidth, pageHeight, "F")
  }

  drawPageBackground()

  let y = 10

  const row1H = 26
  const card1W = (contentWidth - gap * 3) / 4

  const c1x = margin
  drawCardShell(doc, c1x, y, card1W, row1H)
  doc.setFillColor(124, 110, 246)
  doc.circle(c1x + 11, y + row1H / 2, 6.5, "F")
  doc.setTextColor(255, 255, 255)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  const initials = payload.userName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
  doc.text(initials || "U", c1x + 11, y + row1H / 2 + 0.5, {
    align: "center",
    baseline: "middle",
  })
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(11)
  doc.text(payload.userName, c1x + 21, y + 9.5)
  doc.setTextColor(107, 114, 128)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.text(`Employee ID : ${payload.employeeId}`, c1x + 21, y + 14.5)
  doc.text(`Department : ${payload.department}`, c1x + 21, y + 19)

  const c2x = c1x + card1W + gap
  drawCardShell(doc, c2x, y, card1W, row1H)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(9.5)
  doc.text("Attendance", c2x + 5, y + 8)
  doc.setTextColor(156, 163, 175)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.text("October Month", c2x + 5, y + 12.5)
  doc.setFillColor(109, 93, 246)
  doc.circle(c2x + 6.5, y + 19.5, 1.2, "F")
  doc.setTextColor(75, 85, 99)
  doc.text("Present", c2x + 9, y + 20.5)
  doc.setFillColor(245, 158, 11)
  doc.circle(c2x + 23.5, y + 19.5, 1.2, "F")
  doc.text("Leave", c2x + 26, y + 20.5)
  drawDonutGauge(doc, c2x + card1W - 12, y + row1H / 2, 7.5, payload.attendancePercent)

  const c3x = c2x + card1W + gap
  drawCardShell(doc, c3x, y, card1W, row1H)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(9.5)
  doc.text("Attendance Requests", c3x + 5, y + 8)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(8)
  doc.setTextColor(75, 85, 99)
  doc.text("Total Requests", c3x + 5, y + 15)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(31, 36, 51)
  doc.text(String(payload.totalRequests), c3x + card1W - 6, y + 15, {
    align: "right",
  })
  doc.setFont("helvetica", "normal")
  doc.setTextColor(75, 85, 99)
  doc.text("Pending", c3x + 5, y + 21)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(31, 36, 51)
  doc.text(String(payload.pendingRequests), c3x + card1W - 6, y + 21, {
    align: "right",
  })

  const c4x = c3x + card1W + gap
  drawCardShell(doc, c4x, y, card1W, row1H)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(9.5)
  doc.text("Performance", c4x + 5, y + 11)
  doc.setTextColor(156, 163, 175)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.text("This Month (OCT)", c4x + 5, y + 16)
  drawDonutGauge(doc, c4x + card1W - 12, y + row1H / 2, 7.5, payload.performanceScore)

  y += row1H + gap

  const row2H = 30
  const statsW = (contentWidth - gap * 2) * (3 / 12)
  const timingsW = (contentWidth - gap * 2) * (5 / 12)
  const actionsW = (contentWidth - gap * 2) * (4 / 12)

  drawCardShell(doc, margin, y, statsW, row2H)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(9.5)
  doc.text("Attendance Stats", margin + 5, y + 8)
  doc.setTextColor(107, 114, 128)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.text(payload.statsPeriod, margin + 5, y + 13)
  doc.setDrawColor(235, 237, 242)
  doc.line(margin + statsW / 2, y + 17, margin + statsW / 2, y + 26)
  doc.setTextColor(156, 163, 175)
  doc.setFontSize(7)
  doc.text("Avg Hrs / Per Day", margin + 5, y + 19.5)
  doc.text("Avg % / Per Day", margin + statsW / 2 + 4, y + 19.5)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.text(payload.avgHrs, margin + 5, y + 25.5)
  doc.text(payload.avgPercent, margin + statsW / 2 + 4, y + 25.5)

  const tx = margin + statsW + gap
  drawCardShell(doc, tx, y, timingsW, row2H)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(9.5)
  doc.text("Timings", tx + 5, y + 8)
  const dayLabels = ["M", "T", "W", "T", "F", "S", "S"]
  dayLabels.forEach((lbl, idx) => {
    const dx = tx + 8 + idx * 8.5
    const dy = y + 13.5
    if (idx === 2) {
      doc.setFillColor(236, 234, 254)
      doc.setDrawColor(216, 211, 252)
    } else {
      doc.setFillColor(255, 255, 255)
      doc.setDrawColor(229, 231, 235)
    }
    doc.circle(dx, dy, 3, "FD")
    doc.setFont("helvetica", "bold")
    doc.setFontSize(6.5)
    if (idx === 2) {
      doc.setTextColor(91, 80, 236)
    } else {
      doc.setTextColor(107, 114, 128)
    }
    doc.text(lbl, dx, dy + 0.5, { align: "center", baseline: "middle" })
  })
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.setTextColor(107, 114, 128)
  doc.text(payload.shiftLabel, tx + 5, y + 20)
  const barW = timingsW - 10
  doc.setFillColor(243, 244, 246)
  doc.roundedRect(tx + 5, y + 21.8, barW, 2.2, 1.1, 1.1, "F")
  doc.setFillColor(99, 56, 240)
  doc.roundedRect(tx + 5, y + 21.8, barW * 0.62, 2.2, 1.1, 1.1, "F")
  doc.setFontSize(7.5)
  doc.setTextColor(75, 85, 99)
  doc.text(`Duration: ${payload.shiftDuration}`, tx + 5, y + 27.5)
  doc.text(payload.breakMinutes, tx + timingsW - 5, y + 27.5, {
    align: "right",
  })

  const ax = tx + timingsW + gap
  drawCardShell(doc, ax, y, actionsW, row2H)
  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(9.5)
  doc.text("Actions", ax + 5, y + 8)
  doc.setFillColor(255, 255, 255)
  doc.setDrawColor(229, 231, 235)
  doc.roundedRect(ax + 5, y + 12, 28, 7.5, 2, 2, "FD")
  doc.setFont("helvetica", "bold")
  doc.setFontSize(8)
  doc.setTextColor(31, 36, 51)
  doc.text(payload.currentTime, ax + 19, y + 16.5, {
    align: "center",
    baseline: "middle",
  })
  if (payload.isCheckedIn) {
    doc.setFillColor(207, 50, 74)
  } else {
    doc.setFillColor(5, 150, 105)
  }
  doc.roundedRect(ax + 36, y + 12, actionsW - 41, 7.5, 2, 2, "F")
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(8)
  doc.text(
    payload.isCheckedIn ? "Remote Check-Out" : "Remote Check-In",
    ax + 36 + (actionsW - 41) / 2,
    y + 16.5,
    { align: "center", baseline: "middle" }
  )
  doc.setTextColor(107, 114, 128)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.text(payload.actionDate, ax + 5, y + 25.5)
  doc.text(
    `${payload.lastLoginDuration} since Last Login`,
    ax + actionsW - 5,
    y + 25.5,
    { align: "right" }
  )

  y += row2H + 6

  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.text("Leave Balance", margin, y)
  y += 3

  const leaveW = (contentWidth - gap * 4) / 5
  payload.leaveBalances.forEach((item, idx) => {
    const lx = margin + idx * (leaveW + gap)
    doc.setFillColor(255, 255, 255)
    doc.setDrawColor(229, 231, 235)
    doc.roundedRect(lx, y, leaveW, 5.5, 2.75, 2.75, "FD")
    const fw = Math.max(4, (leaveW - 1.2) * (item.fillPercent / 100))
    doc.setFillColor(item.color[0], item.color[1], item.color[2])
    doc.roundedRect(lx + 0.6, y + 0.6, fw, 4.3, 2.15, 2.15, "F")

    doc.setFillColor(item.color[0], item.color[1], item.color[2])
    const labelText = `${item.label} (${item.count})`
    doc.setFont("helvetica", "normal")
    doc.setFontSize(7.5)
    doc.setTextColor(75, 85, 99)
    doc.text(labelText, lx + leaveW / 2, y + 9.2, { align: "center" })
  })

  y += 14

  const tableColumns = [
    { header: "S.No", width: 16, align: "left" as const },
    { header: "Date", width: 29, align: "left" as const },
    { header: "Employee ID", width: 29, align: "left" as const },
    { header: "Attendance %", width: 29, align: "left" as const },
    { header: "Effective Hours", width: 34, align: "left" as const },
    { header: "Gross Hours", width: 32, align: "left" as const },
    { header: "Check-in", width: 30, align: "left" as const },
    { header: "Check-out", width: 30, align: "left" as const },
    { header: "Mood", width: contentWidth - 229, align: "center" as const },
  ]

  const headerH = 7.5
  const rowH = 6.2
  const bottomLimit = pageHeight - 12

  const drawTableHeader = (topY: number) => {
    doc.setFillColor(241, 238, 254)
    doc.roundedRect(margin, topY, contentWidth, headerH, 1.5, 1.5, "F")
    doc.setTextColor(31, 36, 51)
    doc.setFont("helvetica", "bold")
    doc.setFontSize(7.5)
    let cx = margin
    tableColumns.forEach((col) => {
      const txPos =
        col.align === "center" ? cx + col.width / 2 : cx + 2.5
      doc.text(col.header, txPos, topY + 4.9, { align: col.align })
      cx += col.width
    })
    return topY + headerH
  }

  doc.setTextColor(31, 36, 51)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(10)
  doc.text("Attendance Log", margin, y + 3)
  doc.setFont("helvetica", "normal")
  doc.setFontSize(7.5)
  doc.setTextColor(107, 114, 128)
  doc.text(
    `${payload.dateFilterLabel}  |  ${payload.records.length} ${payload.records.length === 1 ? "Record" : "Records"
    }`,
    pageWidth - margin,
    y + 3,
    { align: "right" }
  )
  y += 5.5

  let tableCardTop = y
  let currentY = drawTableHeader(y + 1)

  if (payload.records.length === 0) {
    doc.setFillColor(255, 255, 255)
    doc.rect(margin, currentY, contentWidth, 12, "F")
    doc.setFont("helvetica", "normal")
    doc.setFontSize(8)
    doc.setTextColor(107, 114, 128)
    doc.text("No attendance records found.", pageWidth / 2, currentY + 7, {
      align: "center",
    })
    currentY += 12
  } else {
    payload.records.forEach((rec, idx) => {
      if (currentY + rowH > bottomLimit) {
        doc.setDrawColor(231, 229, 246)
        doc.setLineWidth(0.25)
        doc.rect(margin, tableCardTop, contentWidth, currentY - tableCardTop, "S")

        doc.addPage()
        drawPageBackground()
        tableCardTop = 10
        doc.setTextColor(31, 36, 51)
        doc.setFont("helvetica", "bold")
        doc.setFontSize(9.5)
        doc.text("Attendance Log (Continued)", margin, tableCardTop + 3)
        tableCardTop += 5.5
        currentY = drawTableHeader(tableCardTop)
      }

      if (idx % 2 === 0) {
        doc.setFillColor(255, 255, 255)
      } else {
        doc.setFillColor(250, 249, 255)
      }
      doc.rect(margin, currentY, contentWidth, rowH, "F")
      doc.setDrawColor(240, 239, 248)
      doc.setLineWidth(0.15)
      doc.line(margin, currentY + rowH, margin + contentWidth, currentY + rowH)

      const moodText = rec.mood ? MOOD_LABEL_MAP[rec.mood] || "Good" : "Good"
      const values = [
        rec.sNo,
        rec.date,
        rec.employeeId,
        rec.attendancePercent,
        rec.effectiveHours,
        rec.grossHours,
        rec.checkIn,
        rec.checkOut,
        moodText,
      ]

      doc.setFont("helvetica", "normal")
      doc.setFontSize(7.3)
      doc.setTextColor(55, 65, 81)
      let cx = margin
      values.forEach((val, colIdx) => {
        const col = tableColumns[colIdx]
        const txPos =
          col.align === "center" ? cx + col.width / 2 : cx + 2.5
        doc.text(String(val ?? "-"), txPos, currentY + 4.1, {
          align: col.align,
        })
        cx += col.width
      })

      currentY += rowH
    })
  }

  doc.setDrawColor(231, 229, 246)
  doc.setLineWidth(0.25)
  doc.rect(margin, tableCardTop, contentWidth, currentY - tableCardTop, "S")


  const totalPages = doc.getNumberOfPages()
  const generatedStamp = new Date().toLocaleDateString("en-GB")
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(7)
    doc.setTextColor(130, 138, 152)
    doc.text(`Generated on ${generatedStamp}`, margin, pageHeight - 5)
    doc.text(
      `Page ${p} of ${totalPages}`,
      pageWidth - margin,
      pageHeight - 5,
      { align: "right" }
    )
  }

  const safeName = payload.userName.replace(/[^a-zA-Z0-9_-]+/g, "_")
  doc.save(`${safeName}_Attendance_Report.pdf`)
}
