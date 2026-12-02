export type WorkItemStatus = "In Progress" | "Pending" | "Completed"
export type WorkItemPriority = "High" | "Medium" | "Low"
export type CheckpointStatus = "Completed" | "Pending"
export type AssignmentType = "Project Manager" | "Team" | "Individual"

export interface WorkCheckpoint {
  id: string
  title: string
  status: CheckpointStatus
}

export interface WorkAttachment {
  id: string
  name: string
  size: string
  fileType: "pdf" | "xls" | "doc"
}

export interface WorkItem {
  id: string
  title: string
  project: string
  startDate: string
  dueDate: string
  status: WorkItemStatus
  priority?: WorkItemPriority
  description: string
  isDueSoon?: boolean
  assignmentType?: AssignmentType
  allocationSource?: string
  latestUpdate?: {
    timestamp: string
    message: string
  }
  checkpoints?: WorkCheckpoint[]
  attachments?: WorkAttachment[]
  assignee?: {
    name: string
    role: string
    avatar?: string
    initials?: string
    isTeam?: boolean
  }
  assignedBy?: string
}

export const INITIAL_MY_WORK_ITEMS: WorkItem[] = [
  {
    id: "mw-1",
    title: "Review Project Expansion Plan",
    project: "GK Gym Life Revamp",
    startDate: "01 Dec 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "High",
    description:
      "Evaluate the expansion plan for GK Gym Life, including new locations, investment, and resource requirements.",
    assignedBy: "Priya Shah",
    checkpoints: [
      {
        id: "cp-1",
        title: "Review expansion locations",
        status: "Completed",
      },
      {
        id: "cp-2",
        title: "Review estimated cost",
        status: "Completed",
      },
      {
        id: "cp-3",
        title: "Review hiring impact",
        status: "Completed",
      },
      {
        id: "cp-4",
        title: "Review infrastructure needs",
        status: "Pending",
      },
      {
        id: "cp-5",
        title: "Final approval",
        status: "Pending",
      },
    ],
    attachments: [
      {
        id: "att-1",
        name: "Expansion_Plan_v1.pdf",
        size: "2.4 MB",
        fileType: "pdf",
      },
      {
        id: "att-2",
        name: "Cost_Estimation.xlsx",
        size: "1.1 MB",
        fileType: "xls",
      },
    ],
  },
  {
    id: "mw-2",
    title: "Approve Q4 Budget Proposal",
    project: "Finance Strategy",
    startDate: "28 Nov 2026",
    dueDate: "08 Dec 2026",
    status: "Pending",
    priority: "Medium",
    isDueSoon: true,
    description:
      "Review and approve the Q4 budget proposal and departmental allocations for upcoming initiatives.",
    assignedBy: "Arjun Rao",
    checkpoints: [
      {
        id: "cp-2-1",
        title: "Verify departmental allocation limits",
        status: "Completed",
      },
      {
        id: "cp-2-2",
        title: "Confirm Q4 contingency reserve",
        status: "Pending",
      },
      {
        id: "cp-2-3",
        title: "Sign off final budget sheet",
        status: "Pending",
      },
    ],
    attachments: [
      {
        id: "att-2-1",
        name: "Q4_Budget_Proposal.pdf",
        size: "1.8 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    id: "mw-3",
    title: "Review Hiring Roadmap",
    project: "HR Expansion",
    startDate: "30 Nov 2026",
    dueDate: "12 Dec 2026",
    status: "In Progress",
    priority: "High",
    isDueSoon: true,
    description:
      "Assess the hiring plan, key roles, and phase-wise onboarding schedule for engineering and design.",
    assignedBy: "Sneha Rao",
    checkpoints: [
      {
        id: "cp-3-1",
        title: "Validate engineering headcount",
        status: "Completed",
      },
      {
        id: "cp-3-2",
        title: "Approve recruitment timeline",
        status: "Pending",
      },
    ],
    attachments: [
      {
        id: "att-3-1",
        name: "Hiring_Roadmap_2027.xlsx",
        size: "940 KB",
        fileType: "xls",
      },
    ],
  },
  {
    id: "mw-4",
    title: "Finalize Client Partnership Notes",
    project: "Business Growth",
    startDate: "20 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "Low",
    description:
      "Finalize discussion notes and next steps for the strategic enterprise partnership agreement.",
    assignedBy: "Ravi Kumar",
  },
  {
    id: "mw-5",
    title: "Evaluate Product Delivery Update",
    project: "HRMS Portal Enhancement",
    startDate: "02 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "Pending",
    priority: "Medium",
    description:
      "Review the latest delivery update, risks, and milestone readiness ahead of the release window.",
    assignedBy: "Priya Shah",
  },
  {
    id: "mw-6",
    title: "Sign Off Quarterly Performance Summary",
    project: "Operations Review",
    startDate: "18 Nov 2026",
    dueDate: "29 Nov 2026",
    status: "Completed",
    description:
      "Review and sign off the quarterly performance summary across core delivery and operations teams.",
    assignedBy: "Arjun Rao",
  },
  {
    id: "mw-7",
    title: "Audit Vendor Security Compliance",
    project: "Finance Strategy",
    startDate: "01 Dec 2026",
    dueDate: "10 Dec 2026",
    status: "In Progress",
    priority: "High",
    isDueSoon: true,
    description:
      "Verify updated security certifications and data handling agreements for third-party payroll vendors.",
    assignedBy: "Ravi Kumar",
  },
  {
    id: "mw-8",
    title: "Approve Design System Token Refresh",
    project: "HRMS Portal Enhancement",
    startDate: "25 Nov 2026",
    dueDate: "14 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    description:
      "Confirm updated typography, spacing, and color accessibility standards for the employee portal.",
    assignedBy: "Devipriya Saini",
  },
  {
    id: "mw-9",
    title: "Review Regional Branch Capacity",
    project: "GK Gym Life Revamp",
    startDate: "27 Nov 2026",
    dueDate: "16 Dec 2026",
    status: "In Progress",
    priority: "Low",
    description:
      "Inspect staffing capacity and equipment readiness metrics for the new flagship fitness centers.",
    assignedBy: "Priya Shah",
  },
  {
    id: "mw-10",
    title: "Confirm Executive Offsite Agenda",
    project: "Operations Review",
    startDate: "15 Nov 2026",
    dueDate: "26 Nov 2026",
    status: "Completed",
    priority: "Low",
    description:
      "Finalize leadership roundtable topics, keynote schedule, and departmental review slots.",
    assignedBy: "Sneha Rao",
  },
  {
    id: "mw-11",
    title: "Endorse Annual Learning & Development Grant",
    project: "HR Expansion",
    startDate: "19 Nov 2026",
    dueDate: "28 Nov 2026",
    status: "Completed",
    priority: "Medium",
    description:
      "Approve per-employee training budget and certification reimbursement guidelines for FY27.",
    assignedBy: "Sneha Rao",
  },
  {
    id: "mw-12",
    title: "Review Partner SLA Amendments",
    project: "Business Growth",
    startDate: "02 Dec 2026",
    dueDate: "20 Dec 2026",
    status: "Pending",
    priority: "High",
    description:
      "Evaluate proposed response-time SLAs and escalation paths for enterprise client accounts.",
    assignedBy: "Arjun Rao",
  },
]

export const INITIAL_ASSIGNED_WORK_ITEMS: WorkItem[] = [
  {
    id: "aw-1",
    title: "GK Gym Life Revamp",
    project: "Gym Platform v2.0",
    startDate: "01 Dec 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignmentType: "Project Manager",
    allocationSource: "Work Split",
    description:
      "Lead the phase two rollout, branch onboarding, and member portal upgrade for GK Gym Life.",
    latestUpdate: {
      timestamp: "03 Dec 2026, 04:20 PM",
      message: "UI design completed. Development in progress (40%).",
    },
    assignee: {
      name: "Amit Rao",
      role: "Project Manager",
      initials: "AR",
    },
    checkpoints: [
      { id: "aw1-c1", title: "Finalize branch rollout plan", status: "Completed" },
      { id: "aw1-c2", title: "Complete UI/UX sign-off", status: "Pending" },
    ],
    attachments: [
      {
        id: "aw1-att-1",
        name: "Work Details.pdf",
        size: "2.4 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    id: "aw-2",
    title: "HRMS Portal Enhancement",
    project: "HRMS v3.0",
    startDate: "28 Nov 2026",
    dueDate: "08 Dec 2026",
    status: "Pending",
    priority: "High",
    isDueSoon: true,
    assignmentType: "Team",
    description:
      "Upgrade core attendance, leave workflows, and real-time analytics across the HRMS portal.",
    assignee: {
      name: "Core Engineering Team",
      role: "Engineering",
      isTeam: true,
    },
  },
  {
    id: "aw-3",
    title: "Finance Automation",
    project: "Finance Digitalization",
    startDate: "30 Nov 2026",
    dueDate: "12 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    isDueSoon: true,
    assignmentType: "Project Manager",
    description:
      "Automate monthly invoice reconciliation, payroll disbursements, and expense approvals.",
    assignee: {
      name: "Priya Shah",
      role: "Project Manager",
      initials: "PS",
    },
  },
  {
    id: "aw-4",
    title: "Employee Engagement",
    project: "People & Culture",
    startDate: "20 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "Medium",
    assignmentType: "Individual",
    description:
      "Launch quarterly pulse survey, recognition badges, and team wellness initiatives.",
    assignee: {
      name: "Vikram Kumar",
      role: "HR Specialist",
      initials: "VK",
    },
  },
  {
    id: "aw-5",
    title: "Client Partnership Program",
    project: "Business Growth",
    startDate: "02 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "In Progress",
    priority: "Low",
    assignmentType: "Team",
    description:
      "Establish partner onboarding playbooks, SLA tracking, and co-marketing templates.",
    assignee: {
      name: "Business Growth Team",
      role: "Growth",
      isTeam: true,
    },
  },
  {
    id: "aw-6",
    title: "Q4 Budget Finalization",
    project: "Finance Strategy",
    startDate: "18 Nov 2026",
    dueDate: "29 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignmentType: "Project Manager",
    description:
      "Consolidate departmental Q4 budgets and prepare executive variance summary.",
    assignee: {
      name: "Neha Desai",
      role: "Finance Manager",
      initials: "ND",
    },
  },
  {
    id: "aw-7",
    title: "Cloud Infrastructure Audit",
    project: "Platform Reliability",
    startDate: "01 Dec 2026",
    dueDate: "10 Dec 2026",
    status: "In Progress",
    priority: "High",
    isDueSoon: true,
    assignmentType: "Team",
    description: "Review multi-region failover, cost optimization, and IAM policies.",
    assignee: { name: "DevOps Team", role: "Infrastructure", isTeam: true },
  },
  {
    id: "aw-8",
    title: "Mobile App Offline Sync",
    project: "Gym Platform v2.0",
    startDate: "25 Nov 2026",
    dueDate: "16 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignmentType: "Individual",
    description: "Implement offline check-in caching for low-connectivity branches.",
    assignee: { name: "Rohan Mehta", role: "Mobile Lead", initials: "RM" },
  },
  {
    id: "aw-9",
    title: "Payroll Tax Compliance Update",
    project: "Finance Digitalization",
    startDate: "27 Nov 2026",
    dueDate: "14 Dec 2026",
    status: "Pending",
    priority: "High",
    assignmentType: "Project Manager",
    description: "Update statutory tax brackets and automated TDS calculation rules.",
    assignee: { name: "Priya Shah", role: "Project Manager", initials: "PS" },
  },
  {
    id: "aw-10",
    title: "Design System Accessibility",
    project: "HRMS v3.0",
    startDate: "22 Nov 2026",
    dueDate: "19 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignmentType: "Individual",
    description: "Audit WCAG AA contrast and keyboard navigation across all modals.",
    assignee: { name: "Devipriya Saini", role: "UI/UX Designer", initials: "DS" },
  },
  {
    id: "aw-11",
    title: "Vendor Onboarding Workflow",
    project: "Operations Review",
    startDate: "19 Nov 2026",
    dueDate: "28 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignmentType: "Team",
    description: "Standardize procurement approvals and vendor KYC documentation.",
    assignee: { name: "Operations Team", role: "Operations", isTeam: true },
  },
  {
    id: "aw-12",
    title: "Annual Security Training",
    project: "People & Culture",
    startDate: "15 Nov 2026",
    dueDate: "27 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignmentType: "Individual",
    description: "Track completion of mandatory cybersecurity awareness modules.",
    assignee: { name: "Vikram Kumar", role: "HR Specialist", initials: "VK" },
  },
  {
    id: "aw-13",
    title: "API Gateway Rate Limiting",
    project: "Platform Reliability",
    startDate: "29 Nov 2026",
    dueDate: "17 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignmentType: "Team",
    description: "Configure per-tenant throttling and burst protection rules.",
    assignee: { name: "Core Engineering Team", role: "Engineering", isTeam: true },
  },
  {
    id: "aw-14",
    title: "Quarterly OKR Alignment",
    project: "Operations Review",
    startDate: "01 Dec 2026",
    dueDate: "21 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignmentType: "Project Manager",
    description: "Collect Q1 departmental OKR drafts from all engineering leads.",
    assignee: { name: "Amit Rao", role: "Project Manager", initials: "AR" },
  },
  {
    id: "aw-15",
    title: "Customer Feedback Dashboard",
    project: "Business Growth",
    startDate: "24 Nov 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignmentType: "Individual",
    description: "Build NPS trend widgets and sentiment breakdown charts.",
    assignee: { name: "Ananya Verma", role: "Product Analyst", initials: "AV" },
  },
  {
    id: "aw-16",
    title: "QA Automated Regression",
    project: "HRMS v3.0",
    startDate: "26 Nov 2026",
    dueDate: "13 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignmentType: "Team",
    description: "Expand Playwright E2E coverage for attendance and payroll.",
    assignee: { name: "QA Automation Team", role: "Quality Assurance", isTeam: true },
  },
  {
    id: "aw-17",
    title: "Branch Equipment Inventory",
    project: "Gym Platform v2.0",
    startDate: "17 Nov 2026",
    dueDate: "29 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignmentType: "Individual",
    description: "Reconcile asset tags across 14 regional fitness centers.",
    assignee: { name: "Karthik Nair", role: "Operations Lead", initials: "KN" },
  },
  {
    id: "aw-18",
    title: "Executive Reporting Pack",
    project: "Finance Strategy",
    startDate: "30 Nov 2026",
    dueDate: "20 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignmentType: "Project Manager",
    description: "Compile monthly EBITDA, burn rate, and headcount metrics.",
    assignee: { name: "Neha Desai", role: "Finance Manager", initials: "ND" },
  },
  {
    id: "aw-19",
    title: "SSO Identity Migration",
    project: "Platform Reliability",
    startDate: "21 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "High",
    assignmentType: "Team",
    description: "Migrate legacy SAML connections to unified OIDC provider.",
    assignee: { name: "DevOps Team", role: "Infrastructure", isTeam: true },
  },
  {
    id: "aw-20",
    title: "Talent Acquisition Pipeline",
    project: "People & Culture",
    startDate: "02 Dec 2026",
    dueDate: "22 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignmentType: "Individual",
    description: "Source senior full-stack and product design candidates for Q1.",
    assignee: { name: "Sneha Rao", role: "Talent Lead", initials: "SR" },
  },
  {
    id: "aw-21",
    title: "Enterprise SLA Templates",
    project: "Business Growth",
    startDate: "16 Nov 2026",
    dueDate: "26 Nov 2026",
    status: "Completed",
    priority: "Low",
    assignmentType: "Team",
    description: "Standardize enterprise support response tiers and escalation paths.",
    assignee: { name: "Business Growth Team", role: "Growth", isTeam: true },
  },
  {
    id: "aw-22",
    title: "Leave Encashment Rules",
    project: "Finance Digitalization",
    startDate: "01 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "Pending",
    priority: "Low",
    assignmentType: "Project Manager",
    description: "Configure year-end carry-forward and encashment policy rules.",
    assignee: { name: "Priya Shah", role: "Project Manager", initials: "PS" },
  },
  {
    id: "aw-23",
    title: "Performance Appraisal Cycle",
    project: "People & Culture",
    startDate: "28 Nov 2026",
    dueDate: "16 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignmentType: "Team",
    description: "Open 360-degree peer review forms and manager calibration.",
    assignee: { name: "HR Operations Team", role: "Human Resources", isTeam: true },
  },
  {
    id: "aw-24",
    title: "Database Index Tuning",
    project: "Platform Reliability",
    startDate: "29 Nov 2026",
    dueDate: "17 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignmentType: "Individual",
    description: "Optimize slow reporting queries on attendance history tables.",
    assignee: { name: "Arjun Rao", role: "Engineering Manager", initials: "AR" },
  },
]
