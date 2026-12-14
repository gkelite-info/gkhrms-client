"use client"

import { useSearchParams, useRouter, usePathname } from "next/navigation"
import AttendanceTabs, { TabKey } from "./AttendanceTabs"
import TeamAttendanceSection from "./TeamAttendanceSection"
import TeamLeadRequestsSection from "./TeamLeadRequestsSection"
import TeamLeadApplyLeaveSection from "./TeamLeadApplyLeaveSection"
import TeamLeadExceptionHistorySection from "./exception-history/TeamLeadExceptionHistorySection"
import HrMyAttendanceTab from "../../hr/attendance-leaves/components/HrMyAttendanceTab"

interface PortalAttendanceConfig {
  prefix: string
  basePath: string
  userName: string
  employeeId: string
  department: string
  requestsHref: string
}

const PORTAL_ATTENDANCE_CONFIGS: PortalAttendanceConfig[] = [
  {
    prefix: "/superadmin",
    basePath: "/superadmin/attendance",
    userName: "Dr. G. Krishna",
    employeeId: "SA1001",
    department: "Executive",
    requestsHref: "/superadmin/attendance?tab=requests",
  },
  {
    prefix: "/chairman",
    basePath: "/chairman/attendance",
    userName: "Ramesh Kumar",
    employeeId: "CH1001",
    department: "Executive",
    requestsHref: "/chairman/attendance",
  },
  {
    prefix: "/asstmanager",
    basePath: "/asstmanager/attendance",
    userName: "Amitabh Sen",
    employeeId: "AM1001",
    department: "Operations",
    requestsHref: "/asstmanager/attendance?tab=requests&subtab=team-requests",
  },
  {
    prefix: "/techadmin",
    basePath: "/techadmin/attendance",
    userName: "Karthik Raman",
    employeeId: "TECH1001",
    department: "Technology",
    requestsHref: "/techadmin/attendance?tab=requests",
  },
  {
    prefix: "/accountantmanager",
    basePath: "/accountantmanager/attendance",
    userName: "Suresh Iyer",
    employeeId: "ACC1002",
    department: "Accounting",
    requestsHref: "/accountantmanager/attendance?tab=requests",
  },
  {
    prefix: "/accountantexecutive",
    basePath: "/accountantexecutive/attendance",
    userName: "Vikram Sen",
    employeeId: "ACC2048",
    department: "Accounting",
    requestsHref: "/accountantexecutive/attendance?tab=requests",
  },
  {
    prefix: "/financeexecutive",
    basePath: "/financeexecutive/attendance",
    userName: "Aakash Sharma",
    employeeId: "FIN2045",
    department: "Finance",
    requestsHref: "/financeexecutive/attendance?tab=requests",
  },
  {
    prefix: "/financemanager",
    basePath: "/financemanager/attendance",
    userName: "Rohan Verma",
    employeeId: "FIN1004",
    department: "Finance",
    requestsHref: "/financemanager/attendance?tab=requests",
  },
  {
    prefix: "/finance",
    basePath: "/financemanager/attendance",
    userName: "Rohan Verma",
    employeeId: "FIN1004",
    department: "Finance",
    requestsHref: "/financemanager/attendance?tab=requests",
  },
  {
    prefix: "/employee",
    basePath: "/employee/attendance",
    userName: "John Doe",
    employeeId: "154380",
    department: "Technology",
    requestsHref: "/employee/attendance?tab=requests",
  },
]

const DEFAULT_ATTENDANCE_CONFIG: Omit<PortalAttendanceConfig, "prefix"> = {
  basePath: "/teamlead/attendance",
  userName: "Alexander",
  employeeId: "154356",
  department: "Technology",
  requestsHref: "/teamlead/attendance?tab=requests",
}

export default function TeamLeadAttendanceContent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")

  const isSuperAdmin = pathname?.startsWith("/superadmin")
  const isChairman = pathname?.startsWith("/chairman")
  const isAsstManager = pathname?.startsWith("/asstmanager")
  const isTechAdmin = pathname?.startsWith("/techadmin")
  const isAccountantManager = pathname?.startsWith("/accountantmanager")
  const isAccountantExecutive = pathname?.startsWith("/accountantexecutive")
  const isFinanceExecutive = pathname?.startsWith("/financeexecutive")
  const isFinance =
    isFinanceExecutive ||
    pathname?.startsWith("/financemanager") ||
    pathname?.startsWith("/finance")
  const isEmployee = pathname?.startsWith("/employee")
  const isEmployeeLike = isEmployee || isFinance || isAccountantExecutive || isAccountantManager || isTechAdmin || isSuperAdmin || isChairman || isAsstManager
  const basePath = isSuperAdmin
    ? "/superadmin/attendance"
    : isChairman
    ? "/chairman/attendance"
    : isAsstManager
    ? "/asstmanager/attendance"
    : isTechAdmin
    ? "/techadmin/attendance"
    : isAccountantManager
    ? "/accountantmanager/attendance"
    : isAccountantExecutive
    ? "/accountantexecutive/attendance"
    : isFinanceExecutive
    ? "/financeexecutive/attendance"
    : pathname?.startsWith("/financemanager")
    ? "/financemanager/attendance"
    : isFinance
    ? "/financemanager/attendance"
    : isEmployee
    ? "/employee/attendance"
    : "/teamlead/attendance"

  if (tabParam === "apply-leave") {
    if (isChairman) return null
    return <TeamLeadApplyLeaveSection initialFormType="leave" />
  }

  if (tabParam === "request-wfh") {
    if (isChairman) return null
    return <TeamLeadApplyLeaveSection initialFormType="wfh" />
  }

  if (tabParam === "apply-exception" || tabParam === "regularize") {
    if (isChairman) return null
    return <TeamLeadApplyLeaveSection initialFormType="exception" />
  }

  const resolvedTabParam =
    isChairman && (tabParam === "requests" || tabParam === "team-attendance")
      ? "my-attendance"
      : isEmployeeLike && tabParam === "team-attendance"
      ? "my-attendance"
      : tabParam
  const activeTab: TabKey =
    resolvedTabParam === "my-requests"
      ? "requests"
      : resolvedTabParam === "team-attendance" && !isEmployeeLike
      ? "team-attendance"
      : resolvedTabParam === "requests" || resolvedTabParam === "exception-history"
      ? resolvedTabParam
      : "my-attendance"

  const handleTabChange = (newTab: TabKey) => {
    router.push(`${basePath}?tab=${newTab}`)
  }

  const portalConfig =
    PORTAL_ATTENDANCE_CONFIGS.find((cfg) => pathname?.startsWith(cfg.prefix)) ??
    DEFAULT_ATTENDANCE_CONFIG

  return (
    <div className="w-full flex-1 p-3 sm:p-4 md:p-6 pb-16 sm:pb-8 flex flex-col gap-4 sm:gap-5 max-w-[1600px] mx-auto animate-in fade-in duration-200 min-w-0">
      <AttendanceTabs activeTab={activeTab} onTabChange={handleTabChange} basePath={basePath} />

      {activeTab === "team-attendance" && !isEmployeeLike ? (
        <TeamAttendanceSection />
      ) : activeTab === "requests" ? (
        <TeamLeadRequestsSection />
      ) : activeTab === "exception-history" ? (
        <TeamLeadExceptionHistorySection />
      ) : (
        <HrMyAttendanceTab
          basePath={portalConfig.basePath}
          userName={portalConfig.userName}
          employeeId={portalConfig.employeeId}
          department={portalConfig.department}
          requestsHref={portalConfig.requestsHref}
        />
      )}
    </div>
  )
}
