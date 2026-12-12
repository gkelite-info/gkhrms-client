"use client"

import { usePathname } from "next/navigation"
import ChairmanSidebar from "./components/ChairmanSidebar"
import ChairmanHeader from "./components/ChairmanHeader"

export default function ChairmanLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  if (pathname?.startsWith("/chairman/company-setup")) {
    return <>{children}</>
  }

  return (
    <div className="w-full h-[100vh] bg-gradient-to-b from-[#DEDCFA] to-[#F1F1FD] flex flex-row overflow-hidden">
      <ChairmanSidebar />
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        <ChairmanHeader />
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide">
          {children}
        </main>
      </div>
    </div>
  )
}
