import React, { Suspense } from "react"
import HrManagerWorkHubView from "../../hrmanager/work-hub/components/HrManagerWorkHubView"

export const metadata = {
  title: "Work Hub | GK-HRMS",
}

export default function HrWorkHubPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full p-6 text-xs text-gray-500">
          Loading Work Hub...
        </div>
      }
    >
      <HrManagerWorkHubView />
    </Suspense>
  )
}
