export type LeaveCategoryKey = 'annual' | 'sick' | 'casual' | 'paid'

export type LeaveRequestStatus = 'Approved' | 'Rejected' | 'Pending'

export interface LeaveAllocation {
  year: string
  effectiveFrom: string
  annual: number
  sick: number
  casual: number
  paid: number
}

export interface LeaveHistoryItem {
  id: string
  year: string
  requestDate: string
  leaveType: 'Annual Leave' | 'Sick Leave' | 'Casual Leave' | 'Paid Leave'
  categoryKey: LeaveCategoryKey
  from: string
  to: string
  totalDays: number
  reason: string
  status: LeaveRequestStatus
}

export interface LeaveEmployeeSummary {
  name: string
  employeeId: string
  designation: string
  department: string
  joiningDate: string
  avatar?: string | null
}

export const DEFAULT_LEAVE_ALLOCATION: LeaveAllocation = {
  year: '2026',
  effectiveFrom: '2026-01-01',
  annual: 20,
  sick: 10,
  casual: 6,
  paid: 4,
}

export const INITIAL_LEAVE_HISTORY: LeaveHistoryItem[] = [
  {
    id: 'LR-2026-001',
    year: '2026',
    requestDate: '10 Mar 2026',
    leaveType: 'Annual Leave',
    categoryKey: 'annual',
    from: '15 Mar 2026',
    to: '19 Mar 2026',
    totalDays: 5,
    reason: 'Family vacation',
    status: 'Approved',
  },
  {
    id: 'LR-2026-002',
    year: '2026',
    requestDate: '05 Feb 2026',
    leaveType: 'Sick Leave',
    categoryKey: 'sick',
    from: '05 Feb 2026',
    to: '06 Feb 2026',
    totalDays: 2,
    reason: 'Fever and rest',
    status: 'Approved',
  },
  {
    id: 'LR-2026-003',
    year: '2026',
    requestDate: '20 Jan 2026',
    leaveType: 'Casual Leave',
    categoryKey: 'casual',
    from: '22 Jan 2026',
    to: '22 Jan 2026',
    totalDays: 1,
    reason: 'Personal work',
    status: 'Rejected',
  },
  {
    id: 'LR-2025-001',
    year: '2025',
    requestDate: '12 Nov 2025',
    leaveType: 'Annual Leave',
    categoryKey: 'annual',
    from: '18 Nov 2025',
    to: '21 Nov 2025',
    totalDays: 4,
    reason: 'Annual family trip',
    status: 'Approved',
  },
  {
    id: 'LR-2025-002',
    year: '2025',
    requestDate: '03 Aug 2025',
    leaveType: 'Paid Leave',
    categoryKey: 'paid',
    from: '06 Aug 2025',
    to: '07 Aug 2025',
    totalDays: 2,
    reason: 'Home relocation',
    status: 'Approved',
  },
]

export const LEAVE_USED_BASELINE: Record<LeaveCategoryKey, number> = {
  annual: 8,
  sick: 0,
  casual: 1,
  paid: 0,
}

export const LEAVE_BADGE_STYLES: Record<LeaveCategoryKey, string> = {
  annual: 'bg-[#F3EEFF] text-[#5B50EC]',
  sick: 'bg-[#ECFBF3] text-[#16A34A]',
  casual: 'bg-[#FFF4EB] text-[#D97706]',
  paid: 'bg-[#EFF6FF] text-[#2563EB]',
}

export const LEAVE_STATUS_STYLES: Record<
  LeaveRequestStatus,
  { badge: string; dot: string }
> = {
  Approved: {
    badge: 'bg-[#DCFCE7] text-[#15803D]',
    dot: 'bg-[#16A34A]',
  },
  Rejected: {
    badge: 'bg-[#FEE2E2] text-[#DC2626]',
    dot: 'bg-[#EF4444]',
  },
  Pending: {
    badge: 'bg-[#FEF3C7] text-[#B45309]',
    dot: 'bg-[#F59E0B]',
  },
}
