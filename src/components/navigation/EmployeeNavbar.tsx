"use client"

import React, { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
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
  User,
  X,
} from "phosphor-react"
import { ReusableSidebarItem } from "../../../reusableComponents/ReusableSidebar"
import { WorkHubTableIcon } from "../../app/(main)/chairman/components/WorkHubTableIcon"

export const employeeNavItems: ReusableSidebarItem[] = [
  { label: "Home", href: "/employee", icon: House, exact: true },
  { label: "Me", href: "/employee/me", icon: UserCircle },
  { label: "Attendance", href: "/employee/attendance", icon: CheckCircle },
  { label: "Engage", href: "/employee/engage", icon: ChatTeardropText },
  {
    label: "Finance & Payroll",
    href: "/employee/finance",
    icon: CurrencyCircleDollar,
  },
  {
    label: "Work Hub",
    href: "/employee/work-hub?tab=work-management",
    icon: WorkHubTableIcon,
  },
  { label: "Meetings", href: "/employee/engage?tab=meetings", icon: Laptop },
  { label: "Drive", href: "/employee/engage?tab=drive", icon: Folder },
  { label: "Performance", href: "/employee/performance", icon: ChartBar },
  { label: "Profile", href: "/employee/profile", icon: User },
]

export interface EmployeeNavbarProps {
  className?: string
}

export default function EmployeeNavbar({ className = "" }: EmployeeNavbarProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleClose = useCallback(() => setDrawerOpen(false), [])

  useEffect(() => {
    const handleToggle = () => setDrawerOpen((prev) => !prev)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false)
    }

    window.addEventListener("toggle-employee-sidebar", handleToggle)
    window.addEventListener("toggle-sidebar", handleToggle)
    window.addEventListener("close-employee-sidebar", handleClose)
    window.addEventListener("close-sidebar", handleClose)
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("toggle-employee-sidebar", handleToggle)
      window.removeEventListener("toggle-sidebar", handleToggle)
      window.removeEventListener("close-employee-sidebar", handleClose)
      window.removeEventListener("close-sidebar", handleClose)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [handleClose])

  const checkIsActive = (item: ReusableSidebarItem): boolean => {
    if (!pathname) return false

    const tab = searchParams?.get("tab")?.toLowerCase()

    if (item.label === "Meetings") {
      return pathname.startsWith("/employee/engage") && tab === "meetings"
    }
    if (item.label === "Drive") {
      return pathname.startsWith("/employee/engage") && tab === "drive"
    }

    if (item.label === "Engage") {
      if (tab === "meetings" || tab === "drive") {
        return false
      }
      return (
        pathname.startsWith("/employee/engage") ||
        pathname.startsWith("/employee/org") ||
        pathname.startsWith("/employee/myteam")
      )
    }

    if (item.href === "/employee/attendance") {
      return (
        pathname.startsWith("/employee/attendance") ||
        pathname.startsWith("/employee/apply-leave") ||
        pathname.startsWith("/employee/request-wfh") ||
        pathname.startsWith("/employee/requests") ||
        pathname.startsWith("/employee/exception-history") ||
        pathname.startsWith("/employee/member")
      )
    }

    if (item.href === "/employee/finance") {
      return (
        pathname.startsWith("/employee/finance") ||
        pathname.startsWith("/employee/expenses")
      )
    }

    if (item.exact) {
      return pathname === item.href
    }

    return pathname === item.href || pathname.startsWith(`${item.href}/`)
  }

  const renderNavButtons = (onItemClick?: () => void) => (
    <nav className="flex flex-col gap-2.5 w-full">
      {employeeNavItems.map((item) => {
        const Icon = item.icon
        const isActive = checkIsActive(item)

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={() => {
              if (item.onClick) item.onClick()
              if (onItemClick) onItemClick()
            }}
            className={`w-full min-h-[68px] py-2 px-1.5 rounded-2xl flex flex-col items-center justify-center gap-1 text-center transition-all duration-150 ${
              isActive
                ? "bg-[#5B50EC] text-white shadow-md shadow-[#5B50EC]/30"
                : "bg-[#EBECEF] hover:bg-[#E2E4E8] text-[#2D3748]"
            }`}
          >
            <Icon
              size={22}
              weight="regular"
              className={isActive ? "text-white shrink-0" : "text-[#2D3748] shrink-0"}
            />
            <span
              className={`text-[11px] font-semibold leading-tight break-words text-center px-0.5 ${
                isActive ? "text-white" : "text-[#2D3748]"
              }`}
            >
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )

  return (
    <>
      <aside
        className={`hidden lg:flex w-[155px] min-w-[155px] max-w-[155px] h-full flex-col justify-between py-4 bg-white border-r border-gray-100 select-none shrink-0 shadow-2xs ${className}`}
      >
        <div className="flex-1 overflow-y-auto custom-scrollbar sidebar-scrollbar px-3 flex flex-col min-h-0">
          <div className="flex items-center gap-2.5 pb-4 px-1 shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-[#5B50EC] flex items-center justify-center text-white shadow-md shadow-[#5B50EC]/20 shrink-0">
              <SquaresFour size={21} weight="bold" />
            </div>
            <div className="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <span className="block text-[13px] font-bold text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                GK-HRMS
              </span>
              <span className="block text-[10px] font-semibold text-slate-400 tracking-wider uppercase mt-0.5 whitespace-nowrap">
                EMPLOYEE
              </span>
            </div>
          </div>

          <div className="pt-1 flex-1">
            {renderNavButtons()}
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              className="lg:hidden fixed inset-0 bg-black/40 z-40 backdrop-blur-xs cursor-pointer"
            />

            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="lg:hidden fixed top-0 left-0 bottom-0 z-50 w-[170px] bg-white py-4 px-2.5 shadow-2xl flex flex-col justify-between overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              <div className="flex flex-col gap-3 flex-1 min-h-0">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-1.5">
                    <div className="w-7 h-7 rounded-lg bg-[#5B50EC] flex items-center justify-center text-white shadow-xs shrink-0">
                      <SquaresFour size={18} weight="fill" />
                    </div>
                    <span className="text-xs font-bold text-[#111827]">
                      GK-HRMS
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="p-1 rounded-lg text-slate-600 hover:bg-gray-100 transition-colors cursor-pointer"
                    aria-label="Close menu"
                  >
                    <X size={18} weight="bold" />
                  </button>
                </div>
                {renderNavButtons(handleClose)}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
