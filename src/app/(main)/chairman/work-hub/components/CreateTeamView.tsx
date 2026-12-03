"use client"

import React, { useState, useMemo } from "react"
import {
  UsersThree,
  Briefcase,
  User,
  CheckCircle,
  Info,
  TreeStructure,
  ArrowUUpLeft,
  ArrowUUpRight,
  ArrowsClockwise,
  CornersOut,
  Plus,
  UserPlus,
  MagnifyingGlass,
  Check,
  CalendarBlank,
  Clock,
  Eye,
  PencilSimple,
  Trash,
  List,
  Stack,
  CaretDown,
  ArrowLeft,
} from "phosphor-react"
import SaveTeamStructureModal from "./SaveTeamStructureModal"
import {
  DeleteTeamStructureModal,
  EditTeamStructureModal,
  SavedStructureItem as ModalSavedStructureItem,
} from "../../../productmanager/workhub/PmTeamStructureModals"

type TeamRole = "Project Manager" | "Manager" | "Team Lead" | "Employee"
type TeamBuilderTab =
  | "Create Team Structure"
  | "My Team Structures"
  | "Other's Team Structures"

interface SavedStructureItem {
  id: string
  name: string
  structureName: string
  membersCount: number
  createdAt: string
  updatedAt: string
}

interface OtherPmStructureItem {
  id: string
  managerName: string
  managerRole: string
  avatar: string
  structureName: string
  teamSize: number
  lastUpdated: string
}

const OTHER_PM_STRUCTURES: OtherPmStructureItem[] = [
  {
    id: "pm-1",
    managerName: "Priya Shah",
    managerRole: "Project Manager",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
    structureName: "Product Experience & Membership",
    teamSize: 12,
    lastUpdated: "01 Dec 2026",
  },
  {
    id: "pm-2",
    managerName: "Arjun Rao",
    managerRole: "Project Manager",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
    structureName: "Core Engineering & Platform",
    teamSize: 10,
    lastUpdated: "29 Nov 2026",
  },
  {
    id: "pm-3",
    managerName: "Sneha Rao",
    managerRole: "Project Manager",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
    structureName: "UX & Delivery Team",
    teamSize: 8,
    lastUpdated: "27 Nov 2026",
  },
  {
    id: "pm-4",
    managerName: "Ravi Kumar",
    managerRole: "Project Manager",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
    structureName: "Reporting & Integrations",
    teamSize: 9,
    lastUpdated: "26 Nov 2026",
  },
]

interface TeamNode {
  id: string
  name: string
  role: TeamRole
  avatar: string
  children: TeamNode[]
}

interface DirectoryMember {
  id: string
  name: string
  empCode: string
  title: string
  avatar: string
}

const ROLES: TeamRole[] = [
  "Project Manager",
  "Manager",
  "Team Lead",
  "Employee",
]

const DIRECTORY_MEMBERS: DirectoryMember[] = [
  {
    id: "m-1",
    name: "Ayesha Rahman",
    empCode: "EMP1001",
    title: "Business Analyst",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-2",
    name: "Rizwan Ahmed",
    empCode: "EMP1002",
    title: "Software Engineer",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-3",
    name: "Nisha Kapoor",
    empCode: "EMP1003",
    title: "Project Coordinator",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-4",
    name: "Arif Hossain",
    empCode: "EMP1004",
    title: "UI/UX Designer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-5",
    name: "Megha Sen",
    empCode: "EMP1005",
    title: "HR Executive",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-6",
    name: "Salman Ali",
    empCode: "EMP1006",
    title: "Data Analyst",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "m-7",
    name: "Tanvir Hasan",
    empCode: "EMP1007",
    title: "Frontend Engineer",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
  },
]

const INITIAL_TREE: TeamNode = {
  id: "node-root",
  name: "Rizwan Ahmed",
  role: "Project Manager",
  avatar: DIRECTORY_MEMBERS[1].avatar,
  children: [
    {
      id: "node-ayesha",
      name: "Ayesha Rahman",
      role: "Manager",
      avatar: DIRECTORY_MEMBERS[0].avatar,
      children: [
        {
          id: "node-nisha",
          name: "Nisha Kapoor",
          role: "Team Lead",
          avatar: DIRECTORY_MEMBERS[2].avatar,
          children: [
            {
              id: "node-salman",
              name: "Salman Ali",
              role: "Employee",
              avatar: DIRECTORY_MEMBERS[5].avatar,
              children: [],
            },
            {
              id: "node-tanvir",
              name: "Tanvir Hasan",
              role: "Employee",
              avatar: DIRECTORY_MEMBERS[6].avatar,
              children: [],
            },
          ],
        },
      ],
    },
    {
      id: "node-arif",
      name: "Arif Hossain",
      role: "Manager",
      avatar: DIRECTORY_MEMBERS[3].avatar,
      children: [
        {
          id: "node-megha",
          name: "Megha Sen",
          role: "Team Lead",
          avatar: DIRECTORY_MEMBERS[4].avatar,
          children: [],
        },
      ],
    },
  ],
}

function findNode(node: TeamNode, id: string): TeamNode | null {
  if (node.id === id) return node
  for (const child of node.children) {
    const found = findNode(child, id)
    if (found) return found
  }
  return null
}

function updateNodeInTree(
  node: TeamNode,
  targetId: string,
  updater: (n: TeamNode) => TeamNode
): TeamNode {
  if (node.id === targetId) return updater(node)
  return {
    ...node,
    children: node.children.map((c) => updateNodeInTree(c, targetId, updater)),
  }
}

export default function CreateTeamView() {
  const [selectedRole, setSelectedRole] = useState<TeamRole>("Project Manager")
  const [activeCenterTab, setActiveCenterTab] = useState<TeamBuilderTab>(
    "Create Team Structure"
  )
  const [myStructures, setMyStructures] = useState<SavedStructureItem[]>([
    {
      id: "str-1",
      name: "GK Gym Life – Product Team Structure",
      structureName: "Core Delivery Structure",
      membersCount: 36,
      createdAt: "Dec 05, 2024",
      updatedAt: "Mar 12, 2025",
    },
    {
      id: "str-2",
      name: "HRMS Revamp – Delivery Map",
      structureName: "Core Delivery Structure",
      membersCount: 28,
      createdAt: "Jan 10, 2025",
      updatedAt: "Mar 28, 2025",
    },
    {
      id: "str-3",
      name: "Finance Automation – Execution Tree",
      structureName: "Core Delivery Structure",
      membersCount: 22,
      createdAt: "Dec 20, 2024",
      updatedAt: "Mar 18, 2025",
    },
    {
      id: "str-4",
      name: "Membership Platform – Ops Structure",
      structureName: "Core Delivery Structure",
      membersCount: 40,
      createdAt: "Jan 25, 2025",
      updatedAt: "Mar 30, 2025",
    },
  ])
  const [treeHistory, setTreeHistory] = useState<TeamNode[]>([INITIAL_TREE])
  const [historyIndex, setHistoryIndex] = useState(0)
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node-nisha")
  const [memberSearch, setMemberSearch] = useState("")
  const [selectedMemberId, setSelectedMemberId] = useState<string>("m-3")
  const [saveModalOpen, setSaveModalOpen] = useState(false)
  const [savedTeamName, setSavedTeamName] = useState("")
  const [savedNotice, setSavedNotice] = useState(false)
  const [otherSearch, setOtherSearch] = useState("")
  const [otherManagerFilter, setOtherManagerFilter] = useState("All Managers")
  const [otherManagerDropdownOpen, setOtherManagerDropdownOpen] =
    useState(false)
  const [otherSortBy, setOtherSortBy] = useState("Last Updated")
  const [otherSortDropdownOpen, setOtherSortDropdownOpen] = useState(false)
  const [otherStructures, setOtherStructures] =
    useState<OtherPmStructureItem[]>(OTHER_PM_STRUCTURES)
  const [viewingStructure, setViewingStructure] = useState<{
    title: string
    subtitle: string
    tree: TeamNode
    returnTab: "My Team Structures" | "Other's Team Structures"
  } | null>(null)
  const [editingStructure, setEditingStructure] = useState<{
    source: "my" | "other"
    item: ModalSavedStructureItem
  } | null>(null)
  const [deletingStructure, setDeletingStructure] = useState<{
    source: "my" | "other"
    item: ModalSavedStructureItem
  } | null>(null)

  const currentTree = treeHistory[historyIndex]
  const selectedNode = useMemo(
    () => findNode(currentTree, selectedNodeId) || currentTree,
    [currentTree, selectedNodeId]
  )

  const pushTree = (nextTree: TeamNode) => {
    const sliced = treeHistory.slice(0, historyIndex + 1)
    setTreeHistory([...sliced, nextTree])
    setHistoryIndex(sliced.length)
  }

  const handleAddChild = (parentId: string) => {
    const newId = `node-${Date.now()}`
    const newNode: TeamNode = {
      id: newId,
      name: "Unassigned",
      role: selectedRole,
      avatar: "",
      children: [],
    }
    const nextTree = updateNodeInTree(currentTree, parentId, (parent) => ({
      ...parent,
      children: [...parent.children, newNode],
    }))
    pushTree(nextTree)
    setSelectedNodeId(newId)
  }

  const handleAssignMember = (member: DirectoryMember) => {
    const nextTree = updateNodeInTree(currentTree, selectedNode.id, (n) => ({
      ...n,
      name: member.name,
      avatar: member.avatar,
    }))
    pushTree(nextTree)
    setSelectedMemberId(member.id)
  }

  const handleUndo = () => {
    if (historyIndex > 0) setHistoryIndex((i) => i - 1)
  }

  const handleRedo = () => {
    if (historyIndex < treeHistory.length - 1) setHistoryIndex((i) => i + 1)
  }

  const handleReset = () => {
    setTreeHistory([INITIAL_TREE])
    setHistoryIndex(0)
    setSelectedNodeId("node-nisha")
  }

  const filteredMembers = useMemo(() => {
    const q = memberSearch.toLowerCase()
    return DIRECTORY_MEMBERS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.empCode.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q)
    )
  }, [memberSearch])

  const renderNodeCard = (node: TeamNode, showAddBadge = false) => {
    const isSelected = node.id === selectedNode.id
    return (
      <div className="relative inline-flex items-center">
        <button
          type="button"
          onClick={() => setSelectedNodeId(node.id)}
          className={`relative flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white text-left transition-all cursor-pointer min-w-[146px] shadow-2xs ${
            isSelected
              ? "border-2 border-[#5B50EC] shadow-md shadow-[#5B50EC]/15"
              : "border border-gray-200/90 hover:border-[#C4B5FD]"
          }`}
        >
          {node.avatar ? (
            <img
              src={node.avatar}
              alt={node.name}
              className="w-8 h-8 rounded-full object-cover shrink-0"
            />
          ) : (
            <span className="w-8 h-8 rounded-full bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <User size={14} />
            </span>
          )}
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-gray-900 leading-tight truncate">
              {node.name}
            </p>
            <p
              className={`text-[10px] leading-tight mt-0.5 truncate ${
                isSelected ? "text-[#5B50EC] font-semibold" : "text-gray-400"
              }`}
            >
              {node.role}
            </p>
          </div>
        </button>

        {showAddBadge && (
          <button
            type="button"
            onClick={() => handleAddChild(node.id)}
            aria-label={`Add child to ${node.name}`}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#5B50EC] text-white flex items-center justify-center shadow-xs hover:bg-[#4F46E5] cursor-pointer"
          >
            <Plus size={11} weight="bold" />
          </button>
        )}
      </div>
    )
  }

  const renderAddSlot = (parentId: string, compact = false) => (
    <button
      type="button"
      onClick={() => handleAddChild(parentId)}
      aria-label="Add child node"
      className={`relative inline-flex items-center justify-center gap-1 rounded-xl border border-dashed border-[#C4B5FD] bg-[#FAF8FF] hover:bg-[#F3F0FF] text-[#5B50EC] transition-colors cursor-pointer ${
        compact ? "w-11 h-10" : "w-11 h-12"
      }`}
    >
      <Plus size={11} weight="bold" />
      <User size={13} weight="regular" />
      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#5B50EC] text-white flex items-center justify-center shadow-2xs">
        <Plus size={9} weight="bold" />
      </span>
    </button>
  )

  const renderSubtree = (node: TeamNode, depth = 0): React.ReactNode => {
    const hasChildren = node.children.length > 0
    return (
      <div key={node.id} className="flex flex-col items-center">
        {renderNodeCard(node, depth === 1 || node.id === selectedNode.id)}

        <div className="w-px h-4 bg-gray-200" />

        <div className="relative flex items-start gap-4 pt-4 border-t border-gray-200">
          {hasChildren &&
            node.children.map((child) => (
              <div
                key={child.id}
                className="relative flex flex-col items-center"
              >
                <div className="w-px h-4 bg-gray-200 -mt-4" />
                {child.role === "Employee" ? (
                  renderNodeCard(child, false)
                ) : (
                  renderSubtree(child, depth + 1)
                )}
              </div>
            ))}

          <div className="relative flex flex-col items-center">
            <div className="w-px h-4 bg-gray-200 -mt-4" />
            {renderAddSlot(node.id, depth >= 2)}
          </div>
        </div>
      </div>
    )
  }

  const renderOrgThumbnail = () => (
    <div className="w-full sm:w-[190px] min-h-[175px] rounded-2xl bg-[#F5F7FB] border border-gray-100 flex items-center justify-center p-4 shrink-0">
      <div className="flex flex-col items-center">
        <div className="w-12 h-5 rounded-md bg-[#5B50EC] text-white flex items-center justify-center shadow-2xs">
          <User size={11} weight="fill" />
        </div>
        <div className="w-px h-4 bg-[#CBD5E1]" />
        <div className="w-[104px] border-t border-[#CBD5E1] flex justify-between">
          {[0, 1, 2].map((col) => (
            <div key={col} className="flex flex-col items-center">
              <div className="w-px h-3.5 bg-[#CBD5E1]" />
              <div className="w-7 h-4 rounded-sm bg-[#C7D2FE] text-[#5B50EC] flex items-center justify-center">
                <User size={9} weight="fill" />
              </div>
              <div className="w-px h-3 bg-[#CBD5E1]" />
              <div className="w-6 border-t border-[#CBD5E1] flex justify-between">
                {[0, 1].map((leaf) => (
                  <div key={leaf} className="flex flex-col items-center">
                    <div className="w-px h-2.5 bg-[#CBD5E1]" />
                    <span className="w-3.5 h-3.5 rounded-full bg-[#C7D2FE] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5B50EC]" />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  const renderTabBar = (centered = false) => (
    <div
      className={`bg-white/75 backdrop-blur-xs rounded-2xl p-1.5 border border-white/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] shadow-2xs ${
        centered ? "max-w-[680px] mx-auto w-full" : ""
      }`}
    >
      {(
        [
          "Create Team Structure",
          "My Team Structures",
          "Other's Team Structures",
        ] as const
      ).map((tab) => {
        const isActive = activeCenterTab === tab
        return (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveCenterTab(tab)}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 flex-1 transition-all cursor-pointer ${
              isActive
                ? "bg-[#5B50EC] text-white shadow-xs"
                : "text-gray-600 hover:text-gray-900 hover:bg-white/60"
            }`}
          >
            <UsersThree size={15} weight="regular" className="shrink-0" />
            <span>{tab}</span>
          </button>
        )
      })}
    </div>
  )

  const renderReadOnlyTree = (node: TeamNode) => (
    <div key={node.id} className="flex flex-col items-center">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-2xs px-3.5 py-2.5 flex items-center gap-2.5 min-w-[165px]">
        <img
          src={node.avatar}
          alt={node.name}
          className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
        />
        <div className="min-w-0">
          <p className="text-xs font-bold text-gray-900 truncate">
            {node.name}
          </p>
          <p className="text-[10px] font-semibold text-[#5B50EC] mt-0.5 truncate">
            {node.role}
          </p>
        </div>
      </div>

      {node.children.length > 0 && (
        <>
          <div className="w-px h-5 bg-gray-200" />
          {node.children.length > 1 && (
            <div className="w-56 h-px bg-gray-200" />
          )}
          <div className="flex items-start justify-center gap-6">
            {node.children.map((child) => (
              <div key={child.id} className="flex flex-col items-center">
                <div className="w-px h-4 bg-gray-200" />
                {renderReadOnlyTree(child)}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )

  const handleSaveEditedStructure = (updated: ModalSavedStructureItem) => {
    if (!editingStructure) return
    if (editingStructure.source === "my") {
      setMyStructures((prev) =>
        prev.map((s) => (s.id === updated.id ? updated : s))
      )
    } else {
      setOtherStructures((prev) =>
        prev.map((o) =>
          o.id === updated.id
            ? {
                ...o,
                managerName: updated.name,
                structureName: updated.structureName,
                teamSize: updated.membersCount,
                lastUpdated: updated.updatedAt,
              }
            : o
        )
      )
    }
    setEditingStructure(null)
  }

  const handleConfirmDeleteStructure = (id: string) => {
    if (!deletingStructure) return
    if (deletingStructure.source === "my") {
      setMyStructures((prev) => prev.filter((s) => s.id !== id))
    } else {
      setOtherStructures((prev) => prev.filter((o) => o.id !== id))
    }
    setDeletingStructure(null)
  }

  const renderStructureModals = () => (
    <>
      <EditTeamStructureModal
        item={editingStructure?.item ?? null}
        onClose={() => setEditingStructure(null)}
        onSave={handleSaveEditedStructure}
      />
      <DeleteTeamStructureModal
        item={deletingStructure?.item ?? null}
        onClose={() => setDeletingStructure(null)}
        onConfirmDelete={handleConfirmDeleteStructure}
      />
    </>
  )

  if (viewingStructure) {
    return (
      <div className="space-y-5">
        <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveCenterTab(viewingStructure.returnTab)
                  setViewingStructure(null)
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft size={14} weight="bold" />
                <span>Back</span>
              </button>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  {viewingStructure.title}
                </h3>
                <p className="text-xs text-gray-500">
                  {viewingStructure.subtitle}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F0FF] text-[#5B50EC] text-xs font-semibold">
              <TreeStructure size={14} weight="bold" />
              <span>Team Structure View</span>
            </span>
          </div>

          <div className="overflow-x-auto py-6">
            <div className="min-w-[520px] flex justify-center">
              {renderReadOnlyTree(viewingStructure.tree)}
            </div>
          </div>
        </div>
        {renderStructureModals()}
      </div>
    )
  }

  if (activeCenterTab === "My Team Structures") {
    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Project Manager Team Structures
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            View team maps and structures created by Project Managers across
            active projects.
          </p>
        </div>

        {renderTabBar(true)}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {myStructures.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-5 items-stretch"
            >
              {renderOrgThumbnail()}

              <div className="flex-1 flex flex-col justify-between gap-3 min-w-0">
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-gray-900 leading-snug">
                    {item.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs">
                    <List size={14} className="text-[#5B50EC] shrink-0" />
                    <span className="text-gray-500">Structure Name:</span>
                    <span className="font-bold text-gray-800 truncate">
                      {item.structureName}
                    </span>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F3F0FF] text-[#5B50EC] text-xs font-semibold">
                      <UsersThree size={13} weight="regular" />
                      <span>{item.membersCount} Members</span>
                    </span>
                  </div>

                  <div className="space-y-1 pt-0.5 text-xs">
                    <div className="flex items-center gap-1.5">
                      <CalendarBlank
                        size={13}
                        className="text-gray-400 shrink-0"
                      />
                      <span className="text-gray-500">Created:</span>
                      <span className="font-semibold text-gray-800">
                        {item.createdAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={13} className="text-gray-400 shrink-0" />
                      <span className="text-gray-500">Updated:</span>
                      <span className="font-semibold text-gray-800">
                        {item.updatedAt}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setViewingStructure({
                        title: item.name,
                        subtitle: `Structure Name: ${item.structureName} • ${item.membersCount} Members`,
                        tree: {
                          ...INITIAL_TREE,
                          name: item.name.split("–")[0].trim() || INITIAL_TREE.name,
                        },
                        returnTab: "My Team Structures",
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F3F0FF] hover:bg-[#EDE9FE] text-[#5B50EC] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Eye size={14} weight="regular" />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingStructure({ source: "my", item })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <PencilSimple size={14} weight="regular" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeletingStructure({ source: "my", item })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2]/60 hover:bg-[#FEE2E2] text-[#EF4444] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Trash size={14} weight="regular" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {renderStructureModals()}
      </div>
    )
  }

  if (activeCenterTab === "Other's Team Structures") {
    const filteredOtherStructures = otherStructures.filter((item) => {
      const q = otherSearch.toLowerCase()
      const matchesSearch =
        item.managerName.toLowerCase().includes(q) ||
        item.structureName.toLowerCase().includes(q)
      const matchesManager =
        otherManagerFilter === "All Managers" ||
        item.managerName === otherManagerFilter
      return matchesSearch && matchesManager
    })

    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Project Manager Team Structures
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            View team maps and structures created by Project Managers across
            active projects.
          </p>
        </div>

        {renderTabBar(true)}

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <MagnifyingGlass
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={otherSearch}
              onChange={(e) => setOtherSearch(e.target.value)}
              placeholder="Search by Project Manager name or structure name..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-100 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC] shadow-2xs"
            />
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setOtherManagerDropdownOpen((prev) => !prev)
                  setOtherSortDropdownOpen(false)
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-100 text-xs font-medium text-gray-700 hover:bg-gray-50 shadow-2xs cursor-pointer transition-colors"
              >
                <User size={14} className="text-gray-500" weight="regular" />
                <span>
                  {otherManagerFilter === "All Managers"
                    ? "Project Manager"
                    : otherManagerFilter}
                </span>
                <CaretDown size={12} className="text-gray-400" />
              </button>

              {otherManagerDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-44 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-20 space-y-0.5">
                  {["All Managers", ...otherStructures.map((i) => i.managerName)].map(
                    (name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => {
                          setOtherManagerFilter(name)
                          setOtherManagerDropdownOpen(false)
                        }}
                        className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer ${
                          otherManagerFilter === name
                            ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <span className="truncate">{name}</span>
                        {otherManagerFilter === name && (
                          <Check size={12} weight="bold" />
                        )}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setOtherSortDropdownOpen((prev) => !prev)
                  setOtherManagerDropdownOpen(false)
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-100 text-xs font-medium text-gray-700 hover:bg-gray-50 shadow-2xs cursor-pointer transition-colors"
              >
                <CalendarBlank
                  size={14}
                  className="text-gray-500"
                  weight="regular"
                />
                <span>{otherSortBy}</span>
                <CaretDown size={12} className="text-gray-400" />
              </button>

              {otherSortDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-36 bg-white rounded-xl shadow-lg border border-gray-100 p-1.5 z-20 space-y-0.5">
                  {["Last Updated", "Team Size", "Manager Name"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setOtherSortBy(opt)
                        setOtherSortDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium text-left cursor-pointer ${
                        otherSortBy === opt
                          ? "bg-[#5B50EC]/10 text-[#5B50EC]"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span>{opt}</span>
                      {otherSortBy === opt && <Check size={12} weight="bold" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredOtherStructures.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs hover:shadow-md transition-shadow flex flex-col sm:flex-row gap-5 items-stretch"
            >
              {renderOrgThumbnail()}

              <div className="flex-1 flex flex-col justify-between gap-3 min-w-0">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={item.avatar}
                      alt={item.managerName}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-gray-900 leading-tight truncate">
                        {item.managerName}
                      </h3>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EDE9FE] text-[#5B50EC] text-[10px] font-semibold mt-0.5">
                        {item.managerRole}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <Stack size={14} className="text-gray-400 shrink-0" />
                      <span className="text-gray-500 shrink-0">
                        Structure Name:
                      </span>
                      <span className="font-bold text-gray-900 truncate">
                        {item.structureName}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <UsersThree
                        size={14}
                        className="text-gray-400 shrink-0"
                      />
                      <span className="text-gray-500">Team Size:</span>
                      <span className="font-bold text-gray-900">
                        {item.teamSize}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <CalendarBlank
                        size={14}
                        className="text-gray-400 shrink-0"
                      />
                      <span className="text-gray-500">Last Updated:</span>
                      <span className="font-bold text-gray-900">
                        {item.lastUpdated}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setViewingStructure({
                        title: `${item.managerName} – ${item.structureName}`,
                        subtitle: `${item.managerRole} • ${item.teamSize} Members`,
                        tree: {
                          ...INITIAL_TREE,
                          name: item.managerName,
                          role: "Project Manager",
                          avatar: item.avatar,
                        },
                        returnTab: "Other's Team Structures",
                      })
                    }
                    className="flex-1 py-2 px-3 rounded-xl bg-[#EDE9FE]/80 hover:bg-[#EDE9FE] text-[#5B50EC] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Eye size={14} weight="regular" />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingStructure({
                        source: "other",
                        item: {
                          id: item.id,
                          name: item.managerName,
                          structureName: item.structureName,
                          membersCount: item.teamSize,
                          createdAt: item.lastUpdated,
                          updatedAt: item.lastUpdated,
                        },
                      })
                    }
                    className="py-2 px-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <PencilSimple size={14} weight="regular" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDeletingStructure({
                        source: "other",
                        item: {
                          id: item.id,
                          name: item.managerName,
                          structureName: item.structureName,
                          membersCount: item.teamSize,
                          createdAt: item.lastUpdated,
                          updatedAt: item.lastUpdated,
                        },
                      })
                    }
                    className="py-2 px-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2]/60 hover:bg-[#FEE2E2] text-[#EF4444] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash size={14} weight="regular" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {renderStructureModals()}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-white/80 border border-purple-100/70 text-[#5B50EC] flex items-center justify-center shrink-0 shadow-2xs">
          <UsersThree size={22} weight="regular" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Create Team
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            Build your reporting structure by selecting roles and assigning
            members.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[220px_1fr_290px] gap-4 items-stretch">
        <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-2xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Briefcase size={15} className="text-[#5B50EC]" weight="regular" />
              <h3 className="text-sm font-bold text-gray-900">Roles</h3>
            </div>

            <div className="space-y-2">
              {ROLES.map((role) => {
                const isSelected = selectedRole === role
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#5B50EC] bg-[#F5F3FF] text-[#5B50EC]"
                        : "border-gray-200/80 bg-white text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <User size={14} weight="regular" />
                      <span>{role}</span>
                    </span>
                    {isSelected ? (
                      <CheckCircle
                        size={17}
                        weight="fill"
                        className="text-[#5B50EC]"
                      />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-gray-300 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl bg-[#F5F3FF] border border-[#EDE9FE] px-3 py-2 flex items-center gap-2 text-[11px] text-[#5B50EC] font-medium">
            <Info size={14} className="shrink-0" />
            <span>Select a role, then click +</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 min-w-0">
          {renderTabBar(false)}

          <div className="flex-1 bg-white rounded-3xl border border-gray-100 p-4 sm:p-5 shadow-2xs flex flex-col justify-between min-h-[440px] relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <TreeStructure
                    size={16}
                    className="text-[#5B50EC]"
                    weight="regular"
                  />
                  <h3 className="text-sm font-bold text-gray-900">
                    Team Structure Builder
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <div className="inline-flex items-center rounded-xl border border-gray-200 bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={handleUndo}
                      disabled={historyIndex === 0}
                      aria-label="Undo"
                      className="p-1.5 text-gray-500 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUUpLeft size={14} />
                    </button>
                    <div className="w-px h-4 bg-gray-200" />
                    <button
                      type="button"
                      onClick={handleRedo}
                      disabled={historyIndex >= treeHistory.length - 1}
                      aria-label="Redo"
                      className="p-1.5 text-gray-500 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUUpRight size={14} />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-medium text-gray-600 cursor-pointer"
                  >
                    <ArrowsClockwise size={13} />
                    <span>Reset</span>
                  </button>

                  <button
                    type="button"
                    aria-label="Expand canvas"
                    className="p-1.5 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 cursor-pointer"
                  >
                    <CornersOut size={14} />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-x-auto py-3 flex items-start justify-center">
                {renderSubtree(currentTree)}
              </div>

              <div className="flex justify-end pt-2">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5F3FF] border border-[#EDE9FE] text-[11px] font-semibold text-[#5B50EC]">
                  <span className="w-4 h-4 rounded-full bg-[#5B50EC] text-white flex items-center justify-center">
                    <Plus size={10} weight="bold" />
                  </span>
                  <span>Click + to add child</span>
                </div>
              </div>
            </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 p-4 shadow-2xs flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <UserPlus size={16} className="text-[#5B50EC]" weight="regular" />
              <h3 className="text-sm font-bold text-gray-900">Select Member</h3>
            </div>

            <div className="rounded-xl bg-[#F5F3FF] border border-[#EDE9FE] px-3 py-2 flex items-center gap-2 text-xs">
              <User size={14} className="text-[#5B50EC] shrink-0" />
              <span className="text-gray-600">Selected Node:</span>
              <span className="font-bold text-[#5B50EC] truncate">
                {selectedNode.role}
              </span>
            </div>

            <div className="relative">
              <MagnifyingGlass
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={memberSearch}
                onChange={(e) => setMemberSearch(e.target.value)}
                placeholder="Search employee by name, ID..."
                className="w-full pl-8 pr-3 py-2 rounded-xl border border-gray-200 bg-white text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC] focus:ring-1 focus:ring-[#5B50EC]"
              />
            </div>

            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-0.5">
              {filteredMembers.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedMemberId(member.id)}
                  className={`flex items-center justify-between gap-2 p-2 rounded-xl border transition-colors cursor-pointer ${
                    selectedMemberId === member.id
                      ? "border-[#C4B5FD] bg-[#FAF8FF]"
                      : "border-gray-100 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-8 h-8 rounded-full object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-gray-900 truncate">
                        {member.name}
                      </p>
                      <p className="text-[10px] text-gray-400 truncate">
                        {member.empCode} • {member.title}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleAssignMember(member)
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#5B50EC] text-[11px] font-semibold shrink-0 cursor-pointer transition-colors"
                  >
                    Assign
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const member =
                DIRECTORY_MEMBERS.find((m) => m.id === selectedMemberId) ||
                DIRECTORY_MEMBERS[0]
              handleAssignMember(member)
            }}
            className="w-full py-2.5 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <UserPlus size={14} weight="regular" />
            <span>Assign to Selected Node</span>
          </button>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2.5 pt-1">
        {savedNotice && (
          <span className="text-xs font-semibold text-[#059669] mr-2">
            {savedTeamName ? `Saved "${savedTeamName}"!` : "Team structure saved!"}
          </span>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="px-5 py-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={() => setSaveModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4F46E5] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Check size={14} weight="bold" />
          <span>Save Team Structure</span>
        </button>
      </div>

      <SaveTeamStructureModal
        isOpen={saveModalOpen}
        initialTeamName={savedTeamName || "GK Gym Life – Product Team Structure"}
        onClose={() => setSaveModalOpen(false)}
        onSave={(teamName) => {
          setSavedTeamName(teamName)
          setMyStructures((prev) => [
            {
              id: `str-${Date.now()}`,
              name: teamName,
              structureName: "Core Delivery Structure",
              membersCount: 12,
              createdAt: "Today",
              updatedAt: "Just now",
            },
            ...prev,
          ])
          setSaveModalOpen(false)
          setSavedNotice(true)
          setTimeout(() => setSavedNotice(false), 3000)
        }}
      />
      {renderStructureModals()}
    </div>
  )
}
