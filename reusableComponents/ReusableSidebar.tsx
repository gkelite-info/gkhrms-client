"use client"

import { useState, useEffect, useCallback, type ComponentType } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { SquaresFour, X } from "phosphor-react"

export interface ReusableSidebarItem {
  label: string
  href: string
  icon: ComponentType<{
    size?: number
    weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone"
    className?: string
  }>
  exact?: boolean
  badge?: string | number
  onClick?: () => void
}

export interface ReusableSidebarProps {
  items: ReusableSidebarItem[]
  brandRoleLabel?: string
  toggleEventName?: string
  closeEventName?: string
  desktopWidthClass?: string
  drawerWidthClass?: string
  activeColorClass?: string
  inactiveColorClass?: string
  footerText?: string
  menuTitle?: string
  isItemActive?: (item: ReusableSidebarItem, pathname: string) => boolean
  className?: string
}

export default function ReusableSidebar({
  items,
  brandRoleLabel,
  toggleEventName,
  closeEventName,
  desktopWidthClass = "w-[155px] min-w-[155px] max-w-[155px] shrink-0",
  drawerWidthClass = "w-[170px]",
  activeColorClass = "bg-[#5B50EC] text-white shadow-md shadow-[#5B50EC]/30",
  inactiveColorClass = "bg-[#EBECEF] hover:bg-[#E2E4E8] text-[#2D3748]",
  footerText = "Powered by GK Elite",
  menuTitle = "Menu",
  isItemActive,
  className = "",
}: ReusableSidebarProps) {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const handleClose = useCallback(() => setDrawerOpen(false), [])

  useEffect(() => {
    const handleToggle = () => setDrawerOpen((prev) => !prev)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false)
    }

    if (toggleEventName) window.addEventListener(toggleEventName, handleToggle)
    window.addEventListener("toggle-sidebar", handleToggle)
    if (closeEventName) window.addEventListener(closeEventName, handleClose)
    window.addEventListener("close-sidebar", handleClose)
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      if (toggleEventName) window.removeEventListener(toggleEventName, handleToggle)
      window.removeEventListener("toggle-sidebar", handleToggle)
      if (closeEventName) window.removeEventListener(closeEventName, handleClose)
      window.removeEventListener("close-sidebar", handleClose)
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [toggleEventName, closeEventName, handleClose])

  const checkIsActive = (item: ReusableSidebarItem): boolean => {
    if (!pathname) return false
    if (isItemActive) return isItemActive(item, pathname)
    if (item.exact) return pathname === item.href
    if (
      item.href === "/" ||
      item.href === "/employee" ||
      item.href === "/teamlead" ||
      item.href === "/manager" ||
      item.href === "/hr" ||
      item.href === "/admin"
    ) {
      return pathname === item.href
    }
    return pathname === item.href || pathname.startsWith(`${item.href}/`)
  }

  const isCardLayout = Boolean(brandRoleLabel)

  const renderNavList = () => (
    <nav className={`flex flex-col ${isCardLayout ? "gap-2.5" : "gap-1.5"} w-full`}>
      {items.map((item) => {
        const Icon = item.icon
        const isActive = checkIsActive(item)

        if (isCardLayout) {
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                if (item.onClick) item.onClick()
                setDrawerOpen(false)
              }}
              className={`relative flex flex-col items-center justify-center text-center py-2 px-1.5 min-h-[68px] rounded-2xl transition-all duration-150 select-none ${
                isActive ? activeColorClass : inactiveColorClass
              }`}
            >
              <Icon size={22} weight="regular" className="shrink-0" />
              <span className="text-[11px] font-semibold mt-1 leading-tight break-words text-center">
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 text-[9px] rounded-full bg-indigo-100 text-[#5B50EC] font-bold">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => {
              if (item.onClick) item.onClick()
              setDrawerOpen(false)
            }}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 w-full min-w-0 ${
              isActive
                ? "bg-[#5B50EC] text-white shadow-sm ring-1 ring-[#5B50EC]/30"
                : "text-[#4B5563] hover:text-[#5B50EC] hover:bg-[#F3F2FD]"
            }`}
          >
            <Icon
              size={19}
              weight={isActive ? "fill" : "bold"}
              className="shrink-0"
            />
            <span className="flex-1 min-w-0 text-xs font-semibold leading-snug break-words whitespace-normal text-left">
              {item.label}
            </span>
            {item.badge !== undefined && (
              <span className="ml-auto px-2 py-0.5 text-[10px] rounded-full bg-indigo-100 text-[#5B50EC] font-bold shrink-0">
                {item.badge}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <>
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
              className={`lg:hidden fixed top-0 left-0 bottom-0 z-50 ${
                isCardLayout ? "w-[170px]" : drawerWidthClass
              } bg-white py-5 shadow-2xl flex flex-col justify-between border-r border-gray-100`}
            >
              <div className="flex flex-col gap-4 flex-1 min-h-0">
                {isCardLayout ? (
                  <div className="flex items-center justify-between px-3 pb-2 border-b border-gray-100 shrink-0">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <div className="w-9 h-9 rounded-xl bg-[#5B50EC] text-white flex items-center justify-center shrink-0">
                        <SquaresFour size={19} weight="bold" />
                      </div>
                      <div className="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                        <h3 className="text-xs font-bold text-gray-900 leading-tight whitespace-nowrap">
                          GK-HRMS
                        </h3>
                        <p className="text-[9px] font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
                          {brandRoleLabel}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="p-1 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer shrink-0"
                      aria-label="Close menu"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between pb-3 px-5 border-b border-gray-100 shrink-0">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                      {menuTitle}
                    </span>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 cursor-pointer"
                      aria-label="Close menu"
                    >
                      <X size={18} weight="bold" />
                    </button>
                  </div>
                )}

                <div className="flex-1 overflow-y-auto custom-scrollbar sidebar-scrollbar px-3 min-h-0">
                  {renderNavList()}
                </div>
              </div>

              {!isCardLayout && (
                <div className="pt-4 px-4 text-center shrink-0">
                  <span className="text-[10px] font-semibold text-[#8C8EA6] tracking-wide">
                    {footerText}
                  </span>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <aside
        className={`hidden lg:flex ${
          isCardLayout
            ? "w-[155px] min-w-[155px] max-w-[155px] py-4 shadow-2xs"
            : `${desktopWidthClass} py-3.5`
        } bg-white h-full border-r border-gray-100 flex-col justify-between select-none shrink-0 ${className}`}
      >
        {isCardLayout && (
          <div className="flex items-center gap-2.5 pb-4 px-4 shrink-0">
            <div className="w-10 h-10 rounded-2xl bg-[#5B50EC] text-white flex items-center justify-center shrink-0 shadow-md shadow-[#5B50EC]/20">
              <SquaresFour size={21} weight="bold" />
            </div>
            <div className="min-w-0 flex-1 overflow-x-auto scrollbar-none [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              <h2 className="text-[13px] font-bold text-gray-900 leading-tight tracking-tight whitespace-nowrap">
                GK-HRMS
              </h2>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mt-0.5 whitespace-nowrap">
                {brandRoleLabel}
              </p>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto custom-scrollbar sidebar-scrollbar px-3 flex flex-col pt-1 min-h-0">
          {renderNavList()}
        </div>

        {!isCardLayout && (
          <div className="pt-3 pb-1 px-3 text-center shrink-0">
            <span className="text-[10px] font-semibold text-[#8C8EA6] tracking-wide">
              {footerText}
            </span>
          </div>
        )}
      </aside>
    </>
  )
}
