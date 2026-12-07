"use client"

import Header from "../../../../Layouts/Header"
import SuperAdminSidebar from "./components/SuperAdminSidebar"

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full h-[100vh] bg-[#F7F8FC] flex flex-row overflow-hidden">
      <SuperAdminSidebar />
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
          {children}
        </main>
      </div>
    </div>
  )
}
