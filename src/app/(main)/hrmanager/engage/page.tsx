import { Suspense } from "react"
import EmployeeEngagePage from "../../employee/engage/page"

export const metadata = {
  title: "Engage | GK-HRMS",
}

export default function HrManagerEngagePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full h-40 animate-pulse bg-white/40 rounded-2xl m-4" />
      }
    >
      <EmployeeEngagePage />
    </Suspense>
  )
}
