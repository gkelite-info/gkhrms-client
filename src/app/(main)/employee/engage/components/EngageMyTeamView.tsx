"use client"

import React, { useState } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { MagnifyingGlass, UsersThree } from "phosphor-react"

export default function EngageMyTeamView() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState("")

  const navigateToTab = (tabName: string) => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    if (tabName === "organization") {
      params.delete("tab")
    } else {
      params.set("tab", tabName)
    }
    params.delete("chat")
    params.delete("view")
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ""}`, { scroll: false })
  }

  return (
    <div className="w-full flex flex-col gap-3 h-full min-h-0 select-none">
      <div className="w-full bg-white rounded-full px-3 py-2 sm:px-4 sm:py-2.5 shadow-xs border border-gray-100/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => navigateToTab("organization")}
            className="px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50"
          >
            Organization
          </button>
          <button
            type="button"
            className="px-5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer bg-[#5B50EC] text-white shadow-2xs"
          >
            My Team
          </button>
          <button
            type="button"
            onClick={() => navigateToTab("hiring")}
            className="px-5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer text-gray-700 hover:text-gray-900 hover:bg-gray-50"
          >
            Hiring
          </button>
        </div>

        <div className="flex items-center gap-2.5 px-3 py-1.5 flex-1 max-w-[380px] sm:border-l sm:border-gray-100">
          <MagnifyingGlass size={16} weight="bold" className="text-gray-400 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search People or teams in engage"
            className="w-full bg-transparent text-xs text-gray-800 placeholder:text-gray-400 font-medium focus:outline-none"
          />
        </div>
      </div>

      <div className="flex-1 w-full bg-white rounded-2xl sm:rounded-3xl border border-gray-100/60 shadow-xs flex flex-col items-center justify-center p-6 min-h-0">
        <div className="flex flex-col items-center justify-center gap-3 text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-50 text-[#5B50EC] flex items-center justify-center shadow-2xs">
            <UsersThree size={32} weight="bold" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] tracking-tight">
            My Team
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-sm">
            View your direct reports, team members, and collaborative projects in one place.
          </p>
        </div>
      </div>
    </div>
  )
}
