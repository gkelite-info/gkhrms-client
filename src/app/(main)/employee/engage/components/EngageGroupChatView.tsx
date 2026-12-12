"use client"

import React, { useState, useMemo, useRef, useEffect } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import {
  ArrowLeft,
  MagnifyingGlass,
  Info,
  Paperclip,
  PaperPlaneTilt,
  Checks,
  DownloadSimple,
  CaretDown,
  X,
  ChatCircleDots,
  User,
  FileText,
  Gear,
  ShieldCheck,
  Bell,
  Trash,
  UsersThree,
  TreeStructure,
  Funnel,
  DotsThreeVertical,
  Eye,
  PencilSimple,
  Smiley,
  ArrowsDownUp,
  FileImage,
  Camera,
  CaretRight,
  UserPlus,
  Sliders,
  BellSlash,
  PushPin,
  Archive,
} from "phosphor-react"
import ContactInfoModal from "./ContactInfoModal"

export interface ConversationContact {
  id: string
  name: string
  avatar: string
  role: string
  roleCategory:
    | "Managers"
    | "Finance"
    | "Team Leads"
    | "Employees"
    | "Tech Admins"
    | "HR"
    | "Product Managers"
    | "Accountants"
  department: string
  team: string
  lastMessage: string
  time: string
  unreadCount?: number
  isOnline: boolean
  reportingTo?: string
  project?: string
  isGroup?: boolean
}

export interface ChatMessageItem {
  id: string
  sender: "me" | "them"
  text?: string
  time: string
  status?: "sent" | "delivered" | "read"
  senderName?: string
  senderRole?: string
  avatar?: string
  attachment?: {
    name: string
    size: string
    type: "pdf"
  }
}

interface GroupMember {
  id: string
  name: string
  email: string
  avatar: string
  role: "Admin" | "Member"
  designation: string
  status: "Active" | "Inactive"
}

interface SharedFileItem {
  id: string
  name: string
  badgeType?: "badge" | "image"
  badgeText?: string
  badgeBg?: string
  badgeTextCol?: string
  sharedBy: {
    name: string
    avatar: string
  }
  date: string
  size: string
}

const CONVERSATION_LIST: ConversationContact[] = [
  {
    id: "g-product-design",
    name: "Product Design Team",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    role: "12 Members",
    roleCategory: "Team Leads",
    department: "Design & UX",
    team: "Product Design Team",
    lastMessage: "Sneha Rao: The flow looks good...",
    time: "10:45 AM",
    isOnline: true,
    isGroup: true,
  },
  {
    id: "c-anjali",
    name: "Anjali Mehta",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    role: "Product Manager",
    roleCategory: "Product Managers",
    department: "Product Management",
    team: "Core HRMS Team",
    lastMessage: "Product release v2.4 is ready for final review.",
    time: "Yesterday",
    isOnline: true,
  },
  {
    id: "c-rohan",
    name: "Rohan Gupta",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    role: "Tech Admin",
    roleCategory: "Tech Admins",
    department: "Information Technology",
    team: "Infrastructure Team",
    lastMessage: "The system maintenance is scheduled for Saturday.",
    time: "Jan 20",
    isOnline: false,
  },
  {
    id: "c-meera",
    name: "Meera Das",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    role: "Team Lead",
    roleCategory: "Team Leads",
    department: "Engineering",
    team: "Frontend Experience Team",
    lastMessage: "Sprint goals for this week are aligned.",
    time: "Jan 18",
    isOnline: true,
  },
  {
    id: "c1",
    name: "Alexander",
    avatar: "/images/alexander.png",
    role: "UIUX Designer",
    roleCategory: "Employees",
    department: "Design & UX",
    team: "Product Experience Team",
    lastMessage: "Sure, I'll take care of it",
    time: "9:43 AM",
    isOnline: true,
  },
  {
    id: "c2",
    name: "Priya Sharma",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    role: "Product Designer",
    roleCategory: "HR",
    department: "Human Resources (HR)",
    team: "People Operations Team",
    lastMessage: "Can we meet tomorrow",
    time: "9:43 AM",
    unreadCount: 2,
    isOnline: true,
  },
  {
    id: "c3",
    name: "James",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    role: "Engineering Lead",
    roleCategory: "Team Leads",
    department: "Engineering",
    team: "Backend Systems Team",
    lastMessage: "Yes, i will join meeting",
    time: "9:43 AM",
    isOnline: false,
  },
  {
    id: "c4",
    name: "Emily Davis",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    role: "HR Specialist",
    roleCategory: "HR",
    department: "Human Resources (HR)",
    team: "Employee Relations",
    lastMessage: "Thank You",
    time: "9:43 AM",
    unreadCount: 1,
    isOnline: true,
  },
  {
    id: "c5",
    name: "John Martin",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
    role: "UIUX Designer",
    roleCategory: "Employees",
    department: "Design & UX",
    team: "Core Interface Team",
    lastMessage: "All good, Let me know",
    time: "9:43 AM",
    isOnline: false,
  },
  {
    id: "c6",
    name: "Ravi Patel",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
    role: "Full Stack Dev",
    roleCategory: "Employees",
    department: "Engineering",
    team: "Core Platform",
    lastMessage: "Sure, I'll take care of it",
    time: "9:43 AM",
    isOnline: true,
  },
  {
    id: "c-ravi-kumar",
    name: "Ravi Kumar",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    role: "Finance Manager",
    roleCategory: "Finance",
    department: "Finance & Accounts",
    team: "Payroll & Budgeting",
    lastMessage: "The Q3 budget summary has been shared.",
    time: "Yesterday",
    isOnline: false,
  },
  {
    id: "c-priya-shah",
    name: "Priya Shah",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    role: "HR Manager",
    roleCategory: "HR",
    department: "Human Resources (HR)",
    team: "People Operations Team",
    lastMessage: "The updated hiring plan for Q2 is ready for your...",
    time: "11:24 AM",
    unreadCount: 2,
    isOnline: true,
    reportingTo: "Eleanor Vance",
    project: "People Operations Team",
  },
  {
    id: "c-sneha",
    name: "Sneha Rao",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    role: "HR Manager",
    roleCategory: "HR",
    department: "Human Resources (HR)",
    team: "Talent Acquisition",
    lastMessage: "Onboarding for the new joiners is on track.",
    time: "10:47 AM",
    unreadCount: 1,
    isOnline: true,
  },
]

const DEFAULT_MESSAGES_BY_CONTACT: Record<string, ChatMessageItem[]> = {
  "c-priya-shah": [
    {
      id: "ps1",
      sender: "them",
      text: "Good morning, Chairman. The updated hiring plan for Q2 is ready for your review. It includes role-wise openings, timelines, and budget estimates.",
      time: "10:02 AM",
    },
    {
      id: "ps2",
      sender: "me",
      text: "Thanks, Priya. Please share the plan and highlight any critical hiring needs or risks we should be aware of.",
      time: "10:18 AM",
      status: "read",
    },
    {
      id: "ps3",
      sender: "them",
      attachment: {
        name: "Q2_Hiring_Plan_v1.3.pdf",
        size: "2.8 MB",
        type: "pdf",
      },
      text: "Here is the updated hiring plan for Q2, along with a brief summary of key highlights.",
      time: "10:45 AM",
    },
    {
      id: "ps4",
      sender: "me",
      text: "Perfect. The plan looks comprehensive. Let's proceed with the proposed timelines. Please also keep me updated on the shortlist for the leadership roles.",
      time: "11:24 AM",
      status: "read",
    },
  ],
  "g-product-design": [
    {
      id: "gpd1",
      sender: "them",
      senderName: "Priya Shah",
      senderRole: "Admin",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
      text: "Good morning, team! The updated design mockups for the Owner Portal are ready for review. It includes the latest changes based on the feedback.",
      time: "10:02 AM",
    },
    {
      id: "gpd2",
      sender: "me",
      text: "Thanks, Priya. Please share the files here so we can go through them.",
      time: "10:18 AM",
      status: "read",
    },
    {
      id: "gpd3",
      sender: "them",
      senderName: "Rohan Malhotra",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
      attachment: {
        name: "OwnerPortal_Design_v2.pdf",
        size: "4.2 MB",
        type: "pdf",
      },
      text: "Here are the updated design screens along with the change summary.",
      time: "10:45 AM",
    },
    {
      id: "gpd4",
      sender: "them",
      senderName: "Sneha Rao",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
      text: "The flow looks good. I've added a few comments on the file for minor updates.",
      time: "11:10 AM",
    },
    {
      id: "gpd5",
      sender: "me",
      text: "Perfect! I'll review the comments and update it by EOD.",
      time: "11:24 AM",
      status: "read",
    },
  ],
    c1: [
    {
      id: "a1",
      sender: "me",
      text: "Yes, reviewing now. Looks clean and accessible!",
      time: "9:32 AM",
      status: "read",
    },
    {
      id: "a2",
      sender: "them",
      text: "Great! I'll share the agenda before that.",
      time: "9:36 AM",
    },
    {
      id: "a3",
      sender: "me",
      text: "Perfect, thanks!",
      time: "9:40 AM",
      status: "read",
    },
  ],
  c2: [
    {
      id: "p1",
      sender: "them",
      text: "Good morning, Eleanor. The updated hiring plan for Q2 is ready for your review. It includes role-wise openings, timelines, and budget estimates.",
      time: "10:02 AM",
    },
    {
      id: "p2",
      sender: "me",
      text: "Thanks, Priya. Please share the plan and highlight any critical hiring needs or risks we should be aware of.",
      time: "10:18 AM",
      status: "read",
    },
    {
      id: "p3",
      sender: "them",
      attachment: {
        name: "Q2_Hiring_Plan_v1.3.pdf",
        size: "2.8 MB",
        type: "pdf",
      },
      text: "Here is the updated hiring plan for Q2, along with a brief summary of key highlights.",
      time: "10:45 AM",
    },
    {
      id: "p4",
      sender: "me",
      text: "Perfect. The plan looks comprehensive. Let's proceed with the proposed timelines. Please also keep me updated on the shortlist for the leadership roles.",
      time: "11:24 AM",
      status: "read",
    },
  ],
  c3: [
    {
      id: "j1",
      sender: "them",
      text: "Yes, i will join meeting",
      time: "9:43 AM",
    },
    {
      id: "j2",
      sender: "me",
      text: "Great James, let's sync on the backend architecture and API performance.",
      time: "9:45 AM",
      status: "read",
    },
  ],
  c4: [
    {
      id: "e1",
      sender: "them",
      text: "Thank You for approving the team onboarding requests.",
      time: "9:43 AM",
    },
    {
      id: "e2",
      sender: "me",
      text: "You're welcome, Emily! Let me know if you need any additional headcount.",
      time: "9:44 AM",
      status: "read",
    },
  ],
  c5: [
    {
      id: "jm1",
      sender: "them",
      text: "All good, Let me know if you need any updates on the user flows.",
      time: "9:43 AM",
    },
    {
      id: "jm2",
      sender: "me",
      text: "The component layouts look super crisp John, great work!",
      time: "9:45 AM",
      status: "read",
    },
  ],
  c6: [
    {
      id: "rp1",
      sender: "them",
      text: "Sure, I'll take care of it right away.",
      time: "9:43 AM",
    },
    {
      id: "rp2",
      sender: "me",
      text: "Awesome Ravi, thank you for jumping on this so quickly.",
      time: "9:45 AM",
      status: "read",
    },
  ],
  c7: [
    {
      id: "m1",
      sender: "them",
      text: "Got it , Thanks! The frontend PR is ready for review.",
      time: "9:43 AM",
    },
    {
      id: "m2",
      sender: "me",
      text: "I will test the responsive layouts and approve shortly.",
      time: "9:45 AM",
      status: "read",
    },
  ],
  c8: [
    {
      id: "r1",
      sender: "them",
      text: "Sure, I'll take care of executing the QA regression test suite.",
      time: "9:43 AM",
    },
    {
      id: "r2",
      sender: "me",
      text: "Sounds great Riya, let me know if any blockers pop up.",
      time: "9:44 AM",
      status: "read",
    },
  ],
}

const DEFAULT_MEMBERS: GroupMember[] = [
  {
    id: "gm-1",
    name: "Priya Shah",
    email: "priya.shah@company.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    role: "Admin",
    designation: "Product Manager",
    status: "Active",
  },
  {
    id: "gm-2",
    name: "Ravi Kumar",
    email: "ravi.kumar@company.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    role: "Admin",
    designation: "Tech Lead",
    status: "Active",
  },
  {
    id: "gm-3",
    name: "Sneha Rao",
    email: "sneha.rao@company.com",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "UI/UX Designer",
    status: "Active",
  },
  {
    id: "gm-4",
    name: "Anjali Mehta",
    email: "anjali.mehta@company.com",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "Product Designer",
    status: "Active",
  },
  {
    id: "gm-5",
    name: "Rohan Gupta",
    email: "rohan.gupta@company.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "Frontend Developer",
    status: "Active",
  },
  {
    id: "gm-6",
    name: "Meera Das",
    email: "meera.das@company.com",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "QA Engineer",
    status: "Active",
  },
  {
    id: "gm-7",
    name: "Rohan Malhotra",
    email: "rohan.malhotra@company.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "UI Architect",
    status: "Active",
  },
  {
    id: "gm-8",
    name: "Alexander",
    email: "alexander@company.com",
    avatar: "/images/alexander.png",
    role: "Member",
    designation: "UIUX Designer",
    status: "Active",
  },
  {
    id: "gm-9",
    name: "Priya Sharma",
    email: "priya.sharma@company.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "Visual Designer",
    status: "Active",
  },
  {
    id: "gm-10",
    name: "James",
    email: "james@company.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "Engineering Lead",
    status: "Active",
  },
  {
    id: "gm-11",
    name: "Emily Davis",
    email: "emily.davis@company.com",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "HR Specialist",
    status: "Active",
  },
  {
    id: "gm-12",
    name: "Arjun Verma",
    email: "arjun.verma@company.com",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
    role: "Member",
    designation: "Backend Lead",
    status: "Active",
  },
]

const DEFAULT_FILES: SharedFileItem[] = [
  {
    id: "f-1",
    name: "OwnerPortal_Design_v2.pdf",
    badgeType: "badge",
    badgeText: "PDF",
    badgeBg: "bg-[#FEE2E2] border-red-200",
    badgeTextCol: "text-[#EF4444]",
    sharedBy: {
      name: "Priya Shah",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    },
    date: "Today, 10:45 AM",
    size: "4.2 MB",
  },
  {
    id: "f-2",
    name: "Dashboard_Mockup.png",
    badgeType: "image",
    badgeBg: "bg-sky-50 border-sky-200",
    badgeTextCol: "text-sky-500",
    sharedBy: {
      name: "Rohan Malhotra",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    },
    date: "Today, 09:30 AM",
    size: "1.8 MB",
  },
  {
    id: "f-3",
    name: "Design_Review_Q2.pptx",
    badgeType: "badge",
    badgeText: "PPT",
    badgeBg: "bg-[#FEF3C7] border-amber-200",
    badgeTextCol: "text-[#D97706]",
    sharedBy: {
      name: "Sneha Rao",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    },
    date: "Yesterday, 04:20 PM",
    size: "5.6 MB",
  },
  {
    id: "f-4",
    name: "Feature_Plan.xlsx",
    badgeType: "badge",
    badgeText: "XLS",
    badgeBg: "bg-[#DCFCE7] border-emerald-200",
    badgeTextCol: "text-[#16A34A]",
    sharedBy: {
      name: "Ravi Kumar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    },
    date: "Yesterday, 11:10 AM",
    size: "1.1 MB",
  },
  {
    id: "f-5",
    name: "Feature_Plan.xlsx",
    badgeType: "badge",
    badgeText: "XLS",
    badgeBg: "bg-[#DCFCE7] border-emerald-200",
    badgeTextCol: "text-[#16A34A]",
    sharedBy: {
      name: "Ravi Kumar",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    },
    date: "Yesterday, 11:10 AM",
    size: "1.1 MB",
  },
  {
    id: "f-6",
    name: "Meeting_Notes.docx",
    badgeType: "badge",
    badgeText: "DOC",
    badgeBg: "bg-[#E0F2FE] border-sky-200",
    badgeTextCol: "text-[#0284C7]",
    sharedBy: {
      name: "Anjali Mehta",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    },
    date: "Jan 20, 02:35 PM",
    size: "452 KB",
  },
  {
    id: "f-7",
    name: "UI_Assets.zip",
    badgeType: "badge",
    badgeText: "ZIP",
    badgeBg: "bg-[#F3E8FF] border-purple-200",
    badgeTextCol: "text-[#9333EA]",
    sharedBy: {
      name: "Meera Das",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    },
    date: "Jan 18, 05:00 PM",
    size: "12.8 MB",
  },
  {
    id: "f-8",
    name: "Meeting_Notes.docx",
    badgeType: "badge",
    badgeText: "DOC",
    badgeBg: "bg-[#E0F2FE] border-sky-200",
    badgeTextCol: "text-[#0284C7]",
    sharedBy: {
      name: "Anjali Mehta",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80",
    },
    date: "Jan 20, 02:35 PM",
    size: "452 KB",
  },
  {
    id: "f-9",
    name: "UI_Assets.zip",
    badgeType: "badge",
    badgeText: "ZIP",
    badgeBg: "bg-[#F3E8FF] border-purple-200",
    badgeTextCol: "text-[#9333EA]",
    sharedBy: {
      name: "Meera Das",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    },
    date: "Jan 18, 05:00 PM",
    size: "12.8 MB",
  },
]

const QUICK_ROLE_FILTERS = [
  "Managers",
  "Finance",
  "Team Leads",
  "Employees",
  "Tech Admins",
  "HR",
  "Product Managers",
  "Accountants",
] as const

export default function EngageGroupChatView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const chatParam = searchParams?.get("chat")
  const groupParam = searchParams?.get("group")

  const [activeTab, setActiveTab] = useState<
    "Chat" | "Members" | "Shared Files" | "Group Settings"
  >("Chat")
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [showFilters, setShowFilters] = useState(false)

  const [roleFilter, setRoleFilter] = useState("All Roles")
  const [departmentFilter, setDepartmentFilter] = useState("All Departments")
  const [teamFilter, setTeamFilter] = useState("All Teams")
  const [searchQuery, setSearchQuery] = useState("")
  const [activeRolePill, setActiveRolePill] = useState<string | null>(null)
  const [chatTypeFilter, setChatTypeFilter] = useState<"All" | "Groups" | "Direct Messages">("All")

  const activeContact = useMemo(() => {
    const targetParam = chatParam || groupParam
    if (!targetParam) return CONVERSATION_LIST[0]

    const cleanParam = targetParam.toLowerCase().trim()

    const byId = CONVERSATION_LIST.find((c) => c.id.toLowerCase() === cleanParam)
    if (byId) return byId

    const byName = CONVERSATION_LIST.find(
      (c) =>
        c.name.toLowerCase() === cleanParam ||
        c.name.toLowerCase().replace(/\s+/g, "-") === cleanParam ||
        c.name.toLowerCase().replace(/-/g, " ") === cleanParam
    )
    if (byName) return byName

    const byPartial = CONVERSATION_LIST.find(
      (c) =>
        c.id.toLowerCase().includes(cleanParam) ||
        cleanParam.includes(c.id.toLowerCase()) ||
        c.name.toLowerCase().includes(cleanParam)
    )
    if (byPartial) return byPartial

    const formattedName = cleanParam
      .replace(/-/g, " ")
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")

    return {
      id: cleanParam,
      name: formattedName || "Alexander",
      avatar: "/images/alexander.png",
      role: "Team Member",
      roleCategory: "Employees" as const,
      department: "Organization Team",
      team: "General",
      lastMessage: "Hello! Let me know if you need anything.",
      time: "Just now",
      isOnline: true,
    }
  }, [chatParam])

  const [chatMessagesState, setChatMessagesState] = useState<
    Record<string, ChatMessageItem[]>
  >(DEFAULT_MESSAGES_BY_CONTACT)

  const [messageInput, setMessageInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [groupMembers, setGroupMembers] = useState<GroupMember[]>(DEFAULT_MEMBERS)
  const [groupNameInput, setGroupNameInput] = useState("Product Design Team")
  const [sendMessagesPermission, setSendMessagesPermission] = useState<"everyone" | "admins">("everyone")
  const [addMembersPermission, setAddMembersPermission] = useState<"everyone" | "admins">("admins")
  const [muteNotifications, setMuteNotifications] = useState(false)
  const [pinGroup, setPinGroup] = useState(false)
  const [archiveGroup, setArchiveGroup] = useState(false)

  const adminMembers = useMemo(
    () => groupMembers.filter((m) => m.role === "Admin"),
    [groupMembers]
  )
  const [activeActionMemberId, setActiveActionMemberId] = useState<string | null>(null)
  const [selectedMemberForView, setSelectedMemberForView] = useState<GroupMember | null>(null)
  const [selectedMemberForEdit, setSelectedMemberForEdit] = useState<GroupMember | null>(null)
  const [memberToDelete, setMemberToDelete] = useState<GroupMember | null>(null)
  const [editRole, setEditRole] = useState<"Admin" | "Member">("Member")
  const [editDesignation, setEditDesignation] = useState("")

  const [sharedFiles, setSharedFiles] = useState<SharedFileItem[]>(DEFAULT_FILES)
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>([])

  const toggleSelectFile = (fileId: string) => {
    setSelectedFileIds((prev) =>
      prev.includes(fileId) ? prev.filter((id) => id !== fileId) : [...prev, fileId]
    )
  }

  const toggleSelectAllFiles = () => {
    if (selectedFileIds.length === sharedFiles.length) {
      setSelectedFileIds([])
    } else {
      setSelectedFileIds(sharedFiles.map((f) => f.id))
    }
  }

  const handleSaveMemberEdit = () => {
    if (!selectedMemberForEdit) return
    setGroupMembers((prev) =>
      prev.map((m) =>
        m.id === selectedMemberForEdit.id
          ? { ...m, role: editRole, designation: editDesignation || m.designation }
          : m
      )
    )
    setSelectedMemberForEdit(null)
  }

  const handleConfirmDeleteMember = () => {
    if (!memberToDelete) return
    setGroupMembers((prev) => prev.filter((m) => m.id !== memberToDelete.id))
    setMemberToDelete(null)
  }

  const currentMessages = useMemo(() => {
    return (
      chatMessagesState[activeContact.id] || [
        {
          id: `default-1-${activeContact.id}`,
          sender: "them",
          text: `Hi Eleanor, let me know if you need any updates on our deliverables.`,
          time: "9:40 AM",
        },
        {
          id: `default-2-${activeContact.id}`,
          sender: "me",
          text: `Thanks ${activeContact.name}, looking forward to our sync.`,
          time: "9:42 AM",
          status: "read",
        },
      ]
    )
  }, [chatMessagesState, activeContact])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [currentMessages, activeTab])

  useEffect(() => {
    setActiveTab("Chat")
  }, [activeContact.id])

  const filteredConversations = useMemo(() => {
    return CONVERSATION_LIST.filter((item) => {
      if (
        activeRolePill &&
        item.roleCategory.toLowerCase() !== activeRolePill.toLowerCase()
      ) {
        return false
      }

      if (
        roleFilter !== "All Roles" &&
        !item.role.toLowerCase().includes(roleFilter.toLowerCase())
      ) {
        return false
      }

      if (
        departmentFilter !== "All Departments" &&
        !item.department.toLowerCase().includes(departmentFilter.toLowerCase())
      ) {
        return false
      }

      if (
        teamFilter !== "All Teams" &&
        !item.team.toLowerCase().includes(teamFilter.toLowerCase())
      ) {
        return false
      }

      if (chatTypeFilter === "Groups" && !item.isGroup) return false
      if (chatTypeFilter === "Direct Messages" && item.isGroup) return false

      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim()
        const matchesName = item.name.toLowerCase().includes(query)
        const matchesRole = item.role.toLowerCase().includes(query)
        const matchesTeam = item.team.toLowerCase().includes(query)
        const matchesDept = item.department.toLowerCase().includes(query)
        if (!matchesName && !matchesRole && !matchesTeam && !matchesDept) {
          return false
        }
      }

      return true
    })
  }, [
    activeRolePill,
    roleFilter,
    departmentFilter,
    teamFilter,
    searchQuery,
  ])

  const handleBackToTree = () => {
    const params = new URLSearchParams(
      searchParams ? Array.from(searchParams.entries()) : []
    )
    params.delete("chat")
    params.delete("group")
    params.delete("view")
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ""}`, { scroll: false })
  }

  const handleSelectContact = (contactId: string) => {
    const params = new URLSearchParams(
      searchParams ? Array.from(searchParams.entries()) : []
    )
    params.set("chat", contactId)
    params.set("view", "chat")
    params.delete("group")
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    const text = messageInput.trim()
    if (!text) return

    const now = new Date()
    const timeStr = now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    })

    const newMsg: ChatMessageItem = {
      id: `msg-${Date.now()}`,
      sender: "me",
      text,
      time: timeStr,
      status: "sent",
    }

    setChatMessagesState((prev) => ({
      ...prev,
      [activeContact.id]: [...(prev[activeContact.id] || []), newMsg],
    }))

    setMessageInput("")
  }

  return (
    <div className="w-full h-full min-h-0 flex-1 flex flex-col lg:flex-row gap-3.5 sm:gap-4 overflow-hidden select-none">
        <div className="w-full lg:w-[360px] xl:w-[380px] shrink-0 h-full min-h-0 bg-white rounded-3xl border border-gray-100 shadow-2xs flex flex-col overflow-hidden order-2 lg:order-2">
          <div className="p-3.5 sm:p-4 border-b border-gray-100 flex items-center justify-between shrink-0">
            <span className="text-sm sm:text-base font-bold text-gray-900">
              Chats
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setShowSearch((prev) => !prev)
                  if (showSearch) setSearchQuery("")
                }}
                className={`p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${
                  showSearch || searchQuery
                    ? "bg-[#5B50EC] text-white shadow-2xs"
                    : "text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                }`}
                title="Search conversations"
                aria-label="Search"
              >
                <MagnifyingGlass size={16} weight="bold" />
              </button>

              <button
                type="button"
                onClick={() => setShowFilters((prev) => !prev)}
                className={`p-1.5 sm:p-2 rounded-xl transition-all cursor-pointer ${
                  showFilters || roleFilter !== "All Roles" || departmentFilter !== "All Departments" || teamFilter !== "All Teams"
                    ? "bg-[#5B50EC] text-white shadow-2xs"
                    : "text-gray-400 hover:text-gray-700 hover:bg-gray-100"
                }`}
                title="Filter conversations"
                aria-label="Filter"
              >
                <Funnel size={16} weight="bold" />
              </button>

              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider ml-1 hidden sm:inline">
                ALL CHATS
              </span>
            </div>
          </div>

          {showSearch && (
            <div className="p-3 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-2 bg-white border border-gray-200/90 rounded-xl px-3 py-2 shadow-2xs">
                <MagnifyingGlass
                  size={15}
                  weight="bold"
                  className="text-gray-400 shrink-0"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search employee, role, or team..."
                  autoFocus
                  className="w-full bg-transparent text-xs text-gray-800 placeholder:text-gray-400 font-medium focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    <X size={13} weight="bold" />
                  </button>
                )}
              </div>
            </div>
          )}

          {showFilters && (
            <div className="p-3.5 pb-3 border-b border-gray-100 bg-gray-50/40 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                  Filter Chats
                </span>
                {(roleFilter !== "All Roles" ||
                  departmentFilter !== "All Departments" ||
                  teamFilter !== "All Teams") && (
                  <button
                    type="button"
                    onClick={() => {
                      setRoleFilter("All Roles")
                      setDepartmentFilter("All Departments")
                      setTeamFilter("All Teams")
                    }}
                    className="text-[11px] text-[#5B50EC] font-semibold hover:underline cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="relative">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="w-full appearance-none bg-white border border-gray-200/90 rounded-lg text-xs font-semibold text-gray-700 py-1.5 pl-2.5 pr-6 focus:outline-none cursor-pointer shadow-2xs"
                  >
                    <option value="All Roles">All Roles</option>
                    <option value="Managers">Managers</option>
                    <option value="Finance">Finance</option>
                    <option value="Team Leads">Team Leads</option>
                    <option value="Employees">Employees</option>
                    <option value="HR">HR</option>
                    <option value="Product">Product</option>
                    <option value="Accountants">Accountants</option>
                  </select>
                  <CaretDown
                    size={12}
                    className="absolute right-2 top-2.5 text-gray-400 pointer-events-none"
                  />
                </div>

                <div className="relative">
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="w-full appearance-none bg-white border border-gray-200/90 rounded-lg text-xs font-semibold text-gray-700 py-1.5 pl-2.5 pr-6 focus:outline-none cursor-pointer shadow-2xs"
                  >
                    <option value="All Departments">All Departments</option>
                    <option value="Human Resources">HR</option>
                    <option value="Finance">Finance</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Design">Design</option>
                  </select>
                  <CaretDown
                    size={12}
                    className="absolute right-2 top-2.5 text-gray-400 pointer-events-none"
                  />
                </div>

                <div className="relative">
                  <select
                    value={teamFilter}
                    onChange={(e) => setTeamFilter(e.target.value)}
                    className="w-full appearance-none bg-white border border-gray-200/90 rounded-lg text-xs font-semibold text-gray-700 py-1.5 pl-2.5 pr-6 focus:outline-none cursor-pointer shadow-2xs"
                  >
                    <option value="All Teams">All Teams</option>
                    <option value="People Operations">People Ops</option>
                    <option value="Talent">Talent</option>
                    <option value="Payroll">Payroll</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Product Experience">Product Exp</option>
                    <option value="Core HRMS Team">Core HRMS</option>
                    <option value="Infrastructure Team">Infrastructure</option>
                  </select>
                  <CaretDown
                    size={12}
                    className="absolute right-2 top-2.5 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="px-4 py-2.5 border-b border-gray-100 bg-gray-50/40 flex items-center justify-between shrink-0">
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
              Conversations ({filteredConversations.length})
            </span>
            {(roleFilter !== "All Roles" ||
              departmentFilter !== "All Departments" ||
              teamFilter !== "All Teams" ||
              searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setRoleFilter("All Roles")
                  setDepartmentFilter("All Departments")
                  setTeamFilter("All Teams")
                  setSearchQuery("")
                }}
                className="text-[11px] text-[#5B50EC] font-semibold hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

        <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar divide-y divide-gray-50">
          {filteredConversations.length === 0 ? (
            <div className="p-8 text-center text-xs text-gray-400">
              No conversations found matching filters.
            </div>
          ) : (
            filteredConversations.map((contact) => {
              const isSelected =
                contact.id === activeContact.id ||
                contact.name.toLowerCase() === activeContact.name.toLowerCase()
              return (
                <div
                  key={contact.id}
                  onClick={() => handleSelectContact(contact.id)}
                  className={`px-4 py-3 flex items-start gap-3 transition-colors cursor-pointer select-none ${
                    isSelected
                      ? "bg-[#F5F3FF] border-l-4 border-l-[#5B50EC]"
                      : "hover:bg-gray-50/80 bg-white"
                  }`}
                >
                  <div className="relative shrink-0 mt-0.5">
                    {contact.isGroup ? (
                      <div className="w-10 h-10 rounded-full bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center ring-1 ring-purple-200 shrink-0">
                        <UsersThree size={18} weight="bold" />
                      </div>
                    ) : (
                      <img
                        src={contact.avatar}
                        alt={contact.name}
                        className="w-10 h-10 rounded-full object-cover ring-1 ring-gray-200"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/images/alexander.png"
                        }}
                      />
                    )}
                    {contact.isOnline && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-xs sm:text-sm font-bold text-gray-900 truncate">
                          {contact.name}
                        </span>
                        <span className="bg-[#EDE9FE] text-[#6D28D9] text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0">
                          {contact.isGroup ? "Group" : contact.role}
                        </span>
                      </div>
                      <span className="text-[11px] text-gray-400 font-medium shrink-0">
                        {contact.time}
                      </span>
                    </div>

                    {contact.team && (
                      <p className="text-[10px] sm:text-[11px] text-purple-600 font-medium truncate mt-0.5">
                        {contact.team}
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-gray-500 truncate">
                        {contact.lastMessage}
                      </p>
                      {contact.unreadCount ? (
                        <span className="w-4 h-4 rounded-full bg-[#5B50EC] text-white text-[10px] font-bold flex items-center justify-center shrink-0 shadow-2xs">
                          {contact.unreadCount}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>

      <div className="flex-1 min-w-0 h-full min-h-0 bg-white rounded-3xl border border-gray-100 shadow-2xs flex flex-col overflow-hidden order-1 lg:order-1">
        <div className="px-5 py-3.5 border-b border-gray-100 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={handleBackToTree}
              className="w-8 h-8 rounded-full bg-[#F5F3FF] hover:bg-[#EAE5FF] text-gray-800 hover:text-[#5B50EC] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              title="Back to Organization Tree"
              aria-label="Back to Organization Tree"
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <div
              onClick={() => setIsInfoModalOpen(true)}
              className="flex items-center gap-3 min-w-0 cursor-pointer group"
              title={`View ${activeContact.name} Contact info`}
            >
              <div className="relative shrink-0">
                {activeContact.isGroup ? (
                  <div className="w-10 h-10 rounded-2xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
                    <UsersThree size={20} weight="bold" />
                  </div>
                ) : (
                  <img
                    src={activeContact.avatar}
                    alt={activeContact.name}
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100 group-hover:ring-[#5B50EC]/40 transition-all"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.src = "/images/alexander.png"
                    }}
                  />
                )}
                {activeContact.isOnline && (
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                )}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate group-hover:text-[#5B50EC] transition-colors">
                    {activeContact.name}
                  </h3>
                  <span className="bg-[#EDE9FE] text-[#6D28D9] text-xs font-semibold px-2 py-0.5 rounded-md shrink-0">
                    {activeContact.isGroup ? "Group" : activeContact.role}
                  </span>
                </div>
                <p className="text-xs text-gray-400 font-normal truncate mt-0.5">
                  {activeContact.isGroup
                    ? `${groupMembers.length} Members • ${groupMembers.filter((m) => m.role === "Admin").length} Admins`
                    : `${activeContact.department} • ${activeContact.team}`}
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsInfoModalOpen(true)}
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer shrink-0"
            title={`View ${activeContact.name} Contact info`}
            aria-label="Contact Information"
          >
            <Info size={17} />
          </button>
        </div>

        {activeContact.isGroup && (
          <div className="px-5 border-b border-gray-100 flex items-center gap-6 text-xs font-semibold overflow-x-auto custom-scrollbar whitespace-nowrap shrink-0 bg-white">
            <button
              type="button"
              onClick={() => setActiveTab("Chat")}
              className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                activeTab === "Chat"
                  ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
                  : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
            >
              <ChatCircleDots
                size={16}
                weight={activeTab === "Chat" ? "bold" : "regular"}
              />
              <span>Chat</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("Members")}
              className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                activeTab === "Members"
                  ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
                  : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
            >
              <User
                size={16}
                weight={activeTab === "Members" ? "bold" : "regular"}
              />
              <span>Members ({groupMembers.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("Shared Files")}
              className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                activeTab === "Shared Files"
                  ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
                  : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
            >
              <FileText
                size={16}
                weight={activeTab === "Shared Files" ? "bold" : "regular"}
              />
              <span>Shared Files</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("Group Settings")}
              className={`py-3 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 shrink-0 ${
                activeTab === "Group Settings"
                  ? "border-b-2 border-[#5B50EC] text-[#5B50EC] font-bold"
                  : "text-gray-500 hover:text-gray-900 font-medium"
              }`}
            >
              <Gear
                size={16}
                weight={activeTab === "Group Settings" ? "bold" : "regular"}
              />
              <span>Group Settings</span>
            </button>
          </div>
        )}

        {(!activeContact.isGroup || activeTab === "Chat") && (
          <>
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-5 space-y-4 bg-white">
              {activeContact.isGroup && (
                <div className="flex justify-center">
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs font-medium">
                    Today
                  </span>
                </div>
              )}

              {currentMessages.map((msg) => {
                const isMe = msg.sender === "me"
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      isMe ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isMe && (
                      <img
                        src={msg.avatar || activeContact.avatar}
                        alt={msg.senderName || activeContact.name}
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200 shrink-0 mt-0.5"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/images/alexander.png"
                        }}
                      />
                    )}

                    <div
                      className={`flex flex-col ${
                        isMe ? "items-end" : "items-start"
                      } max-w-[85%] sm:max-w-[70%]`}
                    >
                      {!isMe && msg.senderName && (
                        <div className="flex items-center gap-1.5 mb-1 pl-1">
                          <span className="text-xs font-bold text-gray-900">
                            {msg.senderName}
                          </span>
                          {msg.senderRole && (
                            <span className="bg-[#EDE9FE] text-[#5B50EC] text-[10px] font-semibold px-1.5 py-0.2 rounded">
                              {msg.senderRole}
                            </span>
                          )}
                        </div>
                      )}
                      <div
                        className={`p-3.5 sm:p-4 rounded-2xl shadow-2xs text-xs sm:text-sm leading-relaxed ${
                          isMe
                            ? "bg-[#EEF2FF] text-[#1E1B4B] rounded-tr-xs"
                            : "bg-white border border-gray-200/90 text-gray-800 rounded-tl-xs"
                        }`}
                      >
                        {msg.attachment && (
                          <div className="rounded-xl border border-gray-200 bg-white p-3 flex items-center justify-between gap-3 mb-2.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className="bg-red-50 text-red-600 font-bold text-[10px] px-2 py-1 rounded-md shrink-0">
                                PDF
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-gray-900 truncate">
                                  {msg.attachment.name}
                                </p>
                                <span className="text-[11px] text-gray-400">
                                  {msg.attachment.size}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer shrink-0"
                              title="Download attachment"
                            >
                              <DownloadSimple size={16} weight="bold" />
                            </button>
                          </div>
                        )}

                        {msg.text && <p>{msg.text}</p>}
                      </div>

                      <div
                        className={`flex items-center gap-1 text-[11px] text-gray-400 mt-1 ${
                          isMe ? "pr-1" : "pl-1"
                        }`}
                      >
                        <span>{msg.time}</span>
                        {isMe && msg.status === "read" && (
                          <Checks
                            size={14}
                            weight="bold"
                            className="text-[#5B50EC]"
                          />
                        )}
                      </div>
                    </div>

                    {isMe && (
                      <img
                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120"
                        alt="Eleanor Vance"
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-gray-200 shrink-0 mt-0.5"
                      />
                    )}
                  </div>
                )
              })}
              <div ref={messagesEndRef} />
            </div>

            <form
              onSubmit={handleSendMessage}
              className="p-3.5 sm:p-4 border-t border-gray-100 flex items-center gap-2 sm:gap-3 bg-white shrink-0"
            >
              <button
                type="button"
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Attach file"
              >
                <Paperclip size={18} weight="bold" />
              </button>
              <button
                type="button"
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Insert emoji"
              >
                <Smiley size={18} weight="bold" />
              </button>

              <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-full px-4 py-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={
                    activeContact.isGroup
                      ? `Type a message to ${activeContact.name}...`
                      : "Type your message..."
                  }
                  className="w-full bg-transparent text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!messageInput.trim()}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#5B50EC] hover:bg-[#4F46E5] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-xs"
                aria-label="Send message"
              >
                <PaperPlaneTilt size={16} weight="fill" />
              </button>
            </form>
          </>
        )}

        {activeContact.isGroup && activeTab === "Members" && (
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 sm:px-7 py-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-xs sm:text-sm font-semibold text-gray-800">
                    <th className="py-3 px-3 sm:px-4 font-semibold">Member</th>
                    <th className="py-3 px-3 sm:px-4 font-semibold">Role</th>
                    <th className="py-3 px-3 sm:px-4 font-semibold">Designation</th>
                    <th className="py-3 px-3 sm:px-4 font-semibold">Status</th>
                    <th className="py-3 px-3 sm:px-4 font-semibold text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {groupMembers.map((member, index) => (
                    <tr
                      key={member.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3.5 px-3 sm:px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover ring-1 ring-gray-100 shrink-0"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement
                              target.src = "/images/alexander.png"
                            }}
                          />
                          <div className="min-w-0">
                            <h5 className="text-sm font-bold text-gray-900 leading-tight">
                              {member.name}
                            </h5>
                            <p className="text-xs text-gray-400 mt-0.5 truncate font-normal">
                              {member.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold ${
                            member.role === "Admin"
                              ? "bg-[#EDE9FE] text-[#6D28D9]"
                              : "bg-[#F1F5F9] text-[#64748B]"
                          }`}
                        >
                          {member.role}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 text-xs sm:text-sm text-gray-600 whitespace-nowrap">
                        {member.designation}
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                          {member.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 sm:px-4 text-center whitespace-nowrap relative">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setActiveActionMemberId(
                              activeActionMemberId === member.id ? null : member.id
                            )
                          }}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            activeActionMemberId === member.id
                              ? "bg-gray-100 text-gray-800"
                              : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                          }`}
                          aria-label={`Options for ${member.name}`}
                        >
                          <DotsThreeVertical size={18} weight="bold" />
                        </button>

                        {activeActionMemberId === member.id && (
                          <>
                            <div
                              className="fixed inset-0 z-30"
                              onClick={(e) => {
                                e.stopPropagation()
                                setActiveActionMemberId(null)
                              }}
                            />
                            <div
                              className={`absolute right-4 ${
                                index > groupMembers.length - 3 ? "bottom-10" : "top-10"
                              } z-40 w-36 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 text-xs text-gray-700 animate-in fade-in zoom-in-95 duration-100`}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedMemberForView(member)
                                  setActiveActionMemberId(null)
                                }}
                                className="w-full px-3.5 py-2 flex items-center gap-2.5 hover:bg-gray-50 text-gray-700 transition-colors text-left font-medium cursor-pointer"
                              >
                                <Eye size={15} className="text-gray-500" />
                                <span>View</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedMemberForEdit(member)
                                  setEditRole(member.role)
                                  setEditDesignation(member.designation)
                                  setActiveActionMemberId(null)
                                }}
                                className="w-full px-3.5 py-2 flex items-center gap-2.5 hover:bg-gray-50 text-gray-700 transition-colors text-left font-medium cursor-pointer"
                              >
                                <PencilSimple size={15} className="text-gray-500" />
                                <span>Update</span>
                              </button>
                              <div className="my-1 border-t border-gray-100" />
                              <button
                                type="button"
                                onClick={() => {
                                  setMemberToDelete(member)
                                  setActiveActionMemberId(null)
                                }}
                                className="w-full px-3.5 py-2 flex items-center gap-2.5 hover:bg-rose-50 text-rose-600 transition-colors text-left font-medium cursor-pointer"
                              >
                                <Trash size={15} className="text-rose-500" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeContact.isGroup && activeTab === "Shared Files" && (
          <>
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar px-5 sm:px-7 py-3">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-gray-100 text-[11px] sm:text-xs font-semibold text-gray-400 tracking-wider uppercase">
                      <th className="py-3 px-3 sm:px-4 w-10">
                        <input
                          type="checkbox"
                          checked={
                            selectedFileIds.length === sharedFiles.length &&
                            sharedFiles.length > 0
                          }
                          onChange={toggleSelectAllFiles}
                          className="w-4 h-4 rounded border-gray-300 text-[#5B50EC] accent-[#5B50EC] cursor-pointer align-middle"
                        />
                      </th>
                      <th className="py-3 px-3 sm:px-4 font-semibold">
                        <div className="flex items-center gap-1 cursor-pointer select-none group">
                          <span>NAME</span>
                          <ArrowsDownUp
                            size={12}
                            className="text-gray-400 group-hover:text-gray-700"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-3 sm:px-4 font-semibold">
                        <span>SHARED BY</span>
                      </th>
                      <th className="py-3 px-3 sm:px-4 font-semibold">
                        <div className="flex items-center gap-1 cursor-pointer select-none group">
                          <span>DATE</span>
                          <ArrowsDownUp
                            size={12}
                            className="text-gray-400 group-hover:text-gray-700"
                          />
                        </div>
                      </th>
                      <th className="py-3 px-3 sm:px-4 font-semibold">
                        <span>SIZE</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {sharedFiles.map((file) => {
                      const isSelected = selectedFileIds.includes(file.id)
                      return (
                        <tr
                          key={file.id}
                          className={`hover:bg-gray-50/60 transition-colors ${
                            isSelected ? "bg-[#5B50EC]/5" : ""
                          }`}
                        >
                          <td className="py-3.5 px-3 sm:px-4 w-10">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectFile(file.id)}
                              className="w-4 h-4 rounded border-gray-300 text-[#5B50EC] accent-[#5B50EC] cursor-pointer align-middle"
                            />
                          </td>
                          <td className="py-3.5 px-3 sm:px-4">
                            <div className="flex items-center gap-3">
                              {file.badgeType === "image" ? (
                                <span className="w-6 h-6 rounded bg-sky-50 border border-sky-200 text-sky-500 flex items-center justify-center shrink-0">
                                  <FileImage size={14} weight="bold" />
                                </span>
                              ) : (
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-bold border shrink-0 ${file.badgeBg} ${file.badgeTextCol}`}
                                >
                                  {file.badgeText}
                                </span>
                              )}
                              <span className="text-xs sm:text-sm font-medium text-gray-800 truncate">
                                {file.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-3 sm:px-4 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={file.sharedBy.avatar}
                                alt={file.sharedBy.name}
                                className="w-7 h-7 rounded-full object-cover ring-1 ring-gray-100 shrink-0"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement
                                  target.src = "/images/alexander.png"
                                }}
                              />
                              <span className="text-xs sm:text-sm text-gray-700 font-medium">
                                {file.sharedBy.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-3 sm:px-4 text-xs sm:text-sm text-gray-500 whitespace-nowrap">
                            {file.date}
                          </td>
                          <td className="py-3.5 px-3 sm:px-4 text-xs sm:text-sm text-gray-500 whitespace-nowrap">
                            {file.size}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <form
              onSubmit={handleSendMessage}
              className="p-3.5 sm:p-4 border-t border-gray-100 flex items-center gap-2 sm:gap-3 bg-white shrink-0"
            >
              <button
                type="button"
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Attach file"
              >
                <Paperclip size={18} weight="bold" />
              </button>
              <button
                type="button"
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors cursor-pointer shrink-0"
                title="Insert emoji"
              >
                <Smiley size={18} weight="bold" />
              </button>

              <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-full px-4 py-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={
                    activeContact.isGroup
                      ? `Type a message to ${activeContact.name}...`
                      : "Type your message..."
                  }
                  className="w-full bg-transparent text-xs sm:text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!messageInput.trim()}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#5B50EC] hover:bg-[#4F46E5] disabled:opacity-40 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-xs"
                aria-label="Send message"
              >
                <PaperPlaneTilt size={16} weight="fill" />
              </button>
            </form>
          </>
        )}

        {activeContact.isGroup && activeTab === "Group Settings" && (
          <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar p-5 space-y-4">
            <div className="p-5 rounded-2xl border border-gray-100 bg-white space-y-4 shadow-2xs">
              <h4 className="text-sm font-bold text-gray-900">Group Information</h4>
              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="w-14 h-14 rounded-full bg-[#EDE9FE] flex items-center justify-center text-[#5B50EC]">
                    <UsersThree size={26} weight="bold" />
                  </div>
                  <button
                    type="button"
                    className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#5B50EC] text-white flex items-center justify-center shadow-xs cursor-pointer hover:bg-[#4F46E5] transition-colors"
                    title="Change group photo"
                  >
                    <Camera size={11} weight="bold" />
                  </button>
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Group Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={groupNameInput}
                    onChange={(e) => setGroupNameInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-xs sm:text-sm text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
                    placeholder="Enter group name"
                  />
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-gray-100 bg-white space-y-3.5 shadow-2xs">
              <div className="flex items-start gap-2.5">
                <div className="text-[#5B50EC] mt-0.5">
                  <UsersThree size={18} weight="bold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">
                    Group Roles
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Manage group admins and member roles.
                  </p>
                </div>
              </div>

              <div
                onClick={() => setActiveTab("Members")}
                className="flex items-center justify-between pt-3 border-t border-gray-100 hover:bg-gray-50/50 p-2 -mx-2 rounded-xl transition-colors cursor-pointer"
              >
                <span className="text-xs sm:text-sm font-semibold text-gray-800">
                  Admins ({adminMembers.length})
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {adminMembers.slice(0, 3).map((admin) => (
                      <img
                        key={admin.id}
                        src={admin.avatar}
                        alt={admin.name}
                        className="w-7 h-7 rounded-full object-cover ring-2 ring-white"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          target.src = "/images/alexander.png"
                        }}
                      />
                    ))}
                  </div>
                  <CaretRight size={14} className="text-gray-400" weight="bold" />
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-gray-100 bg-white space-y-4 shadow-2xs">
              <div className="flex items-start gap-2.5">
                <div className="text-[#5B50EC] mt-0.5">
                  <ShieldCheck size={18} weight="bold" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">
                    Group Permissions
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Control what members can do in this group.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2 border-b border-gray-100">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700">
                    <ChatCircleDots size={16} className="text-gray-400" />
                    <span>Who can send messages?</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="sendMessagesPermission"
                        value="everyone"
                        checked={sendMessagesPermission === "everyone"}
                        onChange={() => setSendMessagesPermission("everyone")}
                        className="w-4 h-4 text-[#5B50EC] accent-[#5B50EC] cursor-pointer"
                      />
                      <span className="text-gray-700 font-medium">Everyone</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="sendMessagesPermission"
                        value="admins"
                        checked={sendMessagesPermission === "admins"}
                        onChange={() => setSendMessagesPermission("admins")}
                        className="w-4 h-4 text-[#5B50EC] accent-[#5B50EC] cursor-pointer"
                      />
                      <span className="text-gray-700 font-medium">Admins Only</span>
                    </label>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700">
                    <UserPlus size={16} className="text-gray-400" />
                    <span>Who can add members?</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="addMembersPermission"
                        value="everyone"
                        checked={addMembersPermission === "everyone"}
                        onChange={() => setAddMembersPermission("everyone")}
                        className="w-4 h-4 text-[#5B50EC] accent-[#5B50EC] cursor-pointer"
                      />
                      <span className="text-gray-700 font-medium">Everyone</span>
                    </label>
                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="radio"
                        name="addMembersPermission"
                        value="admins"
                        checked={addMembersPermission === "admins"}
                        onChange={() => setAddMembersPermission("admins")}
                        className="w-4 h-4 text-[#5B50EC] accent-[#5B50EC] cursor-pointer"
                      />
                      <span className="text-gray-700 font-medium">Admins Only</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-gray-100 bg-white space-y-4 shadow-2xs">
              <div className="flex items-start gap-2.5">
                <div className="text-[#5B50EC] mt-0.5">
                  <Sliders size={18} weight="bold" />
                </div>
                <h4 className="text-sm font-bold text-gray-900 leading-tight">
                  Additional Settings
                </h4>
              </div>

              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700">
                    <BellSlash size={16} className="text-gray-400" />
                    <span>Mute notifications for this group</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMuteNotifications(!muteNotifications)}
                    className={`w-10 h-5.5 rounded-full transition-colors relative cursor-pointer ${
                      muteNotifications ? "bg-[#5B50EC]" : "bg-gray-200"
                    }`}
                    aria-label="Toggle mute notifications"
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        muteNotifications ? "translate-x-4.5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700">
                    <PushPin size={16} className="text-gray-400" />
                    <span>Pin this group to the top of chat list</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPinGroup(!pinGroup)}
                    className={`w-10 h-5.5 rounded-full transition-colors relative cursor-pointer ${
                      pinGroup ? "bg-[#5B50EC]" : "bg-gray-200"
                    }`}
                    aria-label="Toggle pin group"
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        pinGroup ? "translate-x-4.5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-700">
                    <Archive size={16} className="text-gray-400" />
                    <span>Archive group (hide from active chats)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setArchiveGroup(!archiveGroup)}
                    className={`w-10 h-5.5 rounded-full transition-colors relative cursor-pointer ${
                      archiveGroup ? "bg-[#5B50EC]" : "bg-gray-200"
                    }`}
                    aria-label="Toggle archive group"
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        archiveGroup ? "translate-x-4.5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {selectedMemberForView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h4 className="text-base font-bold text-gray-900">Member Details</h4>
              <button
                type="button"
                onClick={() => setSelectedMemberForView(null)}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="pt-5 flex flex-col items-center text-center">
              <img
                src={selectedMemberForView.avatar}
                alt={selectedMemberForView.name}
                className="w-20 h-20 rounded-full object-cover ring-4 ring-[#EDE9FE] shadow-sm mb-3"
                onError={(e) => {
                  const target = e.target as HTMLImageElement
                  target.src = "/images/alexander.png"
                }}
              />
              <h5 className="text-base font-bold text-gray-900">
                {selectedMemberForView.name}
              </h5>
              <p className="text-xs text-gray-500 mt-0.5">
                {selectedMemberForView.email}
              </p>

              <div className="mt-4 flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    selectedMemberForView.role === "Admin"
                      ? "bg-[#EDE9FE] text-[#6D28D9]"
                      : "bg-[#F1F5F9] text-[#64748B]"
                  }`}
                >
                  {selectedMemberForView.role}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium bg-emerald-50 text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {selectedMemberForView.status}
                </span>
              </div>

              <div className="w-full mt-6 pt-4 border-t border-gray-100 text-left space-y-2.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Designation</span>
                  <span className="font-semibold text-gray-800">
                    {selectedMemberForView.designation}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Team</span>
                  <span className="font-semibold text-gray-800">
                    Product Experience Team
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMemberForView(null)}
                className="w-full mt-6 py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-bold transition-colors cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedMemberForEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h4 className="text-base font-bold text-gray-900">Update Member</h4>
              <button
                type="button"
                onClick={() => setSelectedMemberForEdit(null)}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <img
                  src={selectedMemberForEdit.avatar}
                  alt={selectedMemberForEdit.name}
                  className="w-10 h-10 rounded-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = "/images/alexander.png"
                  }}
                />
                <div>
                  <h5 className="text-xs font-bold text-gray-900">
                    {selectedMemberForEdit.name}
                  </h5>
                  <p className="text-[11px] text-gray-500">
                    {selectedMemberForEdit.email}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Role
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditRole("Admin")}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      editRole === "Admin"
                        ? "bg-[#EDE9FE] border-[#6D28D9] text-[#6D28D9]"
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Admin
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditRole("Member")}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      editRole === "Member"
                        ? "bg-[#F1F5F9] border-gray-400 text-gray-900"
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    Member
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Designation
                </label>
                <input
                  type="text"
                  value={editDesignation}
                  onChange={(e) => setEditDesignation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
                  placeholder="e.g. Product Designer"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedMemberForEdit(null)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveMemberEdit}
                  className="flex-1 py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {memberToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-2xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h4 className="text-base font-bold text-gray-900">Delete Member</h4>
              <button
                type="button"
                onClick={() => setMemberToDelete(null)}
                className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="py-4 text-center">
              <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center mb-3">
                <Trash size={24} weight="bold" />
              </div>
              <p className="text-sm font-semibold text-gray-800">
                Remove {memberToDelete.name}?
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Are you sure you want to remove this member from the group? They will lose access to team discussions and shared files.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setMemberToDelete(null)}
                className="flex-1 py-2.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteMember}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <ContactInfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        contact={activeContact}
      />
    </div>
  )
}
