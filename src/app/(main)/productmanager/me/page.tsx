"use client"

import React, { Suspense, useEffect, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import EmployeeProfileView from "../../employee/components/profile/EmployeeProfileView"
import ProductManagerTimesheetView from "./components/ProductManagerTimesheetView"
import ProductManagerProjectTimeOverview from "./components/ProductManagerProjectTimeOverview"

type ProductManagerMeTopTab = "profile" | "timesheet" | "project_time"

const TOP_TABS: { id: ProductManagerMeTopTab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "timesheet", label: "Timesheet" },
  { id: "project_time", label: "Project Time Overview" },
]

function resolveTopTab(tabParam: string | null): ProductManagerMeTopTab {
  const normalized = (tabParam || "").toLowerCase()
  if (normalized === "timesheet") return "timesheet"
  if (
    normalized === "project_time" ||
    normalized === "project-time" ||
    normalized === "project_overview"
  ) {
    return "project_time"
  }
  return "profile"
}

function ProductManagerMeContent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [activeTopTab, setActiveTopTab] = useState<ProductManagerMeTopTab>(() =>
    resolveTopTab(searchParams?.get("tab") ?? null)
  )

  useEffect(() => {
    setActiveTopTab(resolveTopTab(searchParams?.get("tab") ?? null))
  }, [searchParams])

  const handleSelectTopTab = (tab: ProductManagerMeTopTab) => {
    setActiveTopTab(tab)
    const params = new URLSearchParams(searchParams?.toString() || "")
    if (tab === "profile") {
      params.delete("tab")
      params.delete("subtab")
    } else {
      params.set("tab", tab)
      params.delete("subtab")
    }
    const query = params.toString()
    router.push(
      query ? `${pathname}?${query}` : pathname || "/productmanager/me",
      {
        scroll: false,
      }
    )
  }

  return (
    <div className="w-full max-w-full min-w-0 flex flex-col px-4 sm:px-6 md:px-8 py-3.5 sm:py-4 gap-4">
      <div className="w-full overflow-x-auto scrollbar-hide">
        <div className="inline-flex items-center bg-white rounded-full p-1 shadow-xs border border-gray-100 min-w-max">
          {TOP_TABS.map((tab, index) => {
            const isActive = activeTopTab === tab.id
            const showDivider =
              index > 0 &&
              !isActive &&
              activeTopTab !== TOP_TABS[index - 1].id

            return (
              <React.Fragment key={tab.id}>
                {showDivider && <span className="h-4 w-px bg-gray-200 mx-0.5" />}
                <button
                  type="button"
                  onClick={() => handleSelectTopTab(tab.id)}
                  className={`px-5 py-1.5 rounded-full text-xs sm:text-sm transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-[#5B50EC] text-white font-semibold shadow-sm"
                      : "text-[#1E293B] hover:text-[#5B50EC] font-medium"
                  }`}
                >
                  {tab.label}
                </button>
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {activeTopTab === "profile" && <EmployeeProfileView />}
      {activeTopTab === "timesheet" && <ProductManagerTimesheetView />}
      {activeTopTab === "project_time" && <ProductManagerProjectTimeOverview />}
    </div>
  )
}

export default function ProductManagerMePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full h-96 flex items-center justify-center text-xs text-slate-400">
          Loading...
        </div>
      }
    >
      <ProductManagerMeContent />
    </Suspense>
  )
}
