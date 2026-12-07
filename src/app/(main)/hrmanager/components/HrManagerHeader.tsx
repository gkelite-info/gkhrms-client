"use client"

import React, { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import { MagnifyingGlass, Bell, List, SquaresFour, Megaphone } from "phosphor-react"
import EmployeeConnectDrawer from "../../../../../reusableComponents/social-media/EmployeeConnectDrawer"

export default function HrManagerHeader() {
  const pathname = usePathname()
  const [showSocialMedia, setShowSocialMedia] = useState(false)

  useEffect(() => {
    const handleToggle = () => setShowSocialMedia((prev) => !prev)
    window.addEventListener("toggle-social-media", handleToggle)
    return () => window.removeEventListener("toggle-social-media", handleToggle)
  }, [])

  return (
    <>
      <header className="w-full h-16 flex items-center justify-between bg-white border-b border-gray-100 select-none px-4 sm:px-6 gap-4 sticky top-0 z-20 shrink-0">
      <div className="flex items-center gap-2 lg:hidden shrink-0">
        <button
          type="button"
          onClick={() => {
            window.dispatchEvent(new CustomEvent("toggle-hrmanager-sidebar"))
          }}
          className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center justify-center transition-colors"
          aria-label="Toggle navigation menu"
        >
          <List size={22} weight="bold" />
        </button>
        <div className="flex items-center gap-1.5">
          <div className="w-7 h-7 rounded-lg bg-[#5B50EC] flex items-center justify-center text-white shadow-xs shrink-0">
            <SquaresFour size={16} weight="fill" />
          </div>
          <span className="text-xs font-extrabold text-[#111827] whitespace-nowrap">
            GK-HRMS
          </span>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-start pl-0 sm:pl-2">
        <div className="flex items-center bg-[#C5C1FF] gap-3 h-[40px] w-full max-w-[520px] rounded-full px-4">
          <MagnifyingGlass
            size={18}
            weight="bold"
            className="text-[#323232] cursor-pointer shrink-0"
          />
          <input
            type="text"
            placeholder="Search employees, teams, requests, etc..."
            className="text-[#323232] font-medium placeholder:text-[#4B5563] text-xs focus:outline-none w-full bg-transparent"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 sm:gap-4 shrink-0">
        <button
          type="button"
          onClick={() => setShowSocialMedia((prev) => !prev)}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            showSocialMedia || Boolean(pathname?.includes("/activity"))
              ? "bg-[#EEF2FF] text-[#5B50EC]"
              : "text-gray-600 hover:bg-gray-100"
          }`}
          aria-label="Employee Connect Feed"
          title="Employee Connect Feed"
        >
          <Megaphone
            size={20}
            weight={showSocialMedia || Boolean(pathname?.includes("/activity")) ? "fill" : "bold"}
          />
        </button>

        <div className="relative flex items-center justify-center">
          <button
            type="button"
            className="text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
            aria-label="Notifications"
          >
            <Bell size={20} weight="bold" />
          </button>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF4F81] ring-2 ring-white" />
        </div>

        <div className="h-6 w-px bg-slate-200 hidden sm:block" />

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex flex-col text-right leading-tight">
            <span className="text-xs font-bold text-gray-900">
              Eleanor Vance
            </span>
            <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              HR MANAGER
            </span>
          </div>
          <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-gray-200">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"
              alt="Eleanor Vance"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
    <EmployeeConnectDrawer
      isOpen={showSocialMedia}
      onClose={() => setShowSocialMedia(false)}
    />
    </>
  )
}
