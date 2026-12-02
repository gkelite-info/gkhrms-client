import { Suspense } from "react"
import ChairmanWorkHubView from "./components/ChairmanWorkHubView"

export const metadata = {
  title: "Work Hub | Chairman Portal | GK-HRMS",
  description:
    "AI-assisted project setup, requirements analysis, and work management.",
}

export default function ChairmanWorkHubPage() {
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
      <ChairmanWorkHubView />
    </Suspense>
  )
}
