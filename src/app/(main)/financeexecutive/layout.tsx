"use client"

import Header from "../../../../Layouts/Header"
import FinanceExecutiveSidebar from "./components/FinanceExecutiveSidebar"

export default function FinanceExecutiveLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full h-[100vh] bg-gradient-to-b from-[#DEDCFA] to-[#F1F1FD] flex flex-row overflow-hidden">
      <FinanceExecutiveSidebar />
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 min-h-0 flex flex-col overflow-y-auto overflow-x-hidden scrollbar-hide">
          {children}
        </main>
      </div>
    </div>
  )
}

