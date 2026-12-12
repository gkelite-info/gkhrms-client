export type ReimbursementStatus = 'Pending' | 'Approved' | 'Rejected'

export type ExpenseCategory =
  | 'Business Travel'
  | 'Accommodation'
  | 'Employee Meals'
  | 'Training & Development'

export interface ReimbursementAttachment {
  name: string
  size: string
}

export interface ReimbursementRequestItem {
  id: string
  year: string
  requestDate: string
  expenseTitle: string
  category: ExpenseCategory
  amount: number
  status: ReimbursementStatus
  submittedOn: string
  submittedTo?: 'Chairman & Finance' | 'Chairman' | 'Finance'
  description: string
  attachments: ReimbursementAttachment[]
  bankDetails: {
    bankName: string
    accountHolderName: string
    accountNumber: string
    ifscCode: string
  }
}

export const INITIAL_REIMBURSEMENT_REQUESTS: ReimbursementRequestItem[] = [
  {
    id: 'REQ-1026',
    year: '2026',
    requestDate: '10 Dec 2026',
    expenseTitle: 'Client Cab Travel',
    category: 'Business Travel',
    amount: 2000,
    status: 'Pending',
    submittedOn: '10 Dec 2026, 12:34 PM',
    description: 'Cab travel for client meeting at HITEC City.',
    attachments: [{ name: 'cab_receipt.pdf', size: '320 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1025',
    year: '2026',
    requestDate: '16 Jul 2026',
    expenseTitle: 'Hotel Stay - Project Visit',
    category: 'Accommodation',
    amount: 8500,
    status: 'Approved',
    submittedOn: '16 Jul 2026, 10:20 AM',
    description: 'Two nights hotel accommodation during Bengaluru client visit.',
    attachments: [{ name: 'hotel_invoice.pdf', size: '540 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1024',
    year: '2026',
    requestDate: '28 Jun 2026',
    expenseTitle: 'Team Lunch',
    category: 'Employee Meals',
    amount: 3200,
    status: 'Rejected',
    submittedOn: '28 Jun 2026, 04:18 PM',
    description: 'Team lunch after sprint release.',
    attachments: [{ name: 'restaurant_bill.pdf', size: '215 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1023',
    year: '2026',
    requestDate: '14 Jun 2026',
    expenseTitle: 'Design Conference - Registration',
    category: 'Training & Development',
    amount: 15000,
    status: 'Approved',
    submittedOn: '14 Jun 2026, 11:05 AM',
    description: 'Annual product and engineering conference pass.',
    attachments: [{ name: 'conference_pass.pdf', size: '410 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1022',
    year: '2026',
    requestDate: '02 Jun 2026',
    expenseTitle: 'Local Travel - Client Meeting',
    category: 'Business Travel',
    amount: 1800,
    status: 'Pending',
    submittedOn: '02 Jun 2026, 09:47 AM',
    description: 'Local cab commute to client office.',
    attachments: [{ name: 'uber_receipt.pdf', size: '180 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1021',
    year: '2026',
    requestDate: '19 May 2026',
    expenseTitle: 'Airport Transfer',
    category: 'Business Travel',
    amount: 1450,
    status: 'Pending',
    submittedOn: '19 May 2026, 08:15 AM',
    description: 'Early morning cab to Rajiv Gandhi International Airport.',
    attachments: [{ name: 'airport_cab.pdf', size: '195 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1020',
    year: '2025',
    requestDate: '11 Nov 2025',
    expenseTitle: 'Client Dinner - Q4 Review',
    category: 'Employee Meals',
    amount: 3000,
    status: 'Approved',
    submittedOn: '11 Nov 2025, 09:30 PM',
    description: 'Dinner with enterprise client stakeholders.',
    attachments: [{ name: 'dinner_bill.pdf', size: '260 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
  {
    id: 'REQ-1019',
    year: '2025',
    requestDate: '04 Sep 2025',
    expenseTitle: 'Cloud Workshop Fee',
    category: 'Training & Development',
    amount: 2000,
    status: 'Approved',
    submittedOn: '04 Sep 2025, 03:10 PM',
    description: 'Hands-on cloud architecture certification workshop.',
    attachments: [{ name: 'workshop_invoice.pdf', size: '310 KB' }],
    bankDetails: {
      bankName: 'SBI',
      accountHolderName: 'Rahul Sharma',
      accountNumber: '**** 8191',
      ifscCode: 'SBIN0001234',
    },
  },
]

export const REIMBURSEMENT_STATUS_STYLES: Record<
  ReimbursementStatus,
  { badge: string; dot: string; detailLabel: string }
> = {
  Pending: {
    badge: 'bg-[#FEF3C7] text-[#B45309]',
    dot: 'bg-[#F59E0B]',
    detailLabel: 'Pending HR Approval',
  },
  Approved: {
    badge: 'bg-[#DCFCE7] text-[#15803D]',
    dot: 'bg-[#16A34A]',
    detailLabel: 'Approved',
  },
  Rejected: {
    badge: 'bg-[#FEE2E2] text-[#DC2626]',
    dot: 'bg-[#EF4444]',
    detailLabel: 'Rejected',
  },
}

export function formatReimbursementINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`
}
