import { Suspense } from "react"
import ProductManagerWorkHubView from "../../productmanager/workhub/ProductManagerWorkHubView"

export const metadata = {
  title: "Work Hub | Assistant Manager Portal | GK-HRMS",
  description:
    "Track and manage work assigned to you, projects, and team structures.",
}

export default function AsstManagerWorkHubPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen p-6 flex items-center justify-center">
          <div className="text-sm font-semibold text-gray-400 animate-pulse">
            Loading Work Hub...
          </div>
        </div>
      }
    >
      <ProductManagerWorkHubView portalRole="manager" />
    </Suspense>
  )
}
