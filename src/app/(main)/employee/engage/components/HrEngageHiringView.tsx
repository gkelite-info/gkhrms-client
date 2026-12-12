'use client'

import React, { useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  ArrowRight,
  Briefcase,
  CalendarBlank,
  CaretDown,
  CheckCircle,
  Code,
  Eye,
  FileText,
  Flask,
  Globe,
  GraduationCap,
  MagnifyingGlass,
  MapPin,
  Monitor,
  PencilSimple,
  Plus,
  ThumbsUp,
  UserPlus,
  Users,
  UsersThree,
  VideoCamera,
  X,
  XCircle,
} from 'phosphor-react'
import CreateJobOpeningModal, {
  type JobEmploymentType,
  type JobModalStatus,
  type JobOpeningFormPayload,
} from './CreateJobOpeningModal'
import HrJobOpeningDetailsView from './HrJobOpeningDetailsView'
import AddCandidateModal, { type AddCandidatePayload } from './AddCandidateModal'
import CandidateDetailsModal, { type CandidateDetailData } from './CandidateDetailsModal'
import ScheduleInterviewModal, {
  type ScheduleInterviewCandidate,
  type ScheduleInterviewPayload,
} from './ScheduleInterviewModal'
import UpdateInterviewResultModal, {
  type UpdateInterviewCandidate,
  type UpdateInterviewResultPayload,
} from './UpdateInterviewResultModal'
import OfferDetailsModal, {
  type OfferDetailsCandidate,
  type OfferDetailsPayload,
  type OfferStatusType,
} from './OfferDetailsModal'
import ConvertToEmployeeModal, {
  type ConvertToEmployeeCandidate,
} from './ConvertToEmployeeModal'
import RejectCandidateModal, {
  REJECTION_REASONS,
  type RejectCandidatePayload,
  type RejectCandidateTarget,
} from './RejectCandidateModal'

type JobStatus = JobModalStatus
type EmploymentType = JobEmploymentType
type HiringSubTab = 'open_positions' | 'candidates'

interface HrJobOpening {
  id: string
  title: string
  department: string
  roleType: string
  status: JobStatus
  employmentType: EmploymentType
  experience: string
  location: string
  skills: string[]
  openings: number
  deadline: string
  applications: number
  referred: number
  shortlisted: number
  iconType: 'monitor' | 'code' | 'users' | 'flask'
  description: string
}

type CandidateStage = 'Applied' | 'Shortlisted' | 'Interview' | 'Selected' | 'Rejected'
type CandidateSource = 'Employee Referral' | 'Direct' | 'Manually Added'

interface CandidateItem {
  id: string
  initials: string
  name: string
  email: string
  phone?: string
  jobTitle: string
  department: string
  stage: CandidateStage
  status: string
  experience: string
  appliedDate: string
  source: CandidateSource
  currentCompany?: string
  currentDesignation?: string
  resumeName?: string
  notes?: string
  interviewRound?: string
  interviewer?: string
  interviewDateTime?: string
  interviewMode?: 'Online' | 'In Person'
  offerStatus?: OfferStatusType
  joiningDate?: string
  employmentType?: string
  annualCtc?: string
  offerLetterName?: string
  reportingTo?: string
  remarks?: string
  convertedToEmployee?: boolean
  rejectionReason?: string
}

const INITIAL_JOBS: HrJobOpening[] = [
  {
    id: 'JOB-101',
    title: 'UI/UX Designer',
    department: 'Design',
    roleType: 'Designer',
    status: 'Open',
    employmentType: 'Full Time',
    experience: '2-4 Years',
    location: 'Hyderabad',
    skills: ['Figma', 'UI Design', 'User Research'],
    openings: 2,
    deadline: '24 Dec 2026',
    applications: 18,
    referred: 6,
    shortlisted: 4,
    iconType: 'monitor',
    description: 'Design intuitive web and mobile HRMS experiences across employee and HR portals.',
  },
  {
    id: 'JOB-102',
    title: 'Frontend Developer',
    department: 'Technology',
    roleType: 'Employee',
    status: 'Open',
    employmentType: 'Full Time',
    experience: '3-5 Years',
    location: 'Hyderabad',
    skills: ['React', 'TypeScript', 'Next.js'],
    openings: 3,
    deadline: '30 Dec 2026',
    applications: 25,
    referred: 8,
    shortlisted: 5,
    iconType: 'code',
    description: 'Build scalable React, Next.js, and TypeScript interfaces with Tailwind CSS.',
  },
  {
    id: 'JOB-103',
    title: 'HR Executive',
    department: 'Human Resources',
    roleType: 'Employee',
    status: 'Draft',
    employmentType: 'Full Time',
    experience: '1-3 Years',
    location: 'Hyderabad',
    skills: ['HR Operations', 'Onboarding'],
    openings: 1,
    deadline: '20 Dec 2026',
    applications: 4,
    referred: 1,
    shortlisted: 0,
    iconType: 'users',
    description: 'Coordinate onboarding, employee engagement, and HR compliance workflows.',
  },
  {
    id: 'JOB-104',
    title: 'QA Analyst',
    department: 'Technology',
    roleType: 'Employee',
    status: 'Open',
    employmentType: 'Contract',
    experience: '2-4 Years',
    location: 'Pune',
    skills: ['QA Testing', 'Automation'],
    openings: 2,
    deadline: '28 Dec 2026',
    applications: 13,
    referred: 3,
    shortlisted: 2,
    iconType: 'flask',
    description: 'Own end-to-end manual and automated test suites for payroll and attendance releases.',
  },
  {
    id: 'JOB-105',
    title: 'Product Analyst',
    department: 'Product',
    roleType: 'Employee',
    status: 'Closed',
    employmentType: 'Full Time',
    experience: '2-5 Years',
    location: 'Bengaluru',
    skills: ['Analytics', 'SQL'],
    openings: 1,
    deadline: '10 Dec 2026',
    applications: 21,
    referred: 5,
    shortlisted: 3,
    iconType: 'monitor',
    description: 'Analyze product metrics, user funnels, and feature adoption across modules.',
  },
]

const INITIAL_CANDIDATES: CandidateItem[] = [
  {
    id: 'CAN-01',
    initials: 'AV',
    name: 'Aanya Verma',
    email: 'aanya.verma@gmail.com',
    phone: '+91 98450 11223',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Applied',
    status: 'New',
    experience: '3 Years',
    appliedDate: '08 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'PixelCraft Studio',
    currentDesignation: 'Product Designer',
  },
  {
    id: 'CAN-02',
    initials: 'RN',
    name: 'Rohit Nair',
    email: 'rohit.nair@gmail.com',
    phone: '+91 98450 22334',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Applied',
    status: 'Under Review',
    experience: '4 Years',
    appliedDate: '07 Dec 2026',
    source: 'Direct',
    currentCompany: 'WebScale Labs',
    currentDesignation: 'Frontend Engineer',
  },
  {
    id: 'CAN-03',
    initials: 'SI',
    name: 'Sneha Iyer',
    email: 'sneha.iyer@gmail.com',
    phone: '+91 98450 33445',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    stage: 'Applied',
    status: 'New',
    experience: '2 Years',
    appliedDate: '06 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'PeopleFirst Corp',
    currentDesignation: 'HR Associate',
  },
  {
    id: 'CAN-04',
    initials: 'KM',
    name: 'Karan Mehta',
    email: 'karan.mehta@gmail.com',
    phone: '+91 98450 44556',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Applied',
    status: 'Applied',
    experience: '5 Years',
    appliedDate: '05 Dec 2026',
    source: 'Direct',
    currentCompany: 'TestGrid Systems',
    currentDesignation: 'Senior QA Engineer',
  },
  {
    id: 'CAN-05',
    initials: 'PK',
    name: 'Priya Kulkarni',
    email: 'priya.kulkarni@gmail.com',
    phone: '+91 98450 55667',
    jobTitle: 'Finance Executive',
    department: 'Finance',
    stage: 'Applied',
    status: 'Under Review',
    experience: '3 Years',
    appliedDate: '04 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'FinEdge Advisors',
    currentDesignation: 'Accountant',
  },
  {
    id: 'CAN-12',
    initials: 'RS',
    name: 'Rohan Sinha',
    email: 'rohan.sinha@gmail.com',
    phone: '+91 98450 11234',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Applied',
    status: 'New',
    experience: '2.5 Years',
    appliedDate: '04 Dec 2026',
    source: 'Direct',
    currentCompany: 'BrightPixel',
    currentDesignation: 'UI Designer',
  },
  {
    id: 'CAN-13',
    initials: 'NT',
    name: 'Neha Tiwari',
    email: 'neha.tiwari@gmail.com',
    phone: '+91 98450 22345',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Applied',
    status: 'Applied',
    experience: '3 Years',
    appliedDate: '03 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'AppSpark',
    currentDesignation: 'React Developer',
  },
  {
    id: 'CAN-14',
    initials: 'AD',
    name: 'Aditya Deshmukh',
    email: 'aditya.d@gmail.com',
    phone: '+91 98450 33456',
    jobTitle: 'Product Analyst',
    department: 'Product',
    stage: 'Applied',
    status: 'Under Review',
    experience: '4 Years',
    appliedDate: '02 Dec 2026',
    source: 'Direct',
    currentCompany: 'MetricPulse',
    currentDesignation: 'Data Analyst',
  },
  {
    id: 'CAN-15',
    initials: 'KP',
    name: 'Kavya Pillai',
    email: 'kavya.pillai@gmail.com',
    phone: '+91 98450 44567',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    stage: 'Applied',
    status: 'New',
    experience: '1.5 Years',
    appliedDate: '01 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'TalentBridge',
    currentDesignation: 'HR Coordinator',
  },
  {
    id: 'CAN-16',
    initials: 'SJ',
    name: 'Siddharth Joshi',
    email: 'siddharth.j@gmail.com',
    phone: '+91 98450 55678',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Applied',
    status: 'Applied',
    experience: '3 Years',
    appliedDate: '30 Nov 2026',
    source: 'Direct',
    currentCompany: 'BugShield',
    currentDesignation: 'QA Engineer',
  },
  {
    id: 'CAN-17',
    initials: 'PB',
    name: 'Pooja Bansal',
    email: 'pooja.bansal@gmail.com',
    phone: '+91 98450 66789',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Applied',
    status: 'Under Review',
    experience: '4 Years',
    appliedDate: '29 Nov 2026',
    source: 'Employee Referral',
    currentCompany: 'CreativeHub',
    currentDesignation: 'UX Researcher',
  },
  {
    id: 'CAN-06',
    initials: 'AV',
    name: 'Aanya Verma',
    email: 'aanya.verma@gmail.com',
    phone: '+91 98450 66778',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '3 Years',
    appliedDate: '10 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'DesignFlow',
    currentDesignation: 'UI/UX Designer',
  },
  {
    id: 'CAN-07',
    initials: 'AS',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@gmail.com',
    phone: '+91 98450 66779',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '2 Years',
    appliedDate: '09 Dec 2026',
    source: 'Direct',
    currentCompany: 'PixelCraft',
    currentDesignation: 'Product Designer',
  },
  {
    id: 'CAN-08',
    initials: 'MR',
    name: 'Meera Reddy',
    email: 'meera.reddy@gmail.com',
    phone: '+91 98450 66780',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '4 Years',
    appliedDate: '08 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'StudioNine',
    currentDesignation: 'Senior UI Designer',
  },
  {
    id: 'CAN-18',
    initials: 'AK',
    name: 'Aarav Kulkarni',
    email: 'aarav.k@gmail.com',
    phone: '+91 98450 77890',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '3.5 Years',
    appliedDate: '07 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'CodeCraft',
    currentDesignation: 'Frontend Developer',
  },
  {
    id: 'CAN-19',
    initials: 'TR',
    name: 'Tanvi Rao',
    email: 'tanvi.rao@gmail.com',
    phone: '+91 98450 88901',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '3 Years',
    appliedDate: '06 Dec 2026',
    source: 'Direct',
    currentCompany: 'PeopleSync',
    currentDesignation: 'HR Generalist',
  },
  {
    id: 'CAN-20',
    initials: 'VM',
    name: 'Varun Malhotra',
    email: 'varun.m@gmail.com',
    phone: '+91 98450 99012',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '4 Years',
    appliedDate: '05 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'QualiSoft',
    currentDesignation: 'Automation QA',
  },
  {
    id: 'CAN-21',
    initials: 'IS',
    name: 'Ishita Sen',
    email: 'ishita.sen@gmail.com',
    phone: '+91 98450 10123',
    jobTitle: 'Product Analyst',
    department: 'Product',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '2.5 Years',
    appliedDate: '04 Dec 2026',
    source: 'Direct',
    currentCompany: 'InsightOps',
    currentDesignation: 'Business Analyst',
  },
  {
    id: 'CAN-22',
    initials: 'NK',
    name: 'Nikhil Kapoor',
    email: 'nikhil.k@gmail.com',
    phone: '+91 98450 20234',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Shortlisted',
    status: 'Shortlisted',
    experience: '5 Years',
    appliedDate: '03 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'NextWave',
    currentDesignation: 'Senior UI Engineer',
  },
  {
    id: 'CAN-09',
    initials: 'AV',
    name: 'Aanya Verma',
    email: 'aanya.verma@gmail.com',
    phone: '+91 98450 77881',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Interview',
    status: 'Scheduled',
    experience: '3 Years',
    appliedDate: '12 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'DesignFlow',
    currentDesignation: 'UI/UX Designer',
    interviewRound: 'Technical Round',
    interviewer: 'John Carter – Design Lead',
    interviewDateTime: '12 Dec 2026, 11:30 AM',
    interviewMode: 'Online',
  },
  {
    id: 'CAN-23',
    initials: 'AS',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@gmail.com',
    phone: '+91 98450 77882',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Interview',
    status: 'Completed',
    experience: '2 Years',
    appliedDate: '12 Dec 2026',
    source: 'Direct',
    currentCompany: 'PixelCraft',
    currentDesignation: 'Product Designer',
    interviewRound: 'HR Screening',
    interviewer: 'Riya Kapoor – HR',
    interviewDateTime: '12 Dec 2026, 03:00 PM',
    interviewMode: 'Online',
  },
  {
    id: 'CAN-24',
    initials: 'MR',
    name: 'Meera Reddy',
    email: 'meera.reddy@gmail.com',
    phone: '+91 98450 77883',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Interview',
    status: 'Completed',
    experience: '4 Years',
    appliedDate: '11 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'StudioNine',
    currentDesignation: 'Senior UI Designer',
    interviewRound: 'Technical Round',
    interviewer: 'Vikram Rao – Tech Lead',
    interviewDateTime: '11 Dec 2026, 02:00 PM',
    interviewMode: 'Online',
  },
  {
    id: 'CAN-25',
    initials: 'DN',
    name: 'Divya Nair',
    email: 'divya.nair@gmail.com',
    phone: '+91 98450 77889',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Interview',
    status: 'Scheduled',
    experience: '4 Years',
    appliedDate: '10 Dec 2026',
    source: 'Direct',
    currentCompany: 'CloudNine Tech',
    currentDesignation: 'React Developer',
    interviewRound: 'System Design',
    interviewer: 'Marcus Reed – Engineering Manager',
    interviewDateTime: '13 Dec 2026, 10:00 AM',
    interviewMode: 'Online',
  },
  {
    id: 'CAN-30',
    initials: 'HG',
    name: 'Harshvardhan Gill',
    email: 'harsh.gill@gmail.com',
    phone: '+91 98450 30345',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Interview',
    status: 'Scheduled',
    experience: '3.5 Years',
    appliedDate: '09 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'DesignNest',
    currentDesignation: 'Product Designer',
    interviewRound: 'Design Review',
    interviewer: 'John Carter – Design Lead',
    interviewDateTime: '13 Dec 2026, 04:00 PM',
    interviewMode: 'In Person',
  },
  {
    id: 'CAN-31',
    initials: 'SM',
    name: 'Shruti Menon',
    email: 'shruti.menon@gmail.com',
    phone: '+91 98450 40456',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Interview',
    status: 'Completed',
    experience: '4 Years',
    appliedDate: '08 Dec 2026',
    source: 'Direct',
    currentCompany: 'TestSphere',
    currentDesignation: 'QA Lead',
    interviewRound: 'Final Round',
    interviewer: 'Sarah Jenkins – Product Head',
    interviewDateTime: '08 Dec 2026, 11:30 AM',
    interviewMode: 'In Person',
  },
  {
    id: 'CAN-10',
    initials: 'AV',
    name: 'Aanya Verma',
    email: 'aanya.verma@gmail.com',
    phone: '+91 98450 88991',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Selected',
    status: 'Selected',
    experience: '3 Years',
    appliedDate: '18 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'DesignFlow',
    currentDesignation: 'UI/UX Designer',
    offerStatus: 'Offer Sent',
    joiningDate: '—',
  },
  {
    id: 'CAN-26',
    initials: 'AS',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@gmail.com',
    phone: '+91 98450 88992',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Selected',
    status: 'Selected',
    experience: '2 Years',
    appliedDate: '17 Dec 2026',
    source: 'Direct',
    currentCompany: 'PixelCraft',
    currentDesignation: 'Frontend Developer',
    offerStatus: 'Pending',
    joiningDate: '—',
  },
  {
    id: 'CAN-27',
    initials: 'MR',
    name: 'Meera Reddy',
    email: 'meera.reddy@gmail.com',
    phone: '+91 98450 88993',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Selected',
    status: 'Selected',
    experience: '4 Years',
    appliedDate: '16 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'TestSphere',
    currentDesignation: 'QA Analyst',
    offerStatus: 'Accepted',
    joiningDate: '05 Jan 2027',
  },
  {
    id: 'CAN-32',
    initials: 'KM',
    name: 'Karan Mehta',
    email: 'karan.mehta@gmail.com',
    phone: '+91 98450 88994',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    stage: 'Selected',
    status: 'Selected',
    experience: '5 Years',
    appliedDate: '15 Dec 2026',
    source: 'Direct',
    currentCompany: 'PeopleSync',
    currentDesignation: 'HR Executive',
    offerStatus: 'Declined',
    joiningDate: '—',
  },
  {
    id: 'CAN-11',
    initials: 'RN',
    name: 'Rohit Nair',
    email: 'rohit.nair@gmail.com',
    phone: '+91 98450 99001',
    jobTitle: 'Frontend Developer',
    department: 'Technology',
    stage: 'Rejected',
    status: 'Rejected',
    experience: '4 Years',
    appliedDate: '08 Dec 2026',
    source: 'Direct',
    currentCompany: 'WebScale Labs',
    currentDesignation: 'Frontend Engineer',
    rejectionReason: 'Insufficient Experience',
  },
  {
    id: 'CAN-28',
    initials: 'SI',
    name: 'Sneha Iyer',
    email: 'sneha.iyer@gmail.com',
    phone: '+91 98450 80890',
    jobTitle: 'HR Executive',
    department: 'Human Resources',
    stage: 'Rejected',
    status: 'Rejected',
    experience: '2 Years',
    appliedDate: '07 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'PeopleFirst Corp',
    currentDesignation: 'HR Associate',
    rejectionReason: 'Not a Role Fit',
  },
  {
    id: 'CAN-29',
    initials: 'PK',
    name: 'Priya Kulkarni',
    email: 'priya.kulkarni@gmail.com',
    phone: '+91 98450 90901',
    jobTitle: 'Finance Executive',
    department: 'Finance',
    stage: 'Rejected',
    status: 'Rejected',
    experience: '3 Years',
    appliedDate: '06 Dec 2026',
    source: 'Employee Referral',
    currentCompany: 'FinEdge Advisors',
    currentDesignation: 'Accountant',
    rejectionReason: 'Evaluation Score - Below Threshold',
  },
  {
    id: 'CAN-33',
    initials: 'AS',
    name: 'Arjun Sharma',
    email: 'arjun.sharma@gmail.com',
    phone: '+91 98450 90902',
    jobTitle: 'UI/UX Designer',
    department: 'Design',
    stage: 'Rejected',
    status: 'Rejected',
    experience: '2 Years',
    appliedDate: '05 Dec 2026',
    source: 'Direct',
    currentCompany: 'PixelCraft',
    currentDesignation: 'UI Designer',
    rejectionReason: 'Withdrawn by Candidate',
  },
  {
    id: 'CAN-34',
    initials: 'MR',
    name: 'Meera Reddy',
    email: 'meera.reddy@gmail.com',
    phone: '+91 98450 90903',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Rejected',
    status: 'Rejected',
    experience: '4 Years',
    appliedDate: '04 Dec 2026',
    source: 'Manually Added',
    currentCompany: 'TestSphere',
    currentDesignation: 'QA Engineer',
    rejectionReason: 'Not a Cultural Fit',
  },
  {
    id: 'CAN-35',
    initials: 'VG',
    name: 'Vikram Gupta',
    email: 'vikram.g@gmail.com',
    phone: '+91 98450 90904',
    jobTitle: 'QA Analyst',
    department: 'Technology',
    stage: 'Rejected',
    status: 'Rejected',
    experience: '1 Year',
    appliedDate: '30 Nov 2026',
    source: 'Manually Added',
    currentCompany: 'SoftTest',
    currentDesignation: 'Junior QA',
    rejectionReason: 'Insufficient Experience',
  },
]

const CANDIDATE_STAGES: CandidateStage[] = [
  'Applied',
  'Shortlisted',
  'Interview',
  'Selected',
  'Rejected',
]

const CANDIDATE_STAGE_STYLES: Record<CandidateStage, string> = {
  Applied: 'bg-[#EEF2FF] text-[#4F46E5]',
  Shortlisted: 'bg-[#F3EEFF] text-[#5B50EC]',
  Interview: 'bg-[#FEF3C7] text-[#B45309]',
  Selected: 'bg-[#DCFCE7] text-[#15803D]',
  Rejected: 'bg-[#FEE2E2] text-[#DC2626]',
}

const CANDIDATE_STATUS_STYLES: Record<string, string> = {
  New: 'bg-[#EEF2FF] text-[#4F46E5]',
  'Under Review': 'bg-[#FEF3C7] text-[#B45309]',
  Applied: 'bg-[#EEF2FF] text-[#4F46E5]',
  Shortlisted: 'bg-[#F3EEFF] text-[#5B50EC]',
  Scheduled: 'bg-[#EEF2FF] text-[#4F46E5]',
  Completed: 'bg-[#DCFCE7] text-[#15803D]',
  Selected: 'bg-[#DCFCE7] text-[#15803D]',
  Rejected: 'bg-[#FEE2E2] text-[#DC2626]',
}

const OFFER_STATUS_STYLES: Record<OfferStatusType, string> = {
  'Offer Sent': 'bg-[#EEF2FF] text-[#4F46E5]',
  Pending: 'bg-[#FEF3C7] text-[#B45309]',
  Accepted: 'bg-[#DCFCE7] text-[#15803D]',
  Declined: 'bg-[#FEE2E2] text-[#DC2626]',
}

const JOB_ICON_CONFIG: Record<
  HrJobOpening['iconType'],
  {
    Icon: React.ComponentType<{ size?: number; weight?: 'fill' | 'bold' | 'regular' }>
    weight: 'fill' | 'bold'
    boxClass: string
  }
> = {
  monitor: { Icon: Monitor, weight: 'fill', boxClass: 'bg-[#EEF2FF] text-[#4F46E5]' },
  code: { Icon: Code, weight: 'bold', boxClass: 'bg-[#EDE9FE] text-[#6D28D9]' },
  users: { Icon: UsersThree, weight: 'fill', boxClass: 'bg-[#FEF3C7] text-[#D97706]' },
  flask: { Icon: Flask, weight: 'fill', boxClass: 'bg-[#DCFCE7] text-[#15803D]' },
}

const JOB_STATUS_STYLES: Record<JobStatus, { badge: string; dot: string }> = {
  Open: { badge: 'bg-[#DCFCE7] text-[#15803D]', dot: 'bg-[#16A34A]' },
  Draft: { badge: 'bg-[#FEF3C7] text-[#B45309]', dot: 'bg-[#F59E0B]' },
  Closed: { badge: 'bg-[#F1F5F9] text-[#475569]', dot: 'bg-[#64748B]' },
}

export default function HrEngageHiringView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const rawSubTab = searchParams?.get('subtab')?.toLowerCase()
  const subTab: HiringSubTab = rawSubTab === 'candidates' ? 'candidates' : 'open_positions'
  const modalParam = searchParams?.get('modal')?.toLowerCase()
  const jobIdParam = searchParams?.get('jobId')

  const [jobs, setJobs] = useState<HrJobOpening[]>(INITIAL_JOBS)
  const [candidates, setCandidates] = useState<CandidateItem[]>(INITIAL_CANDIDATES)
  const [globalSearch, setGlobalSearch] = useState('')
  const [jobSearch, setJobSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState<'All' | JobStatus>('All')
  const [employmentFilter, setEmploymentFilter] = useState<'All' | EmploymentType>('All')
  const [candidateStageFilter, setCandidateStageFilter] = useState<'All' | CandidateStage>('Applied')
  const [candidateSearch, setCandidateSearch] = useState('')
  const [candidatePositionFilter, setCandidatePositionFilter] = useState('All')
  const [candidateSourceFilter, setCandidateSourceFilter] = useState<'All' | CandidateSource>('All')
  const [interviewRoundFilter, setInterviewRoundFilter] = useState('All')
  const [interviewStatusFilter, setInterviewStatusFilter] = useState('All')
  const [offerStatusFilter, setOfferStatusFilter] = useState<'All' | OfferStatusType>('All')
  const [rejectionReasonFilter, setRejectionReasonFilter] = useState('All')
  const [rejectedDateFilter, setRejectedDateFilter] = useState('')
  const [isAddCandidateOpen, setIsAddCandidateOpen] = useState(false)
  const [viewingCandidate, setViewingCandidate] = useState<CandidateDetailData | null>(null)
  const [schedulingCandidate, setSchedulingCandidate] =
    useState<ScheduleInterviewCandidate | null>(null)
  const [updatingInterviewCandidate, setUpdatingInterviewCandidate] =
    useState<UpdateInterviewCandidate | null>(null)
  const [offerCandidate, setOfferCandidate] = useState<OfferDetailsCandidate | null>(null)
  const [convertingCandidate, setConvertingCandidate] =
    useState<ConvertToEmployeeCandidate | null>(null)
  const [rejectingCandidate, setRejectingCandidate] = useState<RejectCandidateTarget | null>(null)
  const [noteCandidate, setNoteCandidate] = useState<{
    id: string
    name: string
    notes: string
    isEditing: boolean
  } | null>(null)

  const viewingJob = useMemo(
    () =>
      modalParam !== 'edit-job' && jobIdParam
        ? jobs.find((j) => j.id === jobIdParam) ?? null
        : null,
    [modalParam, jobIdParam, jobs]
  )

  const editingJob = useMemo(
    () =>
      modalParam === 'edit-job' && jobIdParam
        ? jobs.find((j) => j.id === jobIdParam) ?? null
        : null,
    [modalParam, jobIdParam, jobs]
  )
  const isCreateModalOpen = modalParam === 'create-job' || Boolean(editingJob)

  const handleSubTabChange = (nextSubTab: HiringSubTab) => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.set('tab', 'hiring')
    if (nextSubTab === 'open_positions') {
      params.delete('subtab')
    } else {
      params.set('subtab', nextSubTab)
    }
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const handleBackToOrganization = () => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.delete('tab')
    params.delete('chat')
    params.delete('view')
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ''}`, { scroll: false })
  }

  const handleGoToMyTeam = () => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.set('tab', 'my-team')
    params.delete('chat')
    params.delete('view')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const stats = useMemo(() => {
    const totalPositions = jobs.reduce((sum, j) => sum + j.openings, 0)
    const openCount = jobs.filter((j) => j.status === 'Open').length
    const draftCount = jobs.filter((j) => j.status === 'Draft').length
    const closedCount = jobs.filter((j) => j.status === 'Closed').length
    const totalApplications = jobs.reduce((sum, j) => sum + j.applications, 0)
    const deptCount = new Set(jobs.map((j) => j.department)).size
    return {
      totalPositions,
      openCount,
      draftCount,
      closedCount,
      totalApplications,
      deptCount,
    }
  }, [jobs])

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(jobs.map((j) => j.department)))],
    [jobs]
  )

  const filteredJobs = useMemo(() => {
    const q = (jobSearch || globalSearch).trim().toLowerCase()
    return jobs.filter((job) => {
      if (departmentFilter !== 'All' && job.department !== departmentFilter) return false
      if (statusFilter !== 'All' && job.status !== statusFilter) return false
      if (employmentFilter !== 'All' && job.employmentType !== employmentFilter) return false
      if (!q) return true
      return (
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.roleType.toLowerCase().includes(q)
      )
    })
  }, [jobs, jobSearch, globalSearch, departmentFilter, statusFilter, employmentFilter])

  const candidateStats = useMemo(() => {
    const counts: Record<CandidateStage, number> = {
      Applied: 0,
      Shortlisted: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
    }
    candidates.forEach((c) => {
      counts[c.stage] += 1
    })
    return {
      total: candidates.length,
      counts,
    }
  }, [candidates])

  const candidatePositions = useMemo(() => {
    const titles = new Set<string>([
      ...jobs.map((j) => j.title),
      ...candidates.map((c) => c.jobTitle),
    ])
    return ['All', ...Array.from(titles)]
  }, [jobs, candidates])

  const filteredCandidates = useMemo(() => {
    const q = (candidateSearch || globalSearch).trim().toLowerCase()
    return candidates.filter((c) => {
      if (candidateStageFilter !== 'All' && c.stage !== candidateStageFilter) return false
      if (candidatePositionFilter !== 'All' && c.jobTitle !== candidatePositionFilter) return false
      if (candidateStageFilter === 'Interview') {
        if (interviewRoundFilter !== 'All' && c.interviewRound !== interviewRoundFilter) {
          return false
        }
        if (interviewStatusFilter !== 'All' && c.status !== interviewStatusFilter) {
          return false
        }
      } else if (candidateStageFilter === 'Selected') {
        if (
          offerStatusFilter !== 'All' &&
          (c.offerStatus || 'Pending') !== offerStatusFilter
        ) {
          return false
        }
      } else if (candidateStageFilter === 'Rejected') {
        if (
          rejectionReasonFilter !== 'All' &&
          (c.rejectionReason || 'Not a Role Fit') !== rejectionReasonFilter
        ) {
          return false
        }
        if (rejectedDateFilter) {
          const formattedFilterDate = formatModalDeadline(rejectedDateFilter)
          if (c.appliedDate !== formattedFilterDate) {
            return false
          }
        }
      } else if (candidateSourceFilter !== 'All' && c.source !== candidateSourceFilter) {
        return false
      }
      if (!q) return true
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.jobTitle.toLowerCase().includes(q) ||
        c.source.toLowerCase().includes(q) ||
        (c.interviewer?.toLowerCase().includes(q) ?? false) ||
        (c.interviewRound?.toLowerCase().includes(q) ?? false) ||
        (c.rejectionReason?.toLowerCase().includes(q) ?? false)
      )
    })
  }, [
    candidates,
    candidateSearch,
    globalSearch,
    candidateStageFilter,
    candidatePositionFilter,
    candidateSourceFilter,
    interviewRoundFilter,
    interviewStatusFilter,
    offerStatusFilter,
    rejectionReasonFilter,
    rejectedDateFilter,
  ])

  const handleUpdateCandidateStage = (id: string, nextStage: CandidateStage) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, stage: nextStage, status: nextStage } : c))
    )
  }

  const handleAddCandidate = (payload: AddCandidatePayload) => {
    const parts = payload.name.trim().split(/\s+/)
    const initials =
      parts.length >= 2
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : payload.name.slice(0, 2).toUpperCase()
    const matchedJob = jobs.find((j) => j.title === payload.position)
    const today = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })

    const newCandidate: CandidateItem = {
      id: `CAN-${Math.floor(10 + Math.random() * 89)}`,
      initials,
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      jobTitle: payload.position,
      department: matchedJob?.department || 'General',
      stage: 'Applied',
      status: 'New',
      experience: payload.experience,
      appliedDate: today,
      source: 'Manually Added',
      currentCompany: payload.currentCompany || undefined,
      currentDesignation: payload.currentDesignation || undefined,
      resumeName: payload.resumeName,
      notes: payload.notes || undefined,
    }
    setCandidates((prev) => [newCandidate, ...prev])
    setCandidateStageFilter('Applied')
  }

  const openCreateModal = () => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.set('tab', 'hiring')
    params.set('modal', 'create-job')
    params.delete('jobId')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const openEditModal = (job: HrJobOpening) => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.set('tab', 'hiring')
    params.set('modal', 'edit-job')
    params.set('jobId', job.id)
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const closeJobModal = () => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.delete('modal')
    params.delete('jobId')
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ''}`, { scroll: false })
  }

  const formatModalDeadline = (rawDate: string) => {
    const parsed = new Date(rawDate)
    if (Number.isNaN(parsed.getTime())) return rawDate
    return parsed.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const handleSaveJob = (payload: JobOpeningFormPayload) => {
    const formattedDeadline = formatModalDeadline(payload.deadline)

    if (editingJob) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === editingJob.id
            ? {
                ...j,
                title: payload.title,
                department: payload.department,
                roleType: payload.designation,
                status: payload.status,
                employmentType: payload.employmentType,
                experience: payload.experience,
                location: payload.location,
                skills: payload.skills,
                openings: payload.openings,
                deadline: formattedDeadline,
                description: payload.description || j.description,
              }
            : j
        )
      )
    } else {
      const newJob: HrJobOpening = {
        id: `JOB-${Math.floor(110 + Math.random() * 890)}`,
        title: payload.title,
        department: payload.department,
        roleType: payload.designation,
        status: payload.status,
        employmentType: payload.employmentType,
        experience: payload.experience,
        location: payload.location,
        skills: payload.skills,
        openings: payload.openings,
        deadline: formattedDeadline,
        applications: 0,
        referred: 0,
        shortlisted: 0,
        iconType: 'code',
        description:
          payload.description || 'New job opening created from HR Manager Hiring portal.',
      }
      setJobs((prev) => [newJob, ...prev])
    }
  }

  const openViewDetails = (job: HrJobOpening) => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.set('tab', 'hiring')
    params.set('jobId', job.id)
    params.delete('modal')
    router.push(`${pathname}?${params.toString()}`, { scroll: false })
  }

  const closeViewDetails = () => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.delete('jobId')
    params.delete('modal')
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ''}`, { scroll: false })
  }

  if (viewingJob) {
    return (
      <HrJobOpeningDetailsView
        job={viewingJob}
        onBack={closeViewDetails}
        onNavigateOrganization={handleBackToOrganization}
        onNavigateMyTeam={handleGoToMyTeam}
      />
    )
  }

  return (
    <div className="w-full flex flex-col gap-3.5 h-full min-h-0 overflow-y-auto custom-scrollbar pr-0.5 select-none">
      <div className="w-full bg-white rounded-full px-3 py-2 sm:px-4 sm:py-2.5 shadow-xs border border-gray-100/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-hide">
          <button
            type="button"
            onClick={handleBackToOrganization}
            className="px-4 sm:px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap"
          >
            Organization
          </button>
          <button
            type="button"
            onClick={handleGoToMyTeam}
            className="px-4 sm:px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50 whitespace-nowrap"
          >
            My Team
          </button>
          <button
            type="button"
            className="px-4 sm:px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#5B50EC] text-white shadow-2xs whitespace-nowrap"
          >
            Hiring
          </button>
        </div>

        <div className="flex items-center gap-2.5 px-3 py-1.5 flex-1 max-w-[380px] sm:border-l sm:border-gray-100">
          <MagnifyingGlass size={16} weight="bold" className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search People or teams in engage"
            className="w-full bg-transparent text-xs text-gray-700 placeholder:text-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#EAE7F5] shadow-2xs flex items-center gap-3.5 shrink-0">
        <div className="w-11 h-11 rounded-xl bg-[#5B50EC] text-white flex items-center justify-center shrink-0">
          <Briefcase size={22} weight="fill" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold text-[#1A1625] leading-tight">
            Hiring
          </h1>
          <p className="text-xs text-[#6B667D] mt-0.5">
            {subTab === 'candidates'
              ? 'Track candidates, manage recruitment stages, and move profiles through the pipeline.'
              : 'Create and manage job openings, track applications, and candidate pipeline.'}
          </p>
        </div>
      </div>

      <div className="inline-flex w-full sm:w-fit bg-white rounded-xl p-1 border border-[#EAE7F5] shadow-2xs shrink-0">
        <button
          type="button"
          onClick={() => handleSubTabChange('open_positions')}
          className={`flex-1 sm:flex-initial px-5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
            subTab === 'open_positions'
              ? 'bg-[#5B50EC] text-white shadow-2xs'
              : 'text-[#3D3850] hover:text-[#5B50EC]'
          }`}
        >
          Open Positions
        </button>
        <button
          type="button"
          onClick={() => handleSubTabChange('candidates')}
          className={`flex-1 sm:flex-initial px-5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
            subTab === 'candidates'
              ? 'bg-[#5B50EC] text-white shadow-2xs'
              : 'text-[#3D3850] hover:text-[#5B50EC]'
          }`}
        >
          Candidates
        </button>
      </div>

      {subTab === 'open_positions' ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 shrink-0">
        <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
            <Briefcase size={18} weight="fill" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#6B667D] leading-tight">Total Open Positions</p>
            <p className="text-base font-bold text-[#1A1625] mt-0.5">
              {stats.totalPositions}{' '}
              <span className="text-[11px] font-semibold text-[#5B50EC]">
                {stats.deptCount} depts
              </span>
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
            <Users size={18} weight="fill" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#6B667D] leading-tight">Open</p>
            <p className="text-base font-bold text-[#1A1625] mt-0.5">
              {stats.openCount}{' '}
              <span className="text-[11px] font-semibold text-[#16A34A]">Active</span>
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
            <FileText size={18} weight="fill" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#6B667D] leading-tight">Draft</p>
            <p className="text-base font-bold text-[#1A1625] mt-0.5">
              {stats.draftCount}{' '}
              <span className="text-[11px] font-semibold text-[#D97706]">Pending</span>
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#F1F5F9] text-[#475569] flex items-center justify-center shrink-0">
            <CheckCircle size={18} weight="fill" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#6B667D] leading-tight">Closed</p>
            <p className="text-base font-bold text-[#1A1625] mt-0.5">
              {stats.closedCount}{' '}
              <span className="text-[11px] font-medium text-[#6B667D]">Filled</span>
            </p>
          </div>
        </div>

        <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
            <UsersThree size={18} weight="fill" />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] text-[#6B667D] leading-tight">Total Applications</p>
            <p className="text-base font-bold text-[#1A1625] mt-0.5">
              {stats.totalApplications}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 shrink-0">
        <div className="relative flex-1">
          <MagnifyingGlass
            size={14}
            weight="bold"
            className="text-[#6B667D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            value={jobSearch}
            onChange={(e) => setJobSearch(e.target.value)}
            placeholder="Search job title or department..."
            className="w-full bg-white border border-[#E2DFF0] rounded-xl pl-8 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              aria-label="Filter by department"
              className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'Department' : d}
                </option>
              ))}
            </select>
            <CaretDown
              size={14}
              weight="bold"
              className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | JobStatus)}
              aria-label="Filter by status"
              className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Status</option>
              <option value="Open">Open</option>
              <option value="Draft">Draft</option>
              <option value="Closed">Closed</option>
            </select>
            <CaretDown
              size={14}
              weight="bold"
              className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          <div className="relative">
            <select
              value={employmentFilter}
              onChange={(e) =>
                setEmploymentFilter(e.target.value as 'All' | EmploymentType)
              }
              aria-label="Filter by employment type"
              className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
            >
              <option value="All">Employment Type</option>
              <option value="Full Time">Full Time</option>
              <option value="Contract">Contract</option>
            </select>
            <CaretDown
              size={14}
              weight="bold"
              className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="px-4 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer whitespace-nowrap"
          >
            <Plus size={14} weight="bold" />
            <span>Create Job Opening</span>
          </button>
        </div>
      </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
          {filteredJobs.map((job) => {
            const iconCfg = JOB_ICON_CONFIG[job.iconType]
            const Icon = iconCfg.Icon
            const statusStyle = JOB_STATUS_STYLES[job.status]

            return (
              <div
                key={job.id}
                className="bg-white border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${iconCfg.boxClass}`}
                    >
                      <Icon size={18} weight={iconCfg.weight} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-[#1A1625] truncate">
                        {job.title}
                      </h3>
                      <p className="text-xs text-[#6B667D] truncate">
                        {job.department} &middot; {job.roleType}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${statusStyle.badge}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                      {job.status}
                    </span>

                    <button
                      type="button"
                      onClick={() => openViewDetails(job)}
                      aria-label={`View ${job.title}`}
                      className="w-7 h-7 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white inline-flex items-center justify-center transition cursor-pointer"
                    >
                      <Eye size={14} weight="fill" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(job)}
                      aria-label={`Edit ${job.title}`}
                      className="w-7 h-7 rounded-full bg-[#F3EEFF] hover:bg-[#5B50EC] text-[#5B50EC] hover:text-white inline-flex items-center justify-center transition cursor-pointer"
                    >
                      <PencilSimple size={14} weight="bold" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-[#3D3850]">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Briefcase size={14} weight="fill" className="text-[#5B50EC] shrink-0" />
                    <span className="truncate">{job.employmentType}</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <GraduationCap size={14} weight="fill" className="text-[#5B50EC] shrink-0" />
                    <span className="truncate">{job.experience}</span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <UsersThree size={14} weight="fill" className="text-[#5B50EC] shrink-0" />
                    <span className="truncate">
                      {job.openings} {job.openings === 1 ? 'Opening' : 'Openings'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <CalendarBlank size={14} weight="fill" className="text-[#5B50EC] shrink-0" />
                    <span className="truncate">Deadline: {job.deadline}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="bg-[#FAF9FD] border border-[#EFEDF7] rounded-xl px-3 py-2">
                    <p className="text-[11px] text-[#6B667D]">Applications</p>
                    <p className="text-sm font-bold text-[#1A1625] mt-0.5">
                      {job.applications}
                    </p>
                  </div>
                  <div className="bg-[#FAF9FD] border border-[#EFEDF7] rounded-xl px-3 py-2">
                    <p className="text-[11px] text-[#6B667D]">Referred</p>
                    <p className="text-sm font-bold text-[#1A1625] mt-0.5">{job.referred}</p>
                  </div>
                  <div className="bg-[#FAF9FD] border border-[#EFEDF7] rounded-xl px-3 py-2">
                    <p className="text-[11px] text-[#6B667D]">Shortlisted</p>
                    <p className="text-sm font-bold text-[#1A1625] mt-0.5">
                      {job.shortlisted}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        </>
      ) : (
        <div className="flex flex-col gap-3.5 pb-4">
          <div className="bg-white border border-[#EAE7F5] rounded-2xl p-1.5 shadow-2xs grid grid-cols-2 sm:grid-cols-5 gap-1.5 shrink-0">
            {CANDIDATE_STAGES.map((stage) => {
              const isActive = candidateStageFilter === stage
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() =>
                    setCandidateStageFilter((prev) => (prev === stage ? 'All' : stage))
                  }
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    isActive
                      ? 'bg-[#5B50EC] text-white shadow-xs'
                      : 'bg-[#F8F7FC] text-[#1A1625] hover:bg-[#F3EEFF]'
                  }`}
                >
                  <span>{stage}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-bold leading-none ${
                      isActive
                        ? 'bg-white text-[#5B50EC]'
                        : 'bg-white border border-[#EAE7F5] text-[#475569]'
                    }`}
                  >
                    {candidateStats.counts[stage]}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center gap-2.5 shrink-0">
            <div className="relative flex-1">
              <MagnifyingGlass
                size={14}
                weight="bold"
                className="text-[#6B667D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={candidateSearch}
                onChange={(e) => setCandidateSearch(e.target.value)}
                placeholder="Search candidate"
                className="w-full bg-white border border-[#E2DFF0] rounded-xl pl-8 pr-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <select
                  value={candidatePositionFilter}
                  onChange={(e) => setCandidatePositionFilter(e.target.value)}
                  aria-label="Filter by job position"
                  className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                >
                  {candidatePositions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos === 'All' ? 'Job Position' : pos}
                    </option>
                  ))}
                </select>
                <CaretDown
                  size={14}
                  weight="bold"
                  className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>

              {candidateStageFilter === 'Interview' ? (
                <>
                  <div className="relative">
                    <select
                      value={interviewRoundFilter}
                      onChange={(e) => setInterviewRoundFilter(e.target.value)}
                      aria-label="Filter by interview round"
                      className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="All">Interview Round</option>
                      <option value="Technical Round">Technical Round</option>
                      <option value="HR Screening">HR Screening</option>
                      <option value="Design Review">Design Review</option>
                      <option value="System Design">System Design</option>
                      <option value="Final Round">Final Round</option>
                    </select>
                    <CaretDown
                      size={14}
                      weight="bold"
                      className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                  </div>

                  <div className="relative">
                    <select
                      value={interviewStatusFilter}
                      onChange={(e) => setInterviewStatusFilter(e.target.value)}
                      aria-label="Filter by interview status"
                      className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="All">Interview Status</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <CaretDown
                      size={14}
                      weight="bold"
                      className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                  </div>
                </>
              ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : candidateStageFilter === 'Rejected' ? (
                <>
                  <div className="relative">
                    <select
                      value={rejectionReasonFilter}
                      onChange={(e) => setRejectionReasonFilter(e.target.value)}
                      aria-label="Filter by rejection reason"
                      className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="All">Rejection Reason: All Reasons</option>
                      {REJECTION_REASONS.map((reason) => (
                        <option key={reason} value={reason}>
                          {reason}
                        </option>
                      ))}
                    </select>
                    <CaretDown
                      size={14}
                      weight="bold"
                      className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                  </div>

                  <div className="relative flex items-center">
                    <CalendarBlank
                      size={14}
                      weight="regular"
                      className="text-[#5C5870] absolute left-3 pointer-events-none"
                    />
                    <input
                      type="date"
                      value={rejectedDateFilter}
                      onChange={(e) => setRejectedDateFilter(e.target.value)}
                      aria-label="Filter by rejected date"
                      className="bg-white border border-[#E2DFF0] rounded-xl pl-8 pr-3 py-1.5 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC]"
                    />
                    {rejectedDateFilter && (
                      <button
                        type="button"
                        onClick={() => setRejectedDateFilter('')}
                        aria-label="Clear date filter"
                        className="ml-1 p-1 rounded-lg text-[#6B667D] hover:text-[#1A1625] hover:bg-white cursor-pointer"
                      >
                        <X size={12} weight="bold" />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="relative">
                    <select
                      value={candidateSourceFilter}
                      onChange={(e) =>
                        setCandidateSourceFilter(e.target.value as 'All' | CandidateSource)
                      }
                      aria-label="Filter by source"
                      className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                    >
                      <option value="All">Source</option>
                      <option value="Employee Referral">Employee Referral</option>
                      <option value="Direct">Direct</option>
                      <option value="Manually Added">Manually Added</option>
                    </select>
                    <CaretDown
                      size={14}
                      weight="bold"
                      className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsAddCandidateOpen(true)}
                    className="px-4 py-2 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition cursor-pointer whitespace-nowrap"
                  >
                    <Plus size={14} weight="bold" />
                    <span>Add Candidate</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 shrink-0">
            <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <UsersThree size={18} weight="fill" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B667D] leading-tight truncate">
                  Total Candidates
                </p>
                <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">
                  {candidateStats.total}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <FileText size={18} weight="fill" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B667D] leading-tight truncate">
                  Applied
                </p>
                <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">
                  {candidateStats.counts.Applied}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#F3EEFF] text-[#5B50EC] flex items-center justify-center shrink-0">
                <CalendarBlank size={18} weight="fill" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B667D] leading-tight truncate">
                  In Interview
                </p>
                <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">
                  {candidateStats.counts.Interview}
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                <CheckCircle size={18} weight="fill" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B667D] leading-tight truncate">
                  Selected
                </p>
                <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">
                  {candidateStats.counts.Selected}
                </p>
              </div>
            </div>

            <div className="col-span-2 sm:col-span-1 bg-white border border-[#EAE7F5] rounded-2xl p-3.5 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-[#FEE2E2] text-[#DC2626] flex items-center justify-center shrink-0">
                <XCircle size={18} weight="fill" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6B667D] leading-tight truncate">
                  Rejected
                </p>
                <p className="text-lg font-bold text-[#1A1625] leading-tight mt-0.5">
                  {candidateStats.counts.Rejected}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#EAE7F5] rounded-2xl p-4 sm:p-5 space-y-4 shadow-2xs">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#5B50EC] flex items-center justify-center shrink-0">
                  <UsersThree size={16} weight="fill" />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-[#1A1625]">
                    {candidateStageFilter === 'All' || candidateStageFilter === 'Applied'
                      ? 'Candidate Pipeline'
                      : `${candidateStageFilter} Candidates`}
                  </h2>
                  {candidatePositionFilter !== 'All' && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold">
                      {candidatePositionFilter} &middot; {filteredCandidates.length}{' '}
                      {filteredCandidates.length === 1 ? 'candidate' : 'candidates'}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px] bg-[#FAF9FD] border border-[#EFEDF7] rounded-xl px-3 py-1.5">
                <span className="text-[#6B667D] font-medium mr-1">Recruitment Flow:</span>
                {(['Applied', 'Shortlisted', 'Interview', 'Selected'] as const).map(
                  (flowStage, idx) => {
                    const isCurrent = candidateStageFilter === flowStage
                    const pillClass = isCurrent
                      ? 'bg-[#5B50EC] text-white'
                      : flowStage === 'Selected'
                        ? 'bg-[#DCFCE7] text-[#15803D]'
                        : 'bg-white border border-[#EAE7F5] text-[#3D3850]'
                    return (
                      <React.Fragment key={flowStage}>
                        {idx > 0 && <ArrowRight size={12} className="text-[#9CA3AF]" />}
                        <span className={`px-2.5 py-0.5 rounded-full font-semibold ${pillClass}`}>
                          {flowStage}
                        </span>
                      </React.Fragment>
                    )
                  }
                )}
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto overflow-x-auto custom-scrollbar">
              {candidateStageFilter === 'Interview' ? (
                <table className="w-full min-w-[780px] text-left border-collapse">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-[#EFEDF7] text-[11px] font-semibold text-[#6B667D]">
                      <th className="py-3 px-2.5">Candidate Name</th>
                      <th className="py-3 px-2.5">Interview Round</th>
                      <th className="py-3 px-2.5">Interviewer</th>
                      <th className="py-3 px-2.5">Date &amp; Time</th>
                      <th className="py-3 px-2.5">Mode</th>
                      <th className="py-3 px-2.5">Status</th>
                      <th className="py-3 px-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFF8] text-xs">
                    {filteredCandidates.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-[#6B667D]">
                          No candidates match the current filters.
                        </td>
                      </tr>
                    ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : (
                      filteredCandidates.map((c) => {
                        const mode = c.interviewMode || 'Online'
                        return (
                          <tr key={c.id} className="hover:bg-[#FAF9FE] transition">
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <div className="flex items-center gap-2.5">
                                <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold flex items-center justify-center shrink-0">
                                  {c.initials}
                                </span>
                                <span className="font-bold text-[#1A1625]">{c.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <span className="px-2.5 py-1 rounded-full bg-[#F8F7FC] border border-[#EAE7F5] text-[#1A1625] text-[11px] font-medium">
                                {c.interviewRound || 'Technical Round'}
                              </span>
                            </td>
                            <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                              {c.interviewer || 'John Carter – Design Lead'}
                            </td>
                            <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5">
                                <CalendarBlank
                                  size={13}
                                  weight="regular"
                                  className="text-[#6B667D] shrink-0"
                                />
                                <span>{c.interviewDateTime || `${c.appliedDate}, 11:30 AM`}</span>
                              </span>
                            </td>
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F3FF] text-[#5B50EC] text-[11px] font-semibold">
                                {mode === 'Online' ? (
                                  <VideoCamera size={13} weight="regular" />
                                ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : (
                                  <MapPin size={13} weight="regular" />
                                )}
                                <span>{mode}</span>
                              </span>
                            </td>
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                  CANDIDATE_STATUS_STYLES[c.status] ||
                                  'bg-[#EEF2FF] text-[#4F46E5]'
                                }`}
                              >
                                {c.status}
                              </span>
                            </td>
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setViewingCandidate({
                                      id: c.id,
                                      initials: c.initials,
                                      name: c.name,
                                      email: c.email,
                                      phone: c.phone,
                                      position: c.jobTitle,
                                      department: c.department,
                                      source: c.source,
                                      experience: c.experience,
                                      appliedDate: c.appliedDate,
                                      stage: c.stage,
                                      status: c.status,
                                      currentCompany: c.currentCompany,
                                      currentDesignation: c.currentDesignation,
                                      resumeName: c.resumeName,
                                      notes: c.notes,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <Eye size={13} weight="fill" />
                                  <span>View</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setUpdatingInterviewCandidate({
                                      id: c.id,
                                      initials: c.initials,
                                      name: c.name,
                                      jobTitle: c.jobTitle,
                                      experience: c.experience,
                                      round: c.interviewRound || 'Technical Round',
                                      dateTime: c.interviewDateTime || `${c.appliedDate}, 11:30 AM`,
                                      mode: c.interviewMode || 'Online',
                                      interviewer: c.interviewer || 'John Carter – Design Lead',
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#4F46E5] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <PencilSimple size={13} weight="bold" />
                                  <span>Update Result</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              ) : candidateStageFilter === 'Selected' ? (
                <table className="w-full min-w-[840px] text-left border-collapse">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-[#EFEDF7] text-[11px] font-semibold text-[#6B667D]">
                      <th className="py-3 px-2.5">Candidate Name</th>
                      <th className="py-3 px-2.5">Applied Position</th>
                      <th className="py-3 px-2.5">Experience</th>
                      <th className="py-3 px-2.5">Selected Date</th>
                      <th className="py-3 px-2.5">Offer Status</th>
                      <th className="py-3 px-2.5">Joining Date</th>
                      <th className="py-3 px-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFF8] text-xs">
                    {filteredCandidates.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-[#6B667D]">
                          No candidates match the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredCandidates.map((c) => {
                        const offerStatus: OfferStatusType = c.offerStatus || 'Pending'
                        const canConvert =
                          offerStatus === 'Offer Sent' || offerStatus === 'Accepted'
                        const openOfferModal = () =>
                          setOfferCandidate({
                            id: c.id,
                            initials: c.initials,
                            name: c.name,
                            jobTitle: c.jobTitle,
                            department: c.department,
                            experience: c.experience,
                            employmentType: c.employmentType,
                            offerStatus,
                            annualCtc: c.annualCtc,
                            offerLetterName: c.offerLetterName,
                            joiningDate: c.joiningDate,
                            reportingTo: c.reportingTo,
                            remarks: c.remarks,
                          })

                        return (
                          <tr key={c.id} className="hover:bg-[#FAF9FE] transition">
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <div className="flex items-center gap-2.5">
                                <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold flex items-center justify-center shrink-0">
                                  {c.initials}
                                </span>
                                <span className="font-bold text-[#1A1625]">{c.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-2.5 font-medium text-[#3D3850] whitespace-nowrap">
                              {c.jobTitle}
                            </td>
                            <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                              {c.experience}
                            </td>
                            <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                              {c.appliedDate}
                            </td>
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${OFFER_STATUS_STYLES[offerStatus]}`}
                              >
                                {offerStatus}
                              </span>
                            </td>
                            <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                              {c.joiningDate || '—'}
                            </td>
                            <td className="py-3 px-2.5 whitespace-nowrap">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  type="button"
                                  onClick={openOfferModal}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <Eye size={13} weight="fill" />
                                  <span>View</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={openOfferModal}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#4F46E5] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <FileText size={13} weight="regular" />
                                  <span>Offer Details</span>
                                </button>

                                <button
                                  type="button"
                                  disabled={c.convertedToEmployee}
                                  onClick={() =>
                                    setConvertingCandidate({
                                      id: c.id,
                                      initials: c.initials,
                                      name: c.name,
                                      jobTitle: c.jobTitle,
                                      department: c.department,
                                    })
                                  }
                                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-[11px] font-semibold transition ${
                                    c.convertedToEmployee
                                      ? 'bg-[#DCFCE7] text-[#15803D] cursor-default'
                                      : canConvert
                                        ? 'bg-[#5B50EC] hover:bg-[#4B40DC] text-white cursor-pointer'
                                        : 'bg-[#F1F5F9] text-[#64748B] hover:bg-[#E2E8F0] cursor-pointer'
                                  }`}
                                >
                                  <span>
                                    {c.convertedToEmployee ? 'Converted' : 'Convert to Employee'}
                                  </span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              ) : candidateStageFilter === 'Rejected' ? (
                <table className="w-full min-w-[780px] text-left border-collapse">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-[#EFEDF7] text-[11px] font-semibold text-[#6B667D]">
                      <th className="py-3 px-2.5">Candidate Name</th>
                      <th className="py-3 px-2.5">Applied Position</th>
                      <th className="py-3 px-2.5">Experience</th>
                      <th className="py-3 px-2.5">Rejection Reason</th>
                      <th className="py-3 px-2.5">Rejected On</th>
                      <th className="py-3 px-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFF8] text-xs">
                    {filteredCandidates.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-[#6B667D]">
                          No candidates match the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredCandidates.map((c) => (
                        <tr key={c.id} className="hover:bg-[#FAF9FE] transition">
                          <td className="py-3 px-2.5 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold flex items-center justify-center shrink-0">
                                {c.initials}
                              </span>
                              <span className="font-bold text-[#1A1625]">{c.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-2.5 font-medium text-[#3D3850] whitespace-nowrap">
                            {c.jobTitle}
                          </td>
                          <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                            {c.experience}
                          </td>
                          <td className="py-3 px-2.5 whitespace-nowrap">
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FEE2E2] text-[#DC2626] text-[11px] font-semibold">
                              {c.rejectionReason || 'Not a Role Fit'}
                            </span>
                          </td>
                          <td className="py-3 px-2.5 text-[#3D3850] whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5">
                              <CalendarBlank
                                size={13}
                                weight="regular"
                                className="text-[#6B667D] shrink-0"
                              />
                              <span>{c.appliedDate}</span>
                            </span>
                          </td>
                          <td className="py-3 px-2.5 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setViewingCandidate({
                                    id: c.id,
                                    initials: c.initials,
                                    name: c.name,
                                    email: c.email,
                                    phone: c.phone,
                                    position: c.jobTitle,
                                    department: c.department,
                                    source: c.source,
                                    experience: c.experience,
                                    appliedDate: c.appliedDate,
                                    stage: c.stage,
                                    status: c.status,
                                    currentCompany: c.currentCompany,
                                    currentDesignation: c.currentDesignation,
                                    resumeName: c.resumeName,
                                    notes: c.notes,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold transition cursor-pointer"
                              >
                                <Eye size={13} weight="fill" />
                                <span>View</span>
                              </button>

                              {c.notes?.trim() ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setNoteCandidate({
                                        id: c.id,
                                        name: c.name,
                                        notes: c.notes || '',
                                        isEditing: false,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#D8D0FA] bg-[#F5F3FF] hover:bg-[#EDE9FE] text-[#5B50EC] text-[11px] font-semibold transition cursor-pointer"
                                  >
                                    <FileText size={13} weight="regular" />
                                    <span>View Note</span>
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={`Edit note for ${c.name}`}
                                    title="Edit Note"
                                    onClick={() =>
                                      setNoteCandidate({
                                        id: c.id,
                                        name: c.name,
                                        notes: c.notes || '',
                                        isEditing: true,
                                      })
                                    }
                                    className="inline-flex items-center justify-center p-1.5 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#4F46E5] transition cursor-pointer"
                                  >
                                    <PencilSimple size={13} weight="bold" />
                                  </button>
                                </>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setNoteCandidate({
                                      id: c.id,
                                      name: c.name,
                                      notes: '',
                                      isEditing: true,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#4F46E5] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <PencilSimple size={13} weight="bold" />
                                  <span>Add Note</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              ) : candidateStageFilter !== 'Applied' && candidateStageFilter !== 'All' ? (
                <table className="w-full min-w-[680px] text-left border-collapse">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-[#EFEDF7] text-[11px] font-semibold text-[#6B667D]">
                      <th className="py-3 px-3">Candidate Name</th>
                      <th className="py-3 px-3">Source</th>
                      <th className="py-3 px-3">Experience</th>
                      <th className="py-3 px-3">{candidateStageFilter} Date</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFF8] text-xs">
                    {filteredCandidates.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-[#6B667D]">
                          No candidates match the current filters.
                        </td>
                      </tr>
                    ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : (
                      filteredCandidates.map((c) => (
                        <tr key={c.id} className="hover:bg-[#FAF9FE] transition">
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold flex items-center justify-center shrink-0">
                                {c.initials}
                              </span>
                              <span className="font-bold text-[#1A1625]">{c.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                                c.source === 'Manually Added'
                                  ? 'bg-[#F1F5F9] text-[#475569]'
                                  : 'bg-[#EEF2FF] text-[#4F46E5]'
                              }`}
                            >
                              {c.source === 'Employee Referral' ? (
                                <UsersThree size={13} weight="fill" />
                              ) : c.source === 'Direct' ? (
                                <Globe size={13} weight="fill" />
                              ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : (
                                <UserPlus size={13} weight="bold" />
                              )}
                              {c.source}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-[#3D3850] whitespace-nowrap">
                            {c.experience}
                          </td>
                          <td className="py-3 px-3 text-[#3D3850] whitespace-nowrap">
                            {c.appliedDate}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                CANDIDATE_STATUS_STYLES[c.status] || 'bg-[#F1F5F9] text-[#475569]'
                              }`}
                            >
                              {c.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setViewingCandidate({
                                    id: c.id,
                                    initials: c.initials,
                                    name: c.name,
                                    email: c.email,
                                    phone: c.phone,
                                    position: c.jobTitle,
                                    department: c.department,
                                    source: c.source,
                                    experience: c.experience,
                                    appliedDate: c.appliedDate,
                                    stage: c.stage,
                                    status: c.status,
                                    currentCompany: c.currentCompany,
                                    currentDesignation: c.currentDesignation,
                                    resumeName: c.resumeName,
                                    notes: c.notes,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold transition cursor-pointer"
                              >
                                <Eye size={13} weight="fill" />
                                <span>View</span>
                              </button>

                              {c.stage === 'Shortlisted' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setSchedulingCandidate({
                                      id: c.id,
                                      initials: c.initials,
                                      name: c.name,
                                      jobTitle: c.jobTitle,
                                      experience: c.experience,
                                      stage: c.stage,
                                    })
                                  }
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#4F46E5] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <CalendarBlank size={13} weight="regular" />
                                  <span>Schedule Interview</span>
                                </button>
                              )}

                              {c.stage === 'Interview' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateCandidateStage(c.id, 'Selected')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DCFCE7] hover:bg-[#16A34A] text-[#15803D] hover:text-white text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <CheckCircle size={13} weight="fill" />
                                  <span>Select</span>
                                </button>
                              )}

                              {c.stage !== 'Rejected' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateCandidateStage(c.id, 'Rejected')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FEF2F2] hover:bg-[#DC2626] text-[#DC2626] hover:text-white text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <X size={13} weight="bold" />
                                  <span>Reject</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : (
                <table className="w-full min-w-[820px] text-left border-collapse">
                  <thead className="sticky top-0 z-10 bg-white">
                    <tr className="border-b border-[#EFEDF7] text-[11px] font-semibold text-[#6B667D]">
                      <th className="py-3 px-3">Candidate Name</th>
                      <th className="py-3 px-3">Applied Position</th>
                      <th className="py-3 px-3">Source</th>
                      <th className="py-3 px-3">Experience</th>
                      <th className="py-3 px-3">Current Stage</th>
                      <th className="py-3 px-3">Applied Date</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFF8] text-xs">
                    {filteredCandidates.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-[#6B667D]">
                          No candidates match the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredCandidates.map((c) => (
                        <tr key={c.id} className="hover:bg-[#FAF9FE] transition">
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="flex items-center gap-2.5">
                              <span className="w-8 h-8 rounded-full bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-bold flex items-center justify-center shrink-0">
                                {c.initials}
                              </span>
                              <span className="font-bold text-[#1A1625]">{c.name}</span>
                            </div>
                          </td>
                          <td className="py-3 px-3 font-medium text-[#3D3850] whitespace-nowrap">
                            {c.jobTitle}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                                c.source === 'Manually Added'
                                  ? 'bg-[#F1F5F9] text-[#475569]'
                                  : 'bg-[#EEF2FF] text-[#4F46E5]'
                              }`}
                            >
                              {c.source === 'Employee Referral' ? (
                                <UsersThree size={13} weight="fill" />
                              ) : c.source === 'Direct' ? (
                                <Globe size={13} weight="fill" />
                              ) : candidateStageFilter === 'Selected' ? (
                <div className="relative">
                  <select
                    value={offerStatusFilter}
                    onChange={(e) =>
                      setOfferStatusFilter(e.target.value as 'All' | OfferStatusType)
                    }
                    aria-label="Filter by offer status"
                    className="appearance-none bg-white border border-[#E2DFF0] rounded-xl pl-3 pr-8 py-2 text-xs font-medium text-[#1A1625] focus:outline-none focus:border-[#5B50EC] cursor-pointer"
                  >
                    <option value="All">Offer Status: All Status</option>
                    <option value="Offer Sent">Offer Sent</option>
                    <option value="Pending">Pending</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Declined">Declined</option>
                  </select>
                  <CaretDown
                    size={14}
                    weight="bold"
                    className="text-[#5C5870] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              ) : (
                                <UserPlus size={13} weight="bold" />
                              )}
                              {c.source}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-[#3D3850] whitespace-nowrap">
                            {c.experience}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                CANDIDATE_STAGE_STYLES[c.stage]
                              }`}
                            >
                              {c.stage}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-[#3D3850] whitespace-nowrap">
                            {c.appliedDate}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                CANDIDATE_STATUS_STYLES[c.status] || 'bg-[#F1F5F9] text-[#475569]'
                              }`}
                            >
                              {c.status}
                            </span>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setViewingCandidate({
                                    id: c.id,
                                    initials: c.initials,
                                    name: c.name,
                                    email: c.email,
                                    phone: c.phone,
                                    position: c.jobTitle,
                                    department: c.department,
                                    source: c.source,
                                    experience: c.experience,
                                    appliedDate: c.appliedDate,
                                    stage: c.stage,
                                    status: c.status,
                                    currentCompany: c.currentCompany,
                                    currentDesignation: c.currentDesignation,
                                    resumeName: c.resumeName,
                                    notes: c.notes,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#F3EEFF] text-[#5B50EC] text-[11px] font-semibold transition cursor-pointer"
                              >
                                <Eye size={13} weight="fill" />
                                <span>View</span>
                              </button>

                              {c.stage === 'Applied' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateCandidateStage(c.id, 'Shortlisted')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E2DFF0] bg-white hover:bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <ThumbsUp size={13} weight="bold" />
                                  <span>Shortlist</span>
                                </button>
                              )}

                              {c.stage !== 'Rejected' && (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateCandidateStage(c.id, 'Rejected')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FEF2F2] hover:bg-[#DC2626] text-[#DC2626] hover:text-white text-[11px] font-semibold transition cursor-pointer"
                                >
                                  <X size={13} weight="bold" />
                                  <span>Reject</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      <CreateJobOpeningModal
        isOpen={isCreateModalOpen}
        onClose={closeJobModal}
        isEditing={Boolean(editingJob)}
        initialValues={
          editingJob
            ? {
                title: editingJob.title,
                department: editingJob.department,
                designation: editingJob.roleType,
                employmentType: editingJob.employmentType,
                openings: editingJob.openings,
                experience: editingJob.experience,
                location: editingJob.location,
                skills: editingJob.skills,
                description: editingJob.description,
                status: editingJob.status,
              }
            : null
        }
        onSubmit={handleSaveJob}
      />

      <AddCandidateModal
        isOpen={isAddCandidateOpen}
        onClose={() => setIsAddCandidateOpen(false)}
        jobPositions={candidatePositions.filter((pos) => pos !== 'All')}
        onSubmit={handleAddCandidate}
      />

      <CandidateDetailsModal
        candidate={viewingCandidate}
        onClose={() => setViewingCandidate(null)}
        onShortlist={(id) => handleUpdateCandidateStage(id, 'Shortlisted')}
        onMoveToInterview={(id) => handleUpdateCandidateStage(id, 'Interview')}
        onSelectCandidate={(id) => handleUpdateCandidateStage(id, 'Selected')}
        onReject={(id) => handleUpdateCandidateStage(id, 'Rejected')}
      />

      <ScheduleInterviewModal
        candidate={schedulingCandidate}
        onClose={() => setSchedulingCandidate(null)}
        onSubmit={(payload: ScheduleInterviewPayload) => {
          const formattedDate = formatModalDeadline(payload.date)
          const startTime = payload.time.split('–')[0]?.trim() || payload.time
          setCandidates((prev) =>
            prev.map((c) =>
              c.id === payload.candidateId
                ? {
                    ...c,
                    stage: 'Interview',
                    status: 'Scheduled',
                    appliedDate: formattedDate,
                    interviewRound: payload.round,
                    interviewer: payload.interviewer,
                    interviewDateTime: `${formattedDate}, ${startTime}`,
                    interviewMode: payload.mode,
                    notes: payload.notes || c.notes,
                  }
                : c
            )
          )
        }}
      />

      <UpdateInterviewResultModal
        candidate={updatingInterviewCandidate}
        onClose={() => setUpdatingInterviewCandidate(null)}
        onSubmit={(payload: UpdateInterviewResultPayload) => {
          const today = new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
          setCandidates((prev) =>
            prev.map((c) => {
              if (c.id !== payload.candidateId) return c
              if (payload.decision === 'Select Candidate') {
                return {
                  ...c,
                  stage: 'Selected',
                  status: 'Selected',
                  appliedDate: today,
                  offerStatus: c.offerStatus || 'Pending',
                  joiningDate: c.joiningDate || '—',
                  notes: payload.feedback,
                }
              }
              if (payload.decision === 'Reject Candidate') {
                const target = candidates.find((item) => item.id === payload.candidateId)
                if (target) {
                  setRejectingCandidate({
                    id: target.id,
                    initials: target.initials,
                    name: target.name,
                    jobTitle: target.jobTitle,
                    experience: target.experience,
                    stageLabel: 'In Interview',
                    initialRemarks: payload.feedback,
                  })
                }
                return c
              }
              if (payload.decision === 'On Hold') {
                return {
                  ...c,
                  status: 'On Hold',
                  notes: payload.feedback,
                }
              }
              return {
                ...c,
                status: 'Scheduled',
                notes: payload.feedback,
              }
            })
          )
        }}
      />

      <OfferDetailsModal
        candidate={offerCandidate}
        onClose={() => setOfferCandidate(null)}
        onSubmit={(payload: OfferDetailsPayload) => {
          const formattedJoining = payload.joiningDate
            ? formatModalDeadline(payload.joiningDate)
            : '—'
          setCandidates((prev) =>
            prev.map((c) =>
              c.id === payload.candidateId
                ? {
                    ...c,
                    department: payload.department,
                    jobTitle: payload.designation,
                    employmentType: payload.employmentType,
                    offerStatus: payload.offerStatus,
                    annualCtc: payload.annualCtc,
                    offerLetterName: payload.offerLetterName,
                    joiningDate: formattedJoining,
                    reportingTo: payload.reportingTo,
                    remarks: payload.remarks,
                  }
                : c
            )
          )
        }}
      />

      <ConvertToEmployeeModal
        candidate={convertingCandidate}
        onClose={() => setConvertingCandidate(null)}
        onConfirm={(candidateId: string) => {
          setCandidates((prev) =>
            prev.map((c) =>
              c.id === candidateId ? { ...c, convertedToEmployee: true } : c
            )
          )
        }}
      />

      <RejectCandidateModal
        candidate={rejectingCandidate}
        onClose={() => setRejectingCandidate(null)}
        onSubmit={(payload: RejectCandidatePayload) => {
          const today = new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })
          setCandidates((prev) =>
            prev.map((c) =>
              c.id === payload.candidateId
                ? {
                    ...c,
                    stage: 'Rejected',
                    status: 'Rejected',
                    appliedDate: today,
                    rejectionReason: payload.reason,
                    notes: payload.remarks || c.notes,
                  }
                : c
            )
          )
        }}
      />

      {noteCandidate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setNoteCandidate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={noteCandidate.isEditing ? 'Add or Edit Note' : 'View Note'}
            className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#EAE7F5] p-5 space-y-4 text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#1A1625]">
                {noteCandidate.isEditing ? 'Edit Note' : 'View Note'} &middot;{' '}
                {noteCandidate.name}
              </h3>
              <button
                type="button"
                onClick={() => setNoteCandidate(null)}
                aria-label="Close modal"
                className="p-1 rounded-lg text-[#6B667D] hover:text-[#1A1625] hover:bg-[#F5F3FF] cursor-pointer"
              >
                <X size={15} weight="bold" />
              </button>
            </div>

            {noteCandidate.isEditing ? (
              <>
                <textarea
                  rows={4}
                  value={noteCandidate.notes}
                  onChange={(e) =>
                    setNoteCandidate((prev) => (prev ? { ...prev, notes: e.target.value } : null))
                  }
                  placeholder="Add feedback or context for future reference..."
                  className="w-full border border-[#E2DFF0] rounded-xl px-3 py-2 text-xs text-[#1A1625] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#5B50EC] resize-none"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNoteCandidate(null)}
                    className="px-3.5 py-1.5 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FE] font-semibold text-[#3D3850] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCandidates((prev) =>
                        prev.map((c) =>
                          c.id === noteCandidate.id
                            ? { ...c, notes: noteCandidate.notes.trim() || undefined }
                            : c
                        )
                      )
                      setNoteCandidate(null)
                    }}
                    className="px-4 py-1.5 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white font-semibold cursor-pointer"
                  >
                    Save Note
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="bg-[#FAF9FD] border border-[#EAE7F5] rounded-xl px-3.5 py-3 text-xs text-[#1A1625] leading-relaxed whitespace-pre-wrap min-h-[88px]">
                  {noteCandidate.notes}
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNoteCandidate(null)}
                    className="px-3.5 py-1.5 rounded-xl border border-[#E2DFF0] bg-white hover:bg-[#FAF9FE] font-semibold text-[#3D3850] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setNoteCandidate((prev) => (prev ? { ...prev, isEditing: true } : null))
                    }
                    className="px-4 py-1.5 rounded-xl bg-[#5B50EC] hover:bg-[#4B40DC] text-white font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <PencilSimple size={13} weight="bold" />
                    <span>Edit Note</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
