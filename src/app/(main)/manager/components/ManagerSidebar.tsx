"use client"

import React, { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  SquaresFour,
  House,
  UserCircle,
  CheckCircle,
  ChatTeardropText,
  CurrencyCircleDollar,
  Laptop,
  Folder,
  ChartBar,
  X,
} from "phosphor-react"
import { WorkHubTableIcon } from "../../chairman/components/WorkHubTableIcon"

export interface ManagerSidebarItem {
  label: string
  href: string
  icon: React.ComponentType<{
    size?: number
    weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone"
    className?: string
  }>
  exact?: boolean
}

export const managerSidebarItems: ManagerSidebarItem[] = [
  { label: "Home", href: "/manager", icon: House, exact: true },
  { label: "Me", href: "/manager/me", icon: UserCircle },
  { label: "Attendance", href: "/manager/attendance", icon: CheckCircle },
  { label: "Engage", href: "/manager/engage", icon: ChatTeardropText },
  {
    label: "Finance & Payroll",
    href: "/manager/finance",
    icon: CurrencyCircleDollar,
  },
  {
    label: "Work Hub",
    href: "/manager/work-hub?tab=work-management",
    icon: WorkHubTableIcon,
  },
  { label: "Meetings", href: "/manager/meetings", icon: Laptop },
  { label: "Drive", href: "/manager/drive", icon: Folder },
  { label: "Performance", href: "/manager/performance", icon: ChartBar },
]

export default function ManagerSidebar() {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleClose = useCallback(() => setDrawerOpen(false), [])

  useEffect(() => {
    const handleToggle = () => setDrawerOpen((prev) => !prev)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false)
    }

    window.addEventListener("toggle-manager-sidebar", handleToggle)
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("toggle-manager-sidebar", handleToggle)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  const isItemActive = (item: ManagerSidebarItem): boolean => {
    if (!pathname) return false
    if (item.href.startsWith("/manager/work-hub")) {
      return pathname.startsWith("/manager/work-hub")
    }
    if (item.href === "/manager/attendance") {
      return (
        pathname.startsWith("/manager/attendance") ||
        pathname.startsWith("/manager/my-team") ||
        pathname.startsWith("/manager/activity") ||
        pathname.startsWith("/manager/apply-leave") ||
        pathname.startsWith("/manager/apply-exception") ||
        pathname.startsWith("/manager/request-wfh") ||
        pathname.startsWith("/manager/pending-approvals") ||
        pathname.startsWith("/manager/member") ||
        pathname.startsWith("/manager/details") ||
        pathname.startsWith("/manager/reports") ||
        pathname.startsWith("/manager/inbox")
      )
    }
    if (item.href === "/manager/engage") {
      return (
        pathname.startsWith("/manager/engage") ||
        pathname.startsWith("/manager/org-engage")
      )
    }
    if (item.href === "/manager/finance") {
      return pathname.startsWith("/manager/finance")
    }
    if (item.exact || item.href === "/manager") {
      return pathname === "/manager" || pathname === "/manager/dashboard"
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`)
  }

  const renderNavList = () => (
    <div className="flex flex-col gap-2.5 w-full">
      {managerSidebarItems.map((item) => {
        const Icon = item.icon
        const isActive = isItemActive(item)

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setDrawerOpen(false)}
            className={`flex flex-col items-center justify-center text-center py-2 px-1.5 min-h-[68px] rounded-2xl transition-all duration-150 select-none ${
              isActive
                ? "bg-[#5B50EC] text-white shadow-md shadow-[#5B50EC]/30"
                : "bg-[#EBECEF] hover:bg-[#E2E4E8] text-[#2D3748]"
            }`}
          >
            <Icon size={22} weight="regular" className="shrink-0" />
            <span className="text-[11px] font-semibold mt-1 leading-tight break-words text-center">
              {item.label}
            </span>
          </Link>
        )
      })}
    </div>
  )

  return (
    <>
      {drawerOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            onClick={handleClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-2xs cursor-pointer"
          />
          <aside className="relative w-[170px] bg-white h-full z-10 flex flex-col justify-between py-5 shadow-2xl border-r border-gray-100">
            <div className="flex flex-col gap-4 flex-1 min-h-0">
              <div className="flex items-center justify-between px-3 pb-2 border-b border-gray-100">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-xl bg-[#5B50EC] text-white flex items-center justify-center shrink-0">
                    <SquaresFour size={19} weight="bold" />
                  </div>
                  <div className="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                    <h3 className="text-xs font-bold text-gray-900 leading-tight whitespace-nowrap">
                      GK-HRMS
                    </h3>
                    <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                      MANAGER
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1 rounded-lg text-gray-500 hover:bg-gray-100"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto custom-scrollbar px-3 min-h-0">
                {renderNavList()}
              </div>
            </div>
          </aside>
        </div>
      )}

      <aside className="hidden lg:flex w-[155px] min-w-[155px] max-w-[155px] bg-white h-full border-r border-gray-100 py-4 flex-col justify-between select-none shrink-0 shadow-2xs">
        <div className="flex-1 overflow-y-auto custom-scrollbar sidebar-scrollbar px-3 flex flex-col min-h-0">
          <div className="flex items-center gap-2.5 pb-4 px-1">
            <div className="w-10 h-10 rounded-2xl bg-[#5B50EC] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#5B50EC]/20">
              <SquaresFour size={21} weight="bold" />
            </div>
            <div className="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <h2 className="text-[13px] font-bold text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                GK-HRMS
              </h2>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5 whitespace-nowrap">
                MANAGER
              </p>
            </div>
          </div>

          <div className="pt-1 flex-1">{renderNavList()}</div>
        </div>
      </aside>
    </>
  )
}
