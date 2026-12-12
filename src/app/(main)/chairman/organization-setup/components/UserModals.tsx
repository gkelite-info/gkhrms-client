'use client'

import { UsersThree } from 'phosphor-react'
import {
  Award,
  Building2,
  Calendar,
  ChevronDown,
  IdCard,
  Layers,
  Mail,
  Network,
  Pencil,
  Phone,
  User,
  UserPlus,
  X,
} from 'lucide-react'
import { ReusableAvatar } from '@/components/reusableComponents'
import type { OrgUserItem } from './UsersTabSection'

export interface UserFormState {
  firstName: string
  lastName: string
  email: string
  phoneCode: string
  phone: string
  employeeId: string
  department: string
  role: string
  designation: string
  reportsTo: string
  joinDate: string
  status: 'Active' | 'Inactive'
}

interface UserModalsProps {
  modalMode: 'add' | 'edit' | 'view' | null
  selectedUser: OrgUserItem | null
  formState: UserFormState
  setFormState: React.Dispatch<React.SetStateAction<UserFormState>>
  departmentOptions: string[]
  roleOptions: string[]
  designationOptions: string[]
  reportingManagerOptions: string[]
  onClose: () => void
  onSave: (e: React.FormEvent) => void
  onSwitchToEdit: (user: OrgUserItem) => void
  getRoleBadgeClass: (role: string) => string
}

export default function UserModals({
  modalMode,
  selectedUser,
  formState,
  setFormState,
  departmentOptions,
  roleOptions,
  designationOptions,
  reportingManagerOptions,
  onClose,
  onSave,
  onSwitchToEdit,
  getRoleBadgeClass,
}: UserModalsProps) {
  if (!modalMode) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div
        className={`relative overflow-hidden bg-white rounded-2xl shadow-2xl w-full border border-[#EAE7F5] flex flex-col ${
          modalMode === 'view'
            ? 'max-w-3xl max-h-[88vh] sm:max-h-[85vh]'
            : 'max-w-2xl h-[88vh] sm:h-[600px] sm:max-h-[85vh]'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-44 h-28 rounded-full bg-[#F3EEFF]/80"
        />

        <div className="relative shrink-0 flex items-start justify-between gap-3 px-4 sm:px-6 pt-4 sm:pt-6 pb-4 border-b border-[#F1EFF8]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F2ECFF] text-[#5B50EC] flex items-center justify-center shrink-0">
              {modalMode === 'view' ? (
                <User className="w-5 h-5" />
              ) : (
                <UserPlus className="w-5 h-5" />
              )}
            </div>
            <div>
              <h2 className="text-base font-bold text-[#1A1625] leading-tight">
                {modalMode === 'add'
                  ? 'Add User'
                  : modalMode === 'edit'
                    ? 'Edit User'
                    : 'View User'}
              </h2>
              <p className="text-xs text-[#6B667D] mt-0.5">
                {modalMode === 'add'
                  ? 'Create a new employee and assign their organization details.'
                  : modalMode === 'edit'
                    ? 'Update employee details and organization information.'
                    : 'Employee details and organizational information.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close user modal"
            className="w-8 h-8 rounded-lg bg-white/90 border border-[#EAE7F5] flex items-center justify-center text-[#5C5870] hover:bg-[#F5F3FF] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {modalMode === 'view' && selectedUser ? (
          <>
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 py-4 sm:py-5">
              <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-[220px] shrink-0 md:border-r md:border-[#F1EFF8] md:pr-6 flex flex-col items-center">
                <ReusableAvatar
                  src={selectedUser.avatar}
                  name={selectedUser.name}
                  alt={selectedUser.name}
                  size={84}
                  fallbackType="initials"
                  showBorder
                  borderColor="#E5E7EB"
                  borderWidth={1}
                  bgColor="#FFFFFF"
                />
                <h3 className="text-sm font-bold text-[#1A1625] mt-3 text-center">
                  {selectedUser.name}
                </h3>
                <span className="mt-1.5 px-3 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold">
                  {selectedUser.employeeId}
                </span>
                <span
                  className={`mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                    selectedUser.status === 'Active'
                      ? 'bg-[#DCFCE7] text-[#15803D]'
                      : 'bg-[#F3F4F6] text-[#4B5563]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      selectedUser.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#6B7280]'
                    }`}
                  />
                  {selectedUser.status}
                </span>

                <div className="mt-4 w-full bg-[#FAF9FD] border border-[#F1EFF8] rounded-xl p-3.5 space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-3.5 h-3.5 text-[#7C7692] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#6B667D]">Joined On</p>
                      <p className="font-semibold text-[#1A1625] mt-0.5">
                        {selectedUser.joinDate}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-3.5 h-3.5 text-[#7C7692] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#6B667D]">Created On</p>
                      <p className="font-semibold text-[#1A1625] mt-0.5">
                        {selectedUser.createdAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Calendar className="w-3.5 h-3.5 text-[#7C7692] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#6B667D]">Last Updated</p>
                      <p className="font-semibold text-[#1A1625] mt-0.5">
                        {selectedUser.lastUpdated}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-1 min-w-0 space-y-4 text-xs">
                <div>
                  <div className="bg-[#F5F3FF] rounded-lg px-3.5 py-2 flex items-center gap-2 font-bold text-[#1A1625]">
                    <User className="w-3.5 h-3.5 text-[#5B50EC]" />
                    <span>Personal Information</span>
                  </div>
                  <div className="divide-y divide-[#F1EFF8] mt-1">
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <Mail className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Email</span>
                      </span>
                      <span className="font-medium text-[#1A1625] break-all sm:truncate flex-1">
                        {selectedUser.email}
                      </span>
                    </div>
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <Phone className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Phone</span>
                      </span>
                      <span className="font-medium text-[#1A1625] flex-1">
                        {selectedUser.phoneCode} {selectedUser.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="bg-[#F5F3FF] rounded-lg px-3.5 py-2 flex items-center gap-2 font-bold text-[#1A1625]">
                    <UsersThree className="w-4 h-4 text-[#5B50EC]" weight="fill" />
                    <span>Organization Information</span>
                  </div>
                  <div className="divide-y divide-[#F1EFF8] mt-1">
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <IdCard className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Employee ID</span>
                      </span>
                      <span className="font-semibold text-[#1A1625] flex-1">
                        {selectedUser.employeeId}
                      </span>
                    </div>
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <Building2 className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Department</span>
                      </span>
                      <span className="font-medium text-[#1A1625] flex-1">
                        {selectedUser.department}
                      </span>
                    </div>
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <UsersThree className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Role</span>
                      </span>
                      <div className="flex-1">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] ${getRoleBadgeClass(
                            selectedUser.role
                          )}`}
                        >
                          {selectedUser.role}
                        </span>
                      </div>
                    </div>
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <Award className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Designation</span>
                      </span>
                      <span className="font-medium text-[#1A1625] flex-1">
                        {selectedUser.designation}
                      </span>
                    </div>
                    <div className="py-2.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
                      <span className="inline-flex items-center gap-2 text-[#6B667D] sm:w-36 shrink-0">
                        <Network className="w-3.5 h-3.5 text-[#7C7692]" />
                        <span>Reports To</span>
                      </span>
                      <span className="font-medium text-[#1A1625] flex-1">
                        {selectedUser.reportsTo}
                        {selectedUser.reportsToId ? ` (${selectedUser.reportsToId})` : ''}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>

            <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-4 border-t border-[#F1EFF8] bg-white flex flex-wrap items-center justify-end gap-2.5 text-xs">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onSwitchToEdit(selectedUser)}
                className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit User</span>
              </button>
            </div>
          </>
        ) : (
          <form
            onSubmit={onSave}
            noValidate={modalMode === 'add'}
            className="flex flex-col flex-1 min-h-0 text-xs"
          >
            <div className="flex-1 overflow-y-auto custom-scrollbar px-4 sm:px-6 py-4 sm:py-5 space-y-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1A1625]">
                <UsersThree className="w-4 h-4 text-[#5C5870]" />
                <span>Personal Information</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formState.firstName}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, firstName: e.target.value }))
                      }
                      placeholder="Enter first name"
                      className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formState.lastName}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, lastName: e.target.value }))
                      }
                      placeholder="Enter last name"
                      className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="Enter email address"
                      className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="flex items-center border border-[#E2DFF0] rounded-lg focus-within:border-[#5B50EC] bg-white overflow-hidden">
                    <div className="relative flex items-center pl-2.5 pr-1 border-r border-[#E2DFF0] shrink-0">
                      <Phone className="w-3.5 h-3.5 text-[#8E89A0] mr-1 pointer-events-none" />
                      <select
                        value={formState.phoneCode}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, phoneCode: e.target.value }))
                        }
                        aria-label="Country code"
                        className="appearance-none bg-transparent pr-4 py-2 text-xs font-medium text-[#1A1625] focus:outline-none cursor-pointer"
                      >
                        <option value="+91">+91</option>
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                      </select>
                      <ChevronDown className="w-3 h-3 text-[#5C5870] absolute right-1.5 pointer-events-none" />
                    </div>
                    <input
                      type="tel"
                      required
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="Enter phone number"
                      className="w-full px-3 py-2 text-[#1A1625] placeholder:text-[#9A95AD] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Employee ID <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <IdCard className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      required
                      value={formState.employeeId}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, employeeId: e.target.value }))
                      }
                      placeholder="Enter employee ID"
                      className="w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3.5 py-2 text-[#1A1625] placeholder:text-[#9A95AD] placeholder:normal-case uppercase focus:outline-none focus:border-[#5B50EC]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F1EFF8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1A1625]">
                <Layers className="w-4 h-4 text-[#5C5870]" />
                <span>Organization Details</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Department <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={formState.department}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, department: e.target.value }))
                      }
                      className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                        formState.department ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                      }`}
                    >
                      <option value="">Select department</option>
                      {departmentOptions.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Role <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <UsersThree className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={formState.role}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, role: e.target.value }))
                      }
                      className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                        formState.role ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                      }`}
                    >
                      <option value="">Select role</option>
                      {roleOptions.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Designation <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Award className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      required
                      value={formState.designation}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, designation: e.target.value }))
                      }
                      className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                        formState.designation ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                      }`}
                    >
                      <option value="">Select designation</option>
                      {designationOptions.map((desig) => (
                        <option key={desig} value={desig}>
                          {desig}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Reports To
                  </label>
                  <div className="relative">
                    <Network className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      value={formState.reportsTo}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, reportsTo: e.target.value }))
                      }
                      className={`w-full appearance-none border border-[#E2DFF0] rounded-lg pl-9 pr-8 py-2 bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer ${
                        formState.reportsTo ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                      }`}
                    >
                      <option value="">Select reporting manager</option>
                      {reportingManagerOptions.map((mgr) => (
                        <option key={mgr} value={mgr}>
                          {mgr}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-[#F1EFF8] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1A1625]">
                <Calendar className="w-4 h-4 text-[#5C5870]" />
                <span>Employment Details</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Joining Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-3.5 h-3.5 text-[#8E89A0] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      required
                      value={formState.joinDate}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, joinDate: e.target.value }))
                      }
                      className={`w-full border border-[#E2DFF0] rounded-lg pl-9 pr-3 py-2 bg-white focus:outline-none focus:border-[#5B50EC] ${
                        formState.joinDate ? 'text-[#1A1625]' : 'text-[#9A95AD]'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#1A1625] mb-1.5">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span
                      className={`w-2 h-2 rounded-full absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                        formState.status === 'Active' ? 'bg-[#16A34A]' : 'bg-[#6B7280]'
                      }`}
                    />
                    <select
                      value={formState.status}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          status: e.target.value as 'Active' | 'Inactive',
                        }))
                      }
                      className="w-full appearance-none border border-[#E2DFF0] rounded-lg pl-8 pr-8 py-2 text-[#1A1625] bg-white focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            </div>

            <div className="shrink-0 px-4 sm:px-6 py-3 sm:py-4 border-t border-[#F1EFF8] bg-white flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#E2DFF0] text-[#3D3850] font-semibold hover:bg-[#F5F3FF] transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#5B50EC] hover:bg-[#4B40D8] text-white font-semibold inline-flex items-center gap-1.5 shadow-sm transition cursor-pointer"
              >
                {modalMode === 'edit' ? (
                  <span>Save Changes</span>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Add User &amp; Continue</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
