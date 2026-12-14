"use client"

import { Suspense } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import ProductManagerAttendanceTabs, {
  ProductManagerTabKey,
} from "../components/ProductManagerAttendanceTabs"
import ProjectsOverviewSection from "../components/projects/ProjectsOverviewSection"
import ProductTeamAttendanceSection from "../components/ProductTeamAttendanceSection"
import ProductManagerRequestsSection from "../components/ProductManagerRequestsSection"
import ProductManagerExceptionHistorySection from "../components/ProductManagerExceptionHistorySection"
import HrMyAttendanceTab from "../../hr/attendance-leaves/components/HrMyAttendanceTab"
import TeamLeadAttendanceFormContainer from "../../teamlead/components/attendance-forms/TeamLeadAttendanceFormContainer"

function ProductManagerAttendanceContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const tabParam = searchParams.get("tab")
  const projectParam = searchParams.get("project")

  if (tabParam === "apply-leave") {
    return <TeamLeadAttendanceFormContainer initialFormType="leave" />
  }

  if (tabParam === "request-wfh") {
    return <TeamLeadAttendanceFormContainer initialFormType="wfh" />
  }

  if (tabParam === "apply-exception" || tabParam === "regularize") {
    return <TeamLeadAttendanceFormContainer initialFormType="exception" />
  }

  const activeTab: ProductManagerTabKey =
    tabParam === "my-requests"
      ? "requests"
      : tabParam === "team-attendance" ||
        tabParam === "requests" ||
        tabParam === "exception-history"
      ? tabParam
      : "my-attendance"

  const handleTabChange = (newTab: ProductManagerTabKey) => {
    router.push(`/productmanager/attendance?tab=${newTab}`)
  }

  return (
    <div className="w-full flex-1 p-3 sm:p-4 md:p-6 pb-16 sm:pb-8 flex flex-col gap-4 sm:gap-5 max-w-[1600px] mx-auto animate-in fade-in duration-200 min-w-0">
      <ProductManagerAttendanceTabs
        activeTab={activeTab}
        onTabChange={handleTabChange}
      />

      {activeTab === "team-attendance" ? (
        projectParam ? (
          <ProductTeamAttendanceSection
            selectedProjectId={projectParam}
            onBack={() => router.push("/productmanager/attendance?tab=team-attendance")}
          />
        ) : (
          <ProjectsOverviewSection
            onSelectProject={(projectId) =>
              router.push(`/productmanager/attendance?tab=team-attendance&project=${projectId}`)
            }
          />
        )
      ) : activeTab === "requests" ? (
        <ProductManagerRequestsSection />
      ) : activeTab === "exception-history" ? (
        <ProductManagerExceptionHistorySection />
      ) : (
        <HrMyAttendanceTab
          basePath="/productmanager/attendance"
          userName="Alexander"
          employeeId="154356"
          department="Product Management"
          requestsHref="/productmanager/attendance?tab=requests"
        />
      )}
    </div>
  )
}

export default function ProductManagerAttendancePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[400px] flex items-center justify-center text-xs text-gray-400">
          Loading...
        </div>
      }
    >
      <ProductManagerAttendanceContent />
    </Suspense>
  )
}
