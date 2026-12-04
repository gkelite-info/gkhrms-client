"use client"

import { usePathname } from "next/navigation"
import Header from "../../../Layouts/Header"
import Sidebar from "../../../Layouts/Sidebar"

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isSuperAdmin = pathname?.startsWith("/superadmin")
  const isHrManager = pathname?.startsWith("/hrmanager")
  const isFinance =
    pathname?.startsWith("/finance") ||
    pathname?.startsWith("/financemanager") ||
    pathname?.startsWith("/financemanger")
  const isFinanceExecutive = pathname?.startsWith("/financeexecutive")
  const isAccountant =
    pathname?.startsWith("/accountant") ||
    pathname?.startsWith("/accountantmanager")
  const isAccountantExecutive = pathname?.startsWith("/accountantexecutive")
  const isTechAdmin = pathname?.startsWith("/techadmin")
  const isChairman = pathname?.startsWith("/chairman")
  const isProductManager = pathname?.startsWith("/productmanager")
  const isManager = pathname?.startsWith("/manager")
  const isTeamLead = pathname?.startsWith("/teamlead")
  const isAsstManager =
    pathname?.startsWith("/asstmanager") ||
    pathname?.startsWith("/assistantmanager")

  if (
    isSuperAdmin ||
    isHrManager ||
    isFinance ||
    isFinanceExecutive ||
    isAccountant ||
    isAccountantExecutive ||
    isTechAdmin ||
    isChairman ||
    isProductManager ||
    isManager ||
    isTeamLead ||
    isAsstManager
  ) {
    return <div className="w-full h-screen overflow-hidden">{children}</div>
  }

  if (pathname?.startsWith("/employee")) {
    return (
      <div className="w-full h-[100vh] bg-gradient-to-b from-[#DEDCFA] to-[#F1F1FD] flex overflow-hidden">
        <Sidebar />
        <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden custom-scrollbar">
            {children}
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-[100vh] bg-gradient-to-b from-[#DEDCFA] to-[#F1F1FD] flex flex-col overflow-hidden">
      <Header />
      <div className="w-full flex-1 min-h-0 flex items-stretch overflow-hidden">
        <Sidebar />
        <main className="h-full flex-1 min-w-0 overflow-y-auto overflow-x-hidden custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  )
}
