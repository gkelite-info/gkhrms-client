"use client"

import { Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import ManagerAttendanceTabs, { ManagerTabKey } from "../components/ManagerAttendanceTabs"
import ManagerTabHeaderBanner from "../components/ManagerTabHeaderBanner"
import ManagerTeamAttendanceSection from "../components/ManagerTeamAttendanceSection"
import HrMyAttendanceTab from "../../hr/attendance-leaves/components/HrMyAttendanceTab"
import ManagerRequestsSection from "../components/requests/ManagerRequestsSection"
import TeamLeadExceptionHistorySection from "../../teamlead/components/exception-history/TeamLeadExceptionHistorySection"
import TeamLeadAttendanceFormContainer from "../../teamlead/components/attendance-forms/TeamLeadAttendanceFormContainer"

function ManagerAttendanceContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")

  if (tabParam === "apply-leave") {
    return <TeamLeadAttendanceFormContainer initialFormType="leave" />
  }

  if (tabParam === "request-wfh") {
    return <TeamLeadAttendanceFormContainer initialFormType="wfh" />
  }

  if (tabParam === "apply-exception" || tabParam === "regularize") {
    return <TeamLeadAttendanceFormContainer initialFormType="exception" />
  }

  const validTabs: ManagerTabKey[] = [
    "my-attendance",
    "team-attendance",
    "requests",
    "exception-history",
  ]
  const activeTab: ManagerTabKey =
    tabParam === "my-requests"
      ? "requests"
      : tabParam === "tl-wise-attendance"
      ? "team-attendance"
      : tabParam && validTabs.includes(tabParam as ManagerTabKey)
      ? (tabParam as ManagerTabKey)
      : "my-attendance"

  const handleTabChange = (newTab: ManagerTabKey) => {
    router.push(`/manager/attendance?tab=${newTab}`)
  }

  return (
    <div className="w-full flex-1 p-3 sm:p-4 md:p-6 pb-16 sm:pb-8 flex flex-col gap-4 sm:gap-5 max-w-[1600px] mx-auto animate-in fade-in duration-200 min-w-0">
      <ManagerAttendanceTabs activeTab={activeTab} onTabChange={handleTabChange} />

      {activeTab === "team-attendance" ? (
        <>
          <ManagerTabHeaderBanner activeTab={activeTab} />
          <ManagerTeamAttendanceSection />
        </>
      ) : activeTab === "requests" ? (
        <>
          <ManagerTabHeaderBanner activeTab={activeTab} />
          <ManagerRequestsSection />
        </>
      ) : activeTab === "exception-history" ? (
        <TeamLeadExceptionHistorySection />
      ) : (
        <HrMyAttendanceTab
          basePath="/manager/attendance"
          userName="David Miller"
          employeeId="MGR001"
          department="Management"
          requestsHref="/manager/attendance?tab=requests"
        />
      )}
    </div>
  )
}

export default function ManagerAttendancePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[400px] flex items-center justify-center text-xs text-gray-400">
          Loading...
        </div>
      }
    >
      <ManagerAttendanceContent />
    </Suspense>
  )
}

