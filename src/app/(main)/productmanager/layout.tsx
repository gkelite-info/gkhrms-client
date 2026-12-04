"use client"

import ProductManagerSidebar from "./components/ProductManagerSidebar"
import ProductManagerHeader from "./components/ProductManagerHeader"

export default function ProductManagerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full h-[100vh] bg-gradient-to-b from-[#DEDCFA] to-[#F1F1FD] flex flex-row overflow-hidden">
      <ProductManagerSidebar />
      <div className="flex-1 h-full flex flex-col min-w-0 overflow-hidden">
        <ProductManagerHeader />
        <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scrollbar-hide">
          {children}
        </main>
      </div>
    </div>
  )
}
