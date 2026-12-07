"use client"

import { usePathname } from "next/navigation"
import HrManagerSidebar from "./components/HrManagerSidebar"
import HrManagerHeader from "./components/HrManagerHeader"

export default function HrManagerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isUserManagement =
    pathname === "/hrmanager/user-management" ||
    pathname.startsWith("/hrmanager/user-management/")

  return (
    <div className="w-full h-[100vh] bg-gradient-to-b from-[#DEDCFA] to-[#F1F1FD] flex flex-row overflow-hidden">
      <HrManagerSidebar />
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        <HrManagerHeader />
        <main
          className={
            isUserManagement
              ? "flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide px-4 sm:px-8 py-6 space-y-5"
              : "flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide"
          }
        >
          {children}
        </main>
      </div>
    </div>
  )
}
