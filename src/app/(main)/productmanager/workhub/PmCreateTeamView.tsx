"use client"

import React, { useMemo, useState } from "react"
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
  ArrowLeft,
} from "phosphor-react"
import SaveTeamStructureModal from "../../chairman/work-hub/components/SaveTeamStructureModal"
import {
  DeleteTeamStructureModal,
  EditTeamStructureModal,
  SavedStructureItem,
} from "./PmTeamStructureModals"

type TeamRole = "Project Manager" | "Manager" | "Team Lead" | "Employee"
export type PmTeamSubTab = "Create Team Structure" | "My Team Structures"

interface TeamNode {
  id: string
  name: string
  role: TeamRole
  avatar: string
  parentId: string | null
}

interface EmployeeOption {
  id: string
  empCode: string
  name: string
  designation: string
  avatar: string
}

interface PmCreateTeamViewProps {
  activeSubTab: PmTeamSubTab
  onSubTabChange: (tab: PmTeamSubTab) => void
  onCancel?: () => void
}

const ROLES_LIST: TeamRole[] = [
  "Project Manager",
  "Manager",
  "Team Lead",
  "Employee",
]

const EMPLOYEES_POOL: EmployeeOption[] = [
  {
    id: "emp-1",
    empCode: "EMP1001",
    name: "Ayesha Rahman",
    designation: "Business Analyst",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-2",
    empCode: "EMP1002",
    name: "Rizwan Ahmed",
    designation: "Software Engineer",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-3",
    empCode: "EMP1003",
    name: "Nisha Kapoor",
    designation: "Project Coordinator",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-4",
    empCode: "EMP1004",
    name: "Arif Hossain",
    designation: "UI/UX Designer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-5",
    empCode: "EMP1005",
    name: "Megha Sen",
    designation: "HR Executive",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: "emp-6",
    empCode: "EMP1006",
    name: "Salman Ali",
    designation: "Data Analyst",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
  },
]

const INITIAL_TREE_NODES: TeamNode[] = [
  {
    id: "node-1",
    name: "Rizwan Ahmed",
    role: "Project Manager",
    avatar: EMPLOYEES_POOL[1].avatar,
    parentId: null,
  },
  {
    id: "node-2",
    name: "Ayesha Rahman",
    role: "Manager",
    avatar: EMPLOYEES_POOL[0].avatar,
    parentId: "node-1",
  },
  {
    id: "node-3",
    name: "Arif Hossain",
    role: "Manager",
    avatar: EMPLOYEES_POOL[3].avatar,
    parentId: "node-1",
  },
  {
    id: "node-4",
    name: "Nisha Kapoor",
    role: "Team Lead",
    avatar: EMPLOYEES_POOL[2].avatar,
    parentId: "node-2",
  },
  {
    id: "node-5",
    name: "Megha Sen",
    role: "Team Lead",
    avatar: EMPLOYEES_POOL[4].avatar,
    parentId: "node-3",
  },
  {
    id: "node-6",
    name: "Salman Ali",
    role: "Employee",
    avatar: EMPLOYEES_POOL[5].avatar,
    parentId: "node-4",
  },
  {
    id: "node-7",
    name: "Tanvir Hasan",
    role: "Employee",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80",
    parentId: "node-4",
  },
]

interface SavedStructureWithNodes extends SavedStructureItem {
  nodes?: TeamNode[]
}

const INITIAL_SAVED_STRUCTURES: SavedStructureWithNodes[] = [
  {
    id: "pm-st-1",
    name: "GK Gym Life – Product Team Structure",
    structureName: "Core Delivery Structure",
    membersCount: 36,
    createdAt: "Dec 05, 2024",
    updatedAt: "Mar 12, 2025",
    nodes: INITIAL_TREE_NODES,
  },
  {
    id: "pm-st-2",
    name: "HRMS Revamp – Delivery Map",
    structureName: "Core Delivery Structure",
    membersCount: 28,
    createdAt: "Jan 10, 2025",
    updatedAt: "Mar 28, 2025",
    nodes: [
      {
        id: "st2-1",
        name: "Ayesha Rahman",
        role: "Project Manager",
        avatar: EMPLOYEES_POOL[0].avatar,
        parentId: null,
      },
      {
        id: "st2-2",
        name: "Rizwan Ahmed",
        role: "Manager",
        avatar: EMPLOYEES_POOL[1].avatar,
        parentId: "st2-1",
      },
      {
        id: "st2-3",
        name: "Nisha Kapoor",
        role: "Team Lead",
        avatar: EMPLOYEES_POOL[2].avatar,
        parentId: "st2-2",
      },
      {
        id: "st2-4",
        name: "Salman Ali",
        role: "Employee",
        avatar: EMPLOYEES_POOL[5].avatar,
        parentId: "st2-3",
      },
    ],
  },
  {
    id: "pm-st-3",
    name: "Finance Automation – Execution Tree",
    structureName: "Core Delivery Structure",
    membersCount: 22,
    createdAt: "Dec 20, 2024",
    updatedAt: "Mar 18, 2025",
    nodes: [
      {
        id: "st3-1",
        name: "Arif Hossain",
        role: "Project Manager",
        avatar: EMPLOYEES_POOL[3].avatar,
        parentId: null,
      },
      {
        id: "st3-2",
        name: "Megha Sen",
        role: "Manager",
        avatar: EMPLOYEES_POOL[4].avatar,
        parentId: "st3-1",
      },
      {
        id: "st3-3",
        name: "Salman Ali",
        role: "Team Lead",
        avatar: EMPLOYEES_POOL[5].avatar,
        parentId: "st3-2",
      },
    ],
  },
  {
    id: "pm-st-4",
    name: "Membership Platform – Ops Structure",
    structureName: "Core Delivery Structure",
    membersCount: 40,
    createdAt: "Jan 25, 2025",
    updatedAt: "Mar 30, 2025",
    nodes: [
      {
        id: "st4-1",
        name: "Nisha Kapoor",
        role: "Project Manager",
        avatar: EMPLOYEES_POOL[2].avatar,
        parentId: null,
      },
      {
        id: "st4-2",
        name: "Ayesha Rahman",
        role: "Manager",
        avatar: EMPLOYEES_POOL[0].avatar,
        parentId: "st4-1",
      },
      {
        id: "st4-3",
        name: "Arif Hossain",
        role: "Manager",
        avatar: EMPLOYEES_POOL[3].avatar,
        parentId: "st4-1",
      },
    ],
  },
]

function MiniOrgChartPreview() {
  return (
    <div className="w-full sm:w-44 h-44 rounded-2xl bg-[#F3F4F8] flex flex-col items-center justify-center p-3 shrink-0 select-none">
      <div className="w-12 h-6 rounded-lg bg-[#5B50EC] flex items-center justify-center shadow-2xs">
        <User size={11} weight="fill" className="text-white" />
      </div>
      <div className="w-px h-3 bg-gray-300" />
      <div className="w-28 h-px bg-gray-300" />
      <div className="flex items-start justify-between w-32">
        {[0, 1, 2].map((col) => (
          <div key={col} className="flex flex-col items-center">
            <div className="w-px h-2.5 bg-gray-300" />
            <div className="w-8 h-5 rounded-md bg-[#C7C2FA] flex items-center justify-center">
              <User size={9} weight="fill" className="text-[#5B50EC]" />
            </div>
            <div className="w-px h-2.5 bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-[#DDD9FC] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5B50EC]" />
              </span>
              <span className="w-3.5 h-3.5 rounded-full bg-[#DDD9FC] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5B50EC]" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PmCreateTeamView({
  activeSubTab,
  onSubTabChange,
  onCancel,
}: PmCreateTeamViewProps) {
  const [selectedRole, setSelectedRole] = useState<TeamRole>("Project Manager")
  const [nodes, setNodes] = useState<TeamNode[]>(INITIAL_TREE_NODES)
  const [history, setHistory] = useState<TeamNode[][]>([])
  const [redoStack, setRedoStack] = useState<TeamNode[][]>([])
  const [selectedNodeId, setSelectedNodeId] = useState<string>("node-4")
  const [searchQuery, setSearchQuery] = useState("")
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false)
  const [savedStructures, setSavedStructures] = useState<
    SavedStructureWithNodes[]
  >(INITIAL_SAVED_STRUCTURES)
  const [viewingStructure, setViewingStructure] =
    useState<SavedStructureWithNodes | null>(null)
  const [editingStructure, setEditingStructure] =
    useState<SavedStructureWithNodes | null>(null)
  const [deletingStructure, setDeletingStructure] =
    useState<SavedStructureWithNodes | null>(null)

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) ?? nodes[0],
    [nodes, selectedNodeId]
  )

  const filteredEmployees = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return EMPLOYEES_POOL
    return EMPLOYEES_POOL.filter(
      (emp) =>
        emp.name.toLowerCase().includes(q) ||
        emp.empCode.toLowerCase().includes(q) ||
        emp.designation.toLowerCase().includes(q)
    )
  }, [searchQuery])

  const commitNodes = (nextNodes: TeamNode[]) => {
    setHistory((prev) => [...prev, nodes])
    setRedoStack([])
    setNodes(nextNodes)
  }

  const handleUndo = () => {
    if (history.length === 0) return
    const previous = history[history.length - 1]
    setRedoStack((prev) => [...prev, nodes])
    setHistory((prev) => prev.slice(0, -1))
    setNodes(previous)
  }

  const handleRedo = () => {
    if (redoStack.length === 0) return
    const next = redoStack[redoStack.length - 1]
    setHistory((prev) => [...prev, nodes])
    setRedoStack((prev) => prev.slice(0, -1))
    setNodes(next)
  }

  const handleReset = () => {
    commitNodes(INITIAL_TREE_NODES)
    setSelectedNodeId("node-4")
  }

  const handleAddChildNode = (parentId: string) => {
    const newId = `node-${Date.now()}`
    const poolMatch = EMPLOYEES_POOL[nodes.length % EMPLOYEES_POOL.length]
    const newNode: TeamNode = {
      id: newId,
      name: poolMatch.name,
      role: selectedRole,
      avatar: poolMatch.avatar,
      parentId,
    }
    commitNodes([...nodes, newNode])
    setSelectedNodeId(newId)
  }

  const handleAssignEmployeeToSelected = (emp: EmployeeOption) => {
    if (!selectedNode) return
    const updated = nodes.map((n) =>
      n.id === selectedNode.id
        ? { ...n, name: emp.name, avatar: emp.avatar }
        : n
    )
    commitNodes(updated)
  }

  const handleSaveStructure = (structureName: string) => {
    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })
    const newItem: SavedStructureWithNodes = {
      id: `pm-st-${Date.now()}`,
      name: structureName,
      structureName: "Core Delivery Structure",
      membersCount: nodes.length,
      createdAt: today,
      updatedAt: today,
      nodes,
    }
    setSavedStructures((prev) => [newItem, ...prev])
    setViewingStructure(null)
    onSubTabChange("My Team Structures")
  }

  const handleEditStructureSave = (updated: SavedStructureItem) => {
    setSavedStructures((prev) =>
      prev.map((item) =>
        item.id === updated.id ? { ...item, ...updated } : item
      )
    )
    setEditingStructure(null)
  }

  const handleDeleteSavedStructure = (id: string) => {
    setSavedStructures((prev) => prev.filter((item) => item.id !== id))
    setDeletingStructure(null)
    if (viewingStructure?.id === id) {
      setViewingStructure(null)
    }
  }

  const rootNode = nodes.find((n) => n.parentId === null) ?? nodes[0]
  const managerNodes = nodes.filter((n) => n.parentId === rootNode?.id)

  const renderNodeCard = (
    node: TeamNode,
    compact = false,
    showAddOnCorner = false
  ) => {
    const isSelected = node.id === selectedNode?.id
    return (
      <div
        key={node.id}
        className="relative inline-flex flex-col items-center"
      >
        <button
          type="button"
          onClick={() => setSelectedNodeId(node.id)}
          className={`bg-white rounded-2xl transition-all cursor-pointer text-left ${
            compact
              ? "px-3.5 py-2.5 flex flex-col items-center text-center min-w-[105px]"
              : "px-3.5 py-2.5 flex items-center gap-2.5 min-w-[165px]"
          } ${
            isSelected
              ? "border-2 border-[#5B50EC] shadow-sm shadow-[#5B50EC]/15"
              : "border border-gray-200 hover:border-[#5B50EC]/40 shadow-2xs"
          }`}
        >
          <img
            src={node.avatar}
            alt={node.name}
            className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-gray-900 truncate">
              {node.name}
            </p>
            <p
              className={`text-[10px] font-semibold mt-0.5 truncate ${
                isSelected ? "text-[#5B50EC]" : "text-gray-400"
              }`}
            >
              {node.role}
            </p>
          </div>
        </button>

        {showAddOnCorner && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleAddChildNode(node.id)
            }}
            title={`Add member under ${node.name}`}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#5B50EC] text-white flex items-center justify-center shadow-xs hover:bg-[#4a3fd9] transition-colors cursor-pointer"
          >
            <Plus size={11} weight="bold" />
          </button>
        )}
      </div>
    )
  }

  const renderAddSlot = (parentId: string) => (
    <div className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => handleAddChildNode(parentId)}
        className="w-14 h-11 rounded-xl border border-dashed border-[#5B50EC]/40 bg-[#F9F8FF] hover:bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center transition-colors cursor-pointer"
        title="Add team member"
      >
        <UserPlus size={16} weight="bold" />
      </button>
      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#5B50EC] text-white flex items-center justify-center pointer-events-none">
        <Plus size={9} weight="bold" />
      </span>
    </div>
  )

  return (
    <div className="w-full space-y-5">
      <div className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-[#F3F1FE] text-[#5B50EC] flex items-center justify-center shrink-0">
          <UsersThree size={24} weight="bold" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            {activeSubTab === "Create Team Structure"
              ? "Create Team"
              : "Team Structures"}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
            {activeSubTab === "Create Team Structure"
              ? "Build your reporting structure by selecting roles and assigning members."
              : "View team maps and structures created by you."}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl bg-white/90 rounded-2xl p-1.5 border border-gray-100 shadow-2xs grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {(["Create Team Structure", "My Team Structures"] as const).map(
          (tab) => {
            const isActive = activeSubTab === tab
            return (
              <button
                key={tab}
                type="button"
                onClick={() => onSubTabChange(tab)}
                className={`flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#5B50EC] text-white shadow-xs"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <UsersThree size={15} weight="bold" />
                <span>{tab}</span>
              </button>
            )
          }
        )}
      </div>

      {activeSubTab === "Create Team Structure" ? (
        <>
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
            <div className="xl:col-span-3 bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <Briefcase
                    size={17}
                    weight="bold"
                    className="text-gray-700"
                  />
                  <span>Roles</span>
                </div>

                <div className="space-y-2.5">
                  {ROLES_LIST.map((role) => {
                    const isActive = selectedRole === role
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => setSelectedRole(role)}
                        className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
                          isActive
                            ? "border-[#5B50EC] bg-[#F3F1FE]/50 text-[#5B50EC]"
                            : "border-gray-100 bg-white text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <User
                            size={15}
                            weight="bold"
                            className={
                              isActive ? "text-[#5B50EC]" : "text-gray-400"
                            }
                          />
                          <span>{role}</span>
                        </div>
                        {isActive ? (
                          <CheckCircle
                            size={18}
                            weight="fill"
                            className="text-[#5B50EC]"
                          />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-gray-300" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="rounded-xl bg-[#F8F8FD] border border-gray-100 px-3 py-2.5 flex items-center gap-2 text-[11px] text-gray-500">
                <Info size={14} className="text-[#5B50EC] shrink-0" />
                <span>Select a role, then click + to add</span>
              </div>
            </div>

            <div
              className={`xl:col-span-6 bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs flex flex-col justify-between gap-4 ${
                isFullscreen ? "fixed inset-4 z-50" : ""
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <TreeStructure
                    size={17}
                    weight="bold"
                    className="text-[#5B50EC]"
                  />
                  <span>Team Structure Builder</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={history.length === 0}
                    title="Undo"
                    className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUUpLeft size={14} weight="bold" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRedo}
                    disabled={redoStack.length === 0}
                    title="Redo"
                    className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 cursor-pointer"
                  >
                    <ArrowUUpRight size={14} weight="bold" />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer"
                  >
                    <ArrowsClockwise size={13} weight="bold" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullscreen((prev) => !prev)}
                    title="Toggle fullscreen"
                    className="p-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 cursor-pointer"
                  >
                    <CornersOut size={14} weight="bold" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-x-auto py-4">
                <div className="min-w-[520px] flex flex-col items-center">
                  {rootNode && renderNodeCard(rootNode, false, false)}

                  {managerNodes.length > 0 && (
                    <>
                      <div className="w-px h-5 bg-gray-200" />
                      <div className="w-64 h-px bg-gray-200" />
                    </>
                  )}

                  <div className="flex items-start justify-center gap-6">
                    {managerNodes.map((mgr) => {
                      const leadNodes = nodes.filter(
                        (n) => n.parentId === mgr.id
                      )
                      return (
                        <div
                          key={mgr.id}
                          className="flex flex-col items-center"
                        >
                          <div className="w-px h-4 bg-gray-200" />
                          <div className="flex items-center gap-2">
                            {renderNodeCard(mgr, false, false)}
                            {renderAddSlot(mgr.id)}
                          </div>

                          {leadNodes.length > 0 && (
                            <>
                              <div className="w-px h-5 bg-gray-200" />
                              <div className="flex items-start gap-4">
                                {leadNodes.map((lead) => {
                                  const empNodes = nodes.filter(
                                    (n) => n.parentId === lead.id
                                  )
                                  return (
                                    <div
                                      key={lead.id}
                                      className="flex flex-col items-center"
                                    >
                                      <div className="flex items-center gap-2">
                                        {renderNodeCard(lead, false, true)}
                                        {renderAddSlot(lead.id)}
                                      </div>

                                      {empNodes.length > 0 && (
                                        <>
                                          <div className="w-px h-5 bg-gray-200" />
                                          <div className="flex items-center gap-3">
                                            {empNodes.map((emp) =>
                                              renderNodeCard(emp, true, false)
                                            )}
                                            {renderAddSlot(lead.id)}
                                          </div>
                                        </>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            </>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold">
                  <Plus size={12} weight="bold" />
                  <span>Click + to add child</span>
                </span>
              </div>
            </div>

            <div className="xl:col-span-3 bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs flex flex-col justify-between gap-4">
              <div className="space-y-3.5">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <UserPlus
                    size={17}
                    weight="bold"
                    className="text-gray-700"
                  />
                  <span>Select Member</span>
                </div>

                <div className="rounded-xl bg-[#F3F1FE] px-3 py-2 flex items-center gap-2 text-xs">
                  <User size={14} weight="bold" className="text-[#5B50EC]" />
                  <span className="text-gray-600">Selected Node:</span>
                  <span className="font-bold text-[#5B50EC]">
                    {selectedNode?.role ?? "Team Lead"}
                  </span>
                </div>

                <div className="relative">
                  <MagnifyingGlass
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search employee by name, ID..."
                    className="w-full pl-8 pr-3 py-2 rounded-xl border border-gray-200 text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#5B50EC]"
                  />
                </div>

                <div className="space-y-2 max-h-[290px] overflow-y-auto pr-1">
                  {filteredEmployees.map((emp) => (
                    <div
                      key={emp.id}
                      className="flex items-center justify-between gap-2 p-2 rounded-xl border border-gray-100 hover:bg-gray-50/70 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-gray-900 truncate">
                            {emp.name}
                          </p>
                          <p className="text-[10px] text-gray-400 truncate">
                            {emp.empCode} • {emp.designation}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAssignEmployeeToSelected(emp)}
                        className="px-2.5 py-1 rounded-lg bg-[#F3F1FE] text-[#5B50EC] hover:bg-[#EAE6FD] text-[11px] font-semibold shrink-0 cursor-pointer"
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
                  if (filteredEmployees[0]) {
                    handleAssignEmployeeToSelected(filteredEmployees[0])
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
              >
                <UserPlus size={15} weight="bold" />
                <span>Assign to Selected Node</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2 rounded-xl bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setIsSaveModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#5B50EC] text-white hover:bg-[#4b41d4] text-xs font-semibold shadow-xs cursor-pointer"
            >
              <Check size={14} weight="bold" />
              <span>Save Team Structure</span>
            </button>
          </div>
        </>
      ) : viewingStructure ? (
        <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 shadow-2xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setViewingStructure(null)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft size={14} weight="bold" />
                <span>Back</span>
              </button>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  {viewingStructure.name}
                </h3>
                <p className="text-xs text-gray-500">
                  Structure Name: {viewingStructure.structureName} •{" "}
                  {viewingStructure.membersCount} Members
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-xs font-semibold">
              <TreeStructure size={14} weight="bold" />
              <span>Team Structure View</span>
            </span>
          </div>

          {(() => {
            const viewNodes = viewingStructure.nodes ?? INITIAL_TREE_NODES
            const vRoot =
              viewNodes.find((n) => n.parentId === null) ?? viewNodes[0]
            const vManagers = viewNodes.filter((n) => n.parentId === vRoot?.id)

            const renderReadOnlyNode = (node: TeamNode, compact = false) => (
              <div
                key={node.id}
                className={`bg-white rounded-2xl border border-gray-200 shadow-2xs ${
                  compact
                    ? "px-3.5 py-2.5 flex flex-col items-center text-center min-w-[110px]"
                    : "px-3.5 py-2.5 flex items-center gap-2.5 min-w-[165px]"
                }`}
              >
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
            )

            return (
              <div className="overflow-x-auto py-6">
                <div className="min-w-[520px] flex flex-col items-center">
                  {vRoot && renderReadOnlyNode(vRoot)}

                  {vManagers.length > 0 && (
                    <>
                      <div className="w-px h-5 bg-gray-200" />
                      {vManagers.length > 1 && (
                        <div className="w-64 h-px bg-gray-200" />
                      )}
                    </>
                  )}

                  <div className="flex items-start justify-center gap-8">
                    {vManagers.map((mgr) => {
                      const leads = viewNodes.filter(
                        (n) => n.parentId === mgr.id
                      )
                      return (
                        <div
                          key={mgr.id}
                          className="flex flex-col items-center"
                        >
                          <div className="w-px h-4 bg-gray-200" />
                          {renderReadOnlyNode(mgr)}

                          {leads.length > 0 && (
                            <>
                              <div className="w-px h-5 bg-gray-200" />
                              <div className="flex items-start gap-4">
                                {leads.map((lead) => {
                                  const emps = viewNodes.filter(
                                    (n) => n.parentId === lead.id
                                  )
                                  return (
                                    <div
                                      key={lead.id}
                                      className="flex flex-col items-center"
                                    >
                                      {renderReadOnlyNode(lead)}
                                      {emps.length > 0 && (
                                        <>
                                          <div className="w-px h-5 bg-gray-200" />
                                          <div className="flex items-center gap-3">
                                            {emps.map((emp) =>
                                              renderReadOnlyNode(emp, true)
                                            )}
                                          </div>
                                        </>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            </>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })()}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {savedStructures.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-100 p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center gap-5"
            >
              <MiniOrgChartPreview />

              <div className="flex-1 min-w-0 space-y-2.5">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 leading-snug">
                  {item.name}
                </h3>

                <p className="text-xs text-gray-500">
                  Structure Name:{" "}
                  <span className="font-semibold text-gray-800">
                    {item.structureName}
                  </span>
                </p>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F3F1FE] text-[#5B50EC] text-[11px] font-semibold">
                  <UsersThree size={13} weight="bold" />
                  <span>{item.membersCount} Members</span>
                </span>

                <div className="space-y-1 text-[11px] text-gray-500 pt-0.5">
                  <div className="flex items-center gap-1.5">
                    <CalendarBlank size={13} className="text-gray-400" />
                    <span>
                      Created:{" "}
                      <strong className="text-gray-700">
                        {item.createdAt}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={13} className="text-gray-400" />
                    <span>
                      Updated:{" "}
                      <strong className="text-gray-700">
                        {item.updatedAt}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setViewingStructure(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F3F1FE] text-[#5B50EC] hover:bg-[#EAE6FD] text-xs font-semibold cursor-pointer"
                  >
                    <Eye size={13} weight="bold" />
                    <span>View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingStructure({
                        ...item,
                        members:
                          item.members ??
                          (item.nodes ?? INITIAL_TREE_NODES).map((n) => ({
                            id: n.id,
                            name: n.name,
                            role: n.role,
                            avatar: n.avatar,
                          })),
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 text-xs font-semibold cursor-pointer"
                  >
                    <PencilSimple size={13} weight="bold" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeletingStructure(item)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-rose-200 bg-white text-rose-500 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                  >
                    <Trash size={13} weight="bold" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <SaveTeamStructureModal
        isOpen={isSaveModalOpen}
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSaveStructure}
      />

      <EditTeamStructureModal
        item={editingStructure}
        onClose={() => setEditingStructure(null)}
        onSave={handleEditStructureSave}
      />

      <DeleteTeamStructureModal
        item={deletingStructure}
        onClose={() => setDeletingStructure(null)}
        onConfirmDelete={handleDeleteSavedStructure}
      />
    </div>
  )
}
