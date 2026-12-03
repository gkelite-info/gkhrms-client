export type WorkItemStatus = "In Progress" | "Pending" | "Completed"
export type WorkItemPriority = "High" | "Medium" | "Low"
export type PmAssignedRoleType = "Manager" | "Team Lead" | "Team" | "Individual"

export interface PmAttachment {
  id: string
  name: string
  size: string
  fileType: "pdf" | "xls" | "doc"
}

export interface PmWorkItem {
  id: string
  title: string
  project: string
  startDate: string
  dueDate: string
  status: WorkItemStatus
  priority: WorkItemPriority
  assignedBy?: string
  assignedByRole?: string
  assignedToType?: PmAssignedRoleType
  assignees?: string[]
  description: string
  attachments?: PmAttachment[]
}

export const INITIAL_PM_MY_WORK_ITEMS: PmWorkItem[] = [
  {
    id: "pm-mw-1",
    title: "GK Gym Life Revamp",
    project: "Product Experience & Membership",
    startDate: "01 Dec 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description:
      "Lead product discovery, membership funnel redesign, and phase two branch rollout.",
    attachments: [
      {
        id: "pm-att-1",
        name: "Work Details.pdf",
        size: "2.4 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    id: "pm-mw-2",
    title: "HRMS Portal Enhancement",
    project: "Development & Integration",
    startDate: "28 Nov 2026",
    dueDate: "08 Dec 2026",
    status: "Pending",
    priority: "High",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description:
      "Coordinate core HRMS module upgrades across attendance, leave approvals, and payroll.",
  },
  {
    id: "pm-mw-3",
    title: "Finance Automation",
    project: "Workflow & Reporting",
    startDate: "30 Nov 2026",
    dueDate: "12 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description:
      "Automate monthly invoice reconciliation and executive reporting pipelines.",
  },
  {
    id: "pm-mw-4",
    title: "Employee Engagement",
    project: "People & Culture",
    startDate: "20 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description:
      "Deliver pulse survey dashboard and peer recognition workflows.",
  },
  {
    id: "pm-mw-5",
    title: "Client Partnership Program",
    project: "Client Relations & Delivery",
    startDate: "02 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "In Progress",
    priority: "Low",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description:
      "Define partner onboarding milestones and delivery SLA tracking.",
  },
  {
    id: "pm-mw-6",
    title: "Mobile App Offline Sync",
    project: "Product Experience & Membership",
    startDate: "25 Nov 2026",
    dueDate: "16 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Enable offline check-in queuing for regional fitness centers.",
  },
  {
    id: "pm-mw-7",
    title: "Payroll Compliance Rules",
    project: "Workflow & Reporting",
    startDate: "27 Nov 2026",
    dueDate: "14 Dec 2026",
    status: "Pending",
    priority: "High",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Update FY27 statutory deduction rules and automated payslip checks.",
  },
  {
    id: "pm-mw-8",
    title: "Design System Token Refresh",
    project: "Development & Integration",
    startDate: "22 Nov 2026",
    dueDate: "19 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Standardize spacing, typography, and accessible color contrast.",
  },
  {
    id: "pm-mw-9",
    title: "Vendor Onboarding Workflow",
    project: "Client Relations & Delivery",
    startDate: "19 Nov 2026",
    dueDate: "28 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Streamline procurement sign-offs and vendor KYC verification.",
  },
  {
    id: "pm-mw-10",
    title: "Annual Security Training Rollout",
    project: "People & Culture",
    startDate: "15 Nov 2026",
    dueDate: "27 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Track mandatory security compliance completion across teams.",
  },
  {
    id: "pm-mw-11",
    title: "API Gateway Throttling",
    project: "Development & Integration",
    startDate: "29 Nov 2026",
    dueDate: "17 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Roll out per-tenant rate limiting and burst monitoring.",
  },
  {
    id: "pm-mw-12",
    title: "Quarterly OKR Alignment",
    project: "People & Culture",
    startDate: "01 Dec 2026",
    dueDate: "21 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Consolidate Q1 product and engineering OKRs for leadership review.",
  },
  {
    id: "pm-mw-13",
    title: "Customer Feedback Analytics",
    project: "Product Experience & Membership",
    startDate: "24 Nov 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Launch NPS trend dashboard and automated sentiment tagging.",
  },
  {
    id: "pm-mw-14",
    title: "QA Regression Automation",
    project: "Development & Integration",
    startDate: "26 Nov 2026",
    dueDate: "13 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Expand end-to-end test coverage for attendance and payroll.",
  },
  {
    id: "pm-mw-15",
    title: "Branch Asset Reconciliation",
    project: "Workflow & Reporting",
    startDate: "17 Nov 2026",
    dueDate: "29 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Audit hardware and equipment inventory across 14 branches.",
  },
  {
    id: "pm-mw-16",
    title: "Executive Reporting Pack",
    project: "Workflow & Reporting",
    startDate: "30 Nov 2026",
    dueDate: "20 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Prepare monthly delivery velocity and budget variance pack.",
  },
  {
    id: "pm-mw-17",
    title: "SSO Identity Migration",
    project: "Development & Integration",
    startDate: "21 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "High",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Migrate legacy SAML logins to unified OIDC authentication.",
  },
  {
    id: "pm-mw-18",
    title: "Talent Acquisition Pipeline",
    project: "People & Culture",
    startDate: "02 Dec 2026",
    dueDate: "22 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedBy: "Eleanor Vance",
    assignedByRole: "Chairman",
    description: "Coordinate Q1 hiring pipeline for product and QA engineers.",
  },
]

const EXTRA_ASSIGNED_TITLES = [
  "Mobile Check-In Module",
  "Leave Policy Engine",
  "Expense Approval Flow",
  "Recognition Feed UI",
  "Partner Analytics Portal",
  "Payroll Tax Calculator",
  "Shift Roster Scheduler",
  "API Rate Limiter",
  "Asset Tagging Sync",
  "Member Renewal Flow",
  "Audit Log Exporter",
  "Notification Center",
  "Onboarding Checklist",
  "KPI Dashboard Cards",
  "Document Vault Upload",
  "Timesheet Reminders",
  "Branch Capacity Tracker",
  "Billing Invoice PDF",
  "Role Permission Matrix",
  "Survey Response Export",
  "SSO Callback Handler",
  "Performance Review Form",
  "Client SLA Tracker",
  "Hardware Inventory Sync",
  "Salary Slip Generator",
  "Team Directory Search",
  "Meeting Notes Archive",
  "Compliance Training Quiz",
  "Vendor KYC Portal",
  "Quarterly Forecast Sheet",
]

const ROLE_TYPES: PmAssignedRoleType[] = [
  "Manager",
  "Team Lead",
  "Team",
  "Individual",
]

const PRIORITIES: WorkItemPriority[] = ["High", "Medium", "Low"]

const EXTRA_STATUSES: WorkItemStatus[] = [
  ...Array<WorkItemStatus>(8).fill("Pending"),
  ...Array<WorkItemStatus>(15).fill("In Progress"),
  ...Array<WorkItemStatus>(7).fill("Completed"),
]

export const INITIAL_PM_ASSIGNED_WORK_ITEMS: PmWorkItem[] = [
  {
    id: "pm-aw-1",
    title: "GK Gym Life Revamp",
    project: "UI Development - Member App",
    startDate: "01 Dec 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedToType: "Manager",
    assignees: ["Amit Sharma", "Priya Kulkarni"],
    description:
      "Deliver member app UI screens, responsive navigation, and phase 2 booking flow.",
    attachments: [
      {
        id: "aw-att-1",
        name: "Work Details.pdf",
        size: "2.4 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    id: "pm-aw-2",
    title: "HRMS Portal Enhancement",
    project: "Attendance & Reports",
    startDate: "28 Nov 2026",
    dueDate: "08 Dec 2026",
    status: "Pending",
    priority: "High",
    assignedToType: "Team Lead",
    assignees: ["Rohan Mehta", "Sneha Rao"],
    description:
      "Enhance daily attendance summaries and exportable department reports.",
  },
  {
    id: "pm-aw-3",
    title: "Finance Automation",
    project: "Expense & Reimbursement Flow",
    startDate: "30 Nov 2026",
    dueDate: "12 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedToType: "Team",
    assignees: ["Finance Engineering Team"],
    description:
      "Build multi-stage approval routing for employee expense reimbursements.",
  },
  {
    id: "pm-aw-4",
    title: "Employee Engagement",
    project: "Events & Rewards Module",
    startDate: "20 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "Medium",
    assignedToType: "Individual",
    assignees: ["Vikram Kumar"],
    description:
      "Implement company events calendar and peer appreciation badges.",
  },
  {
    id: "pm-aw-5",
    title: "Client Partnership Program",
    project: "Partner Onboarding & Portal",
    startDate: "02 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "In Progress",
    priority: "Low",
    assignedToType: "Team",
    assignees: ["Business Growth Team"],
    description:
      "Create self-service partner onboarding wizard and contract tracker.",
  },
  {
    id: "pm-aw-6",
    title: "Q4 Budget Finalization",
    project: "Cost Review & Planning",
    startDate: "03 Dec 2026",
    dueDate: "20 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedToType: "Manager",
    assignees: ["Neha Desai", "Arjun Rao"],
    description:
      "Review Q4 departmental cloud and staffing allocations for sign-off.",
  },
  ...EXTRA_ASSIGNED_TITLES.map((title, index): PmWorkItem => ({
    id: `pm-aw-${index + 7}`,
    title,
    project: [
      "UI Development - Member App",
      "Attendance & Reports",
      "Expense & Reimbursement Flow",
      "Events & Rewards Module",
      "Partner Onboarding & Portal",
      "Cost Review & Planning",
    ][index % 6],
    startDate: `${String((index % 20) + 1).padStart(2, "0")} Dec 2026`,
    dueDate: `${String((index % 15) + 14).padStart(2, "0")} Dec 2026`,
    status: EXTRA_STATUSES[index],
    priority: PRIORITIES[index % 3],
    assignedToType: ROLE_TYPES[index % 4],
    assignees: [["Amit Sharma", "Priya Kulkarni"], ["Rohan Mehta"], ["Core Engineering Team"], ["Vikram Kumar"]][index % 4],
    description: `Execution and delivery tracking for ${title}.`,
  })),
]
