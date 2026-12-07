export type WorkItemStatus = "In Progress" | "Pending" | "Completed"
export type WorkItemPriority = "High" | "Medium" | "Low"
export type HrAssignedRoleType =
  | "HR Executive"
  | "HR Lead"
  | "Team"
  | "Individual"

export interface HrAttachment {
  id: string
  name: string
  size: string
  fileType: "pdf" | "xls" | "doc"
}

export interface OrgWorkTask {
  id: string
  title: string
  description?: string
  project: string
  assignedBy?: string
  assignedTo?: string
  dueDate: string
  priority: WorkItemPriority
  status: WorkItemStatus
  workType?: "My Work" | "Assigned Work"
}

export interface OrgWorkEmployee {
  id: string
  name: string
  employeeId: string
  initials: string
  avatar: string
  role: string
  department: string
  team: string
  reportingTo: string
  projects: string[]
  employeeStatus: "Active" | "On Leave"
  totalWork: number
  pending: number
  inProgress: number
  completed: number
  tasks: OrgWorkTask[]
}

export const INITIAL_ORG_WORK_EMPLOYEES: OrgWorkEmployee[] = [
  {
    id: "org-emp-1",
    name: "Priya Singh",
    employeeId: "EMP03421",
    initials: "PS",
    avatar: "https://i.pravatar.cc/150?img=47",
    role: "Team Lead",
    department: "Technology",
    team: "GK Gym Life",
    reportingTo: "Aman Kumar",
    projects: ["GK Gym Life", "HRMS Portal", "Mobile App v2"],
    employeeStatus: "Active",
    totalWork: 24,
    pending: 5,
    inProgress: 12,
    completed: 7,
    tasks: [
      {
        id: "ot-1",
        title: "Sprint Planning Review",
        description: "Review sprint scope, capacity and finalize plan",
        project: "GK Gym Life",
        assignedBy: "HR Manager",
        dueDate: "04 Dec 2026",
        priority: "High",
        status: "Pending",
        workType: "My Work",
      },
      {
        id: "ot-2",
        title: "GK Gym Life Dashboard QA Coordination",
        description: "Coordinate QA activities and track fixes",
        project: "GK Gym Life",
        assignedBy: "Product Manager",
        dueDate: "08 Dec 2026",
        priority: "High",
        status: "In Progress",
        workType: "My Work",
      },
      {
        id: "ot-3",
        title: "UI Handoff Validation",
        description: "Validate final UI, assets and dev readiness",
        project: "Employee Portal",
        assignedBy: "Aman Kumar",
        dueDate: "10 Dec 2026",
        priority: "Medium",
        status: "In Progress",
        workType: "My Work",
      },
      {
        id: "ot-3b",
        title: "Weekly Team Progress Report",
        description: "Consolidate progress and share with stakeholders",
        project: "GK HRMS",
        assignedBy: "HR Manager",
        dueDate: "12 Dec 2026",
        priority: "Medium",
        status: "Completed",
        workType: "My Work",
      },
      {
        id: "ot-3c",
        title: "Feature Release Readiness Check",
        description: "Verify feature checklist and release dependencies",
        project: "GK Gym Life",
        assignedBy: "CEO",
        dueDate: "15 Dec 2026",
        priority: "High",
        status: "Pending",
        workType: "My Work",
      },
      {
        id: "ot-3d",
        title: "Cross-Team Dependency Review",
        description: "Review external dependencies and align timelines",
        project: "GK HRMS",
        assignedBy: "Aman Kumar",
        dueDate: "18 Dec 2026",
        priority: "Low",
        status: "In Progress",
        workType: "My Work",
      },
      {
        id: "ot-3e",
        title: "API Rate Limiter Integration",
        description: "Delegate endpoint throttling and load testing",
        project: "GK HRMS",
        assignedTo: "Rohit Verma",
        dueDate: "15 Dec 2026",
        priority: "High",
        status: "In Progress",
        workType: "Assigned Work",
      },
      {
        id: "ot-3f",
        title: "Membership Checkout Wireframes",
        description: "Review updated mobile checkout screens",
        project: "GK Gym Life",
        assignedTo: "Neha Patil",
        dueDate: "11 Dec 2026",
        priority: "Medium",
        status: "Pending",
        workType: "Assigned Work",
      },
      {
        id: "ot-3g",
        title: "Regression Suite Execution",
        description: "Complete v2.4 smoke and regression checks",
        project: "Mobile App v2",
        assignedTo: "Kavya Nair",
        dueDate: "10 Dec 2026",
        priority: "Medium",
        status: "Completed",
        workType: "Assigned Work",
      },
    ],
  },
  {
    id: "org-emp-2",
    name: "Rohit Verma",
    employeeId: "EMP03422",
    initials: "RV",
    avatar: "https://i.pravatar.cc/150?img=12",
    role: "Sr. Developer",
    department: "Technology",
    team: "GK Gym Life",
    reportingTo: "Priya Singh",
    projects: ["GK Gym Life", "Member Billing"],
    employeeStatus: "Active",
    totalWork: 18,
    pending: 3,
    inProgress: 8,
    completed: 7,
    tasks: [
      {
        id: "ot-4",
        title: "Subscription Webhook Handler",
        project: "Member Billing",
        dueDate: "14 Dec 2026",
        priority: "High",
        status: "In Progress",
      },
      {
        id: "ot-5",
        title: "Database Indexing Optimization",
        project: "GK Gym Life",
        dueDate: "18 Dec 2026",
        priority: "Medium",
        status: "Pending",
      },
    ],
  },
  {
    id: "org-emp-3",
    name: "Neha Patil",
    employeeId: "EMP03423",
    initials: "NP",
    avatar: "https://i.pravatar.cc/150?img=32",
    role: "UI/UX Designer",
    department: "Technology",
    team: "GK Gym Life",
    reportingTo: "Priya Singh",
    projects: ["GK Gym Life", "Design System"],
    employeeStatus: "Active",
    totalWork: 15,
    pending: 4,
    inProgress: 6,
    completed: 5,
    tasks: [
      {
        id: "ot-6",
        title: "Membership Checkout Flow Wireframes",
        project: "GK Gym Life",
        dueDate: "11 Dec 2026",
        priority: "High",
        status: "In Progress",
      },
      {
        id: "ot-7",
        title: "Token Library Accessibility Audit",
        project: "Design System",
        dueDate: "16 Dec 2026",
        priority: "Low",
        status: "Completed",
      },
    ],
  },
  {
    id: "org-emp-4",
    name: "Arjun Reddy",
    employeeId: "EMP03424",
    initials: "AR",
    avatar: "https://i.pravatar.cc/150?img=53",
    role: "Developer",
    department: "Technology",
    team: "GK Gym Life",
    reportingTo: "Priya Singh",
    projects: ["GK Gym Life", "HRMS Portal"],
    employeeStatus: "Active",
    totalWork: 20,
    pending: 6,
    inProgress: 9,
    completed: 5,
    tasks: [
      {
        id: "ot-8",
        title: "Attendance Sync Microservice",
        project: "HRMS Portal",
        dueDate: "13 Dec 2026",
        priority: "High",
        status: "In Progress",
      },
      {
        id: "ot-9",
        title: "Unit Tests for Leave Ledger",
        project: "HRMS Portal",
        dueDate: "19 Dec 2026",
        priority: "Medium",
        status: "Pending",
      },
    ],
  },
  {
    id: "org-emp-5",
    name: "Kavya Nair",
    employeeId: "EMP03425",
    initials: "KN",
    avatar: "https://i.pravatar.cc/150?img=44",
    role: "QA Engineer",
    department: "Technology",
    team: "GK Gym Life",
    reportingTo: "Priya Singh",
    projects: ["GK Gym Life", "Mobile App v2"],
    employeeStatus: "Active",
    totalWork: 16,
    pending: 3,
    inProgress: 7,
    completed: 6,
    tasks: [
      {
        id: "ot-10",
        title: "Regression Suite for v2.4",
        project: "Mobile App v2",
        dueDate: "10 Dec 2026",
        priority: "High",
        status: "In Progress",
      },
      {
        id: "ot-11",
        title: "Smoke Test Automation",
        project: "GK Gym Life",
        dueDate: "17 Dec 2026",
        priority: "Medium",
        status: "Completed",
      },
    ],
  },
  {
    id: "org-emp-6",
    name: "Siddharth Rao",
    employeeId: "EMP03426",
    initials: "SR",
    avatar: "https://i.pravatar.cc/150?img=15",
    role: "HR Executive",
    department: "Human Resources",
    team: "People Ops",
    reportingTo: "Eleanor Vance",
    projects: ["Onboarding Revamp", "Compliance 2027"],
    employeeStatus: "Active",
    totalWork: 14,
    pending: 4,
    inProgress: 6,
    completed: 4,
    tasks: [
      {
        id: "ot-12",
        title: "December Induction Batch",
        project: "Onboarding Revamp",
        dueDate: "14 Dec 2026",
        priority: "Medium",
        status: "In Progress",
      },
    ],
  },
  {
    id: "org-emp-7",
    name: "Meera Iyer",
    employeeId: "EMP03427",
    initials: "MI",
    avatar: "https://i.pravatar.cc/150?img=25",
    role: "HR Executive",
    department: "Human Resources",
    team: "People Ops",
    reportingTo: "Eleanor Vance",
    projects: ["Compliance 2027", "Payroll Audit"],
    employeeStatus: "Active",
    totalWork: 12,
    pending: 2,
    inProgress: 5,
    completed: 5,
    tasks: [
      {
        id: "ot-13",
        title: "Statutory Filing Verification",
        project: "Compliance 2027",
        dueDate: "15 Dec 2026",
        priority: "High",
        status: "In Progress",
      },
    ],
  },
  {
    id: "org-emp-8",
    name: "Vikram Malhotra",
    employeeId: "EMP03428",
    initials: "VM",
    avatar: "https://i.pravatar.cc/150?img=59",
    role: "Product Manager",
    department: "Product",
    team: "Core Platform",
    reportingTo: "Aman Kumar",
    projects: ["HRMS Portal", "Analytics Hub"],
    employeeStatus: "Active",
    totalWork: 19,
    pending: 4,
    inProgress: 9,
    completed: 6,
    tasks: [
      {
        id: "ot-14",
        title: "Q1 Roadmap Prioritization",
        project: "Analytics Hub",
        dueDate: "20 Dec 2026",
        priority: "High",
        status: "Pending",
      },
    ],
  },
]

export interface HrWorkItem {

  id: string
  title: string
  category: string
  startDate: string
  dueDate: string
  status: WorkItemStatus
  priority: WorkItemPriority
  assignedBy?: string
  assignedByRole?: string
  assignedToType?: HrAssignedRoleType
  assignees?: string[]
  description: string
  attachments?: HrAttachment[]
}

export const INITIAL_HR_MY_WORK_ITEMS: HrWorkItem[] = [
  {
    id: "hr-mw-1",
    title: "Policy Review for Leave Updates",
    category: "HR Operations",
    startDate: "01 Dec 2026",
    dueDate: "15 Dec 2026",
    status: "Pending",
    priority: "High",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Review updated annual, medical, and parental leave policies for 2027 compliance and handbook publication.",
    attachments: [
      {
        id: "hr-att-1",
        name: "Work Details.pdf",
        size: "2.4 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    id: "hr-mw-2",
    title: "Monthly HR Compliance Report",
    category: "Compliance",
    startDate: "01 Dec 2026",
    dueDate: "10 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Compile statutory filings, labor law audit checklists, and regional compliance metrics for leadership review.",
    attachments: [
      {
        id: "hr-att-2",
        name: "Compliance_Checklist_Dec.pdf",
        size: "1.8 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    id: "hr-mw-3",
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "25 Nov 2026",
    dueDate: "12 Dec 2026",
    status: "Completed",
    priority: "Medium",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Verify November biometric logs, remote work exceptions, and overtime approvals across all departments.",
    attachments: [
      {
        id: "hr-att-3",
        name: "Nov_Attendance_Summary.xls",
        size: "1.2 MB",
        fileType: "xls",
      },
    ],
  },
  {
    id: "hr-mw-4",
    title: "Hiring Plan Approval",
    category: "Recruitment",
    startDate: "02 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Finalize Q1 2027 headcount budgets, requisition priorities, and interview panel allocations.",
  },
  {
    id: "hr-mw-5",
    title: "Employee Grievance Review",
    category: "Employee Relations",
    startDate: "03 Dec 2026",
    dueDate: "20 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Investigate open employee relations tickets and document resolution action plans.",
  },
  {
    id: "hr-mw-6",
    title: "HR Executive Weekly Review",
    category: "Team Management",
    startDate: "01 Dec 2026",
    dueDate: "08 Dec 2026",
    status: "Completed",
    priority: "Low",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Conduct weekly sync with HR Executives on onboarding SLAs and document verification queues.",
  },
  {
    id: "hr-mw-7",
    title: "Annual Appraisal Cycle Kickoff",
    category: "Performance",
    startDate: "04 Dec 2026",
    dueDate: "22 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Prepare appraisal calibration templates and communicate review timelines to department heads.",
  },
  {
    id: "hr-mw-8",
    title: "Payroll Tax Deduction Audit",
    category: "Finance & Payroll",
    startDate: "02 Dec 2026",
    dueDate: "14 Dec 2026",
    status: "Pending",
    priority: "High",
    assignedBy: "Finance Director",
    assignedByRole: "Finance & Payroll",
    description:
      "Cross-check Q4 TDS declarations and investment proofs prior to December payroll lock.",
  },
  {
    id: "hr-mw-9",
    title: "New Hire Onboarding Kit Refresh",
    category: "Onboarding",
    startDate: "28 Nov 2026",
    dueDate: "16 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Update welcome handbook, IT asset checklist, and day-one orientation deck.",
  },
  {
    id: "hr-mw-10",
    title: "POSH Committee Quarterly Meeting",
    category: "Compliance",
    startDate: "20 Nov 2026",
    dueDate: "05 Dec 2026",
    status: "Completed",
    priority: "High",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Document quarterly committee minutes and annual awareness training completion rates.",
  },
  {
    id: "hr-mw-11",
    title: "Campus Recruitment Drive Plan",
    category: "Recruitment",
    startDate: "03 Dec 2026",
    dueDate: "24 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedBy: "VP Engineering",
    assignedByRole: "Department Head",
    description:
      "Coordinate university placement schedule and technical assessment slots.",
  },
  {
    id: "hr-mw-12",
    title: "Health Insurance Renewal Review",
    category: "Benefits",
    startDate: "01 Dec 2026",
    dueDate: "19 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Compare group medical policy quotes and employee dependent coverage options.",
  },
  {
    id: "hr-mw-13",
    title: "Exit Interview Trend Analysis",
    category: "Employee Relations",
    startDate: "24 Nov 2026",
    dueDate: "09 Dec 2026",
    status: "Completed",
    priority: "Medium",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Summarize Q4 attrition drivers and retention recommendations for engineering and operations.",
  },
  {
    id: "hr-mw-14",
    title: "Remote Work Policy Addendum",
    category: "HR Operations",
    startDate: "04 Dec 2026",
    dueDate: "21 Dec 2026",
    status: "Pending",
    priority: "Low",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Draft hybrid attendance guidelines and WFH stipend eligibility criteria.",
  },
  {
    id: "hr-mw-15",
    title: "Background Verification Vendor SLA",
    category: "Compliance",
    startDate: "01 Dec 2026",
    dueDate: "17 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedBy: "Legal Counsel",
    assignedByRole: "Legal & Compliance",
    description:
      "Review turnaround times and data privacy clauses with BGV partner.",
  },
  {
    id: "hr-mw-16",
    title: "Employee Engagement Survey",
    category: "People & Culture",
    startDate: "18 Nov 2026",
    dueDate: "04 Dec 2026",
    status: "Completed",
    priority: "Medium",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Close Q4 pulse survey and publish department-level engagement scores.",
  },
  {
    id: "hr-mw-17",
    title: "Shift Roster Policy Alignment",
    category: "Attendance",
    startDate: "03 Dec 2026",
    dueDate: "23 Dec 2026",
    status: "In Progress",
    priority: "Low",
    assignedBy: "Operations Head",
    assignedByRole: "Operations",
    description:
      "Align weekend shift allowances and compensatory off rules across regional hubs.",
  },
  {
    id: "hr-mw-18",
    title: "2027 Holiday Calendar Draft",
    category: "HR Operations",
    startDate: "04 Dec 2026",
    dueDate: "26 Dec 2026",
    status: "Pending",
    priority: "Low",
    assignedBy: "Chairman",
    assignedByRole: "Executive Leadership",
    description:
      "Prepare national and regional holiday list for 2027 approval.",
  },
]

const BASE_ASSIGNED_ITEMS: Omit<HrWorkItem, "id">[] = [
  {
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "01 Dec 2026",
    dueDate: "15 Dec 2026",
    status: "In Progress",
    priority: "High",
    assignedToType: "HR Executive",
    assignees: ["Amit Sharma", "Priya Kulkarni"],
    description:
      "Audit November attendance logs, late marks, and regularization requests across branches.",
    attachments: [
      {
        id: "hr-aw-att-1",
        name: "Work Details.pdf",
        size: "2.4 MB",
        fileType: "pdf",
      },
    ],
  },
  {
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "28 Nov 2026",
    dueDate: "08 Dec 2026",
    status: "Pending",
    priority: "High",
    assignedToType: "HR Executive",
    assignees: ["Rohan Verma", "Sneha Patel"],
    description:
      "Reconcile shift roster exceptions for operations and support teams.",
  },
  {
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "30 Nov 2026",
    dueDate: "12 Dec 2026",
    status: "In Progress",
    priority: "Medium",
    assignedToType: "HR Executive",
    assignees: ["Neha Kapoor"],
    description:
      "Validate WFH approvals and leave encashment balances prior to payroll run.",
  },
  {
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "20 Nov 2026",
    dueDate: "30 Nov 2026",
    status: "Completed",
    priority: "Medium",
    assignedToType: "HR Executive",
    assignees: ["Karan Mehta", "Pooja Nair"],
    description:
      "Complete biometric sync audit for Mumbai and Pune office locations.",
  },
  {
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "02 Dec 2026",
    dueDate: "18 Dec 2026",
    status: "In Progress",
    priority: "Low",
    assignedToType: "HR Executive",
    assignees: ["Vikram Joshi"],
    description:
      "Cross-check probationary employee attendance records and leave accruals.",
  },
  {
    title: "Attendance Audit – November",
    category: "Attendance",
    startDate: "03 Dec 2026",
    dueDate: "20 Dec 2026",
    status: "Pending",
    priority: "Medium",
    assignedToType: "HR Executive",
    assignees: ["Ananya Rao", "Devika Singh"],
    description:
      "Review pending attendance exception tickets escalated by team leads.",
  },
]

const EXTRA_ASSIGNED_TITLES = [
  { title: "Onboarding Document Verification", category: "Onboarding" },
  { title: "Payroll Input Consolidation", category: "Finance & Payroll" },
  { title: "Candidate Offer Letter Issuance", category: "Recruitment" },
  { title: "Statutory PF & ESIC Filing", category: "Compliance" },
  { title: "Exit Clearance Coordination", category: "Employee Relations" },
]

const ASSIGNED_STATUS_DISTRIBUTION: WorkItemStatus[] = [
  "In Progress",
  "In Progress",
  "In Progress",
  "Pending",
  "Pending",
  "Completed",
  "In Progress",
  "In Progress",
  "Pending",
  "Completed",
  "In Progress",
  "In Progress",
  "In Progress",
  "Pending",
  "Completed",
  "In Progress",
  "In Progress",
  "Pending",
  "Completed",
  "In Progress",
  "In Progress",
  "Pending",
  "In Progress",
  "Completed",
  "In Progress",
  "Pending",
  "In Progress",
  "Completed",
  "Completed",
  "Pending",
]

export const INITIAL_HR_ASSIGNED_WORK_ITEMS: HrWorkItem[] = [
  ...BASE_ASSIGNED_ITEMS.map((item, idx) => ({
    ...item,
    id: `hr-aw-${idx + 1}`,
  })),
  ...ASSIGNED_STATUS_DISTRIBUTION.map((status, idx) => {
    const meta = EXTRA_ASSIGNED_TITLES[idx % EXTRA_ASSIGNED_TITLES.length]
    const priorities: WorkItemPriority[] = ["High", "Medium", "Low"]
    const roleTypes: HrAssignedRoleType[] = [
      "HR Executive",
      "HR Lead",
      "Team",
      "Individual",
    ]
    return {
      id: `hr-aw-${idx + 7}`,
      title: meta.title,
      category: meta.category,
      startDate: "01 Dec 2026",
      dueDate: `${10 + (idx % 18)} Dec 2026`,
      status,
      priority: priorities[idx % priorities.length],
      assignedToType: roleTypes[idx % roleTypes.length],
      assignees: ["Amit Sharma", "Priya Kulkarni"],
      description: `Execute ${meta.title.toLowerCase()} deliverables within the ${meta.category} workflow.`,
    }
  }),
]
