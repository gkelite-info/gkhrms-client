"use client"

import React, { useEffect, Suspense, useCallback, useMemo } from "react"
import { useSearchParams, useRouter, usePathname } from "next/navigation"
import { TreeStructure, ChatCircleDots, VideoCamera } from "phosphor-react"
import EngageTreeChart from "./components/EngageTreeChart"
import EngageChatPanel, { initialContacts } from "./components/EngageChatPanel"
import EngageMeetingsView from "./components/EngageMeetingsView"
import EngageGroupChatView from "./components/EngageGroupChatView"
import EngageGroupConversationView from "./components/EngageGroupConversationView"
import EngageHiringView from "./components/EngageHiringView"
import HrEngageHiringView from "./components/HrEngageHiringView"
import EngageMyTeamView from "./components/EngageMyTeamView"
import ContactProfileModal, { ContactProfile } from "./components/ContactProfileModal"

function EngageContent() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const tab = searchParams?.get("tab")?.toLowerCase()
  const viewParam = searchParams?.get("view")?.toLowerCase()
  const chatParam = searchParams?.get("chat")
  const profileParam = searchParams?.get("profile")
  const groupParam = searchParams?.get("group")

  const isGroupActive = Boolean(groupParam)
  const isChatActive = Boolean(chatParam) || viewParam === "chat" || isGroupActive

  const activeProfileContact: ContactProfile | null = useMemo(() => {
    if (!profileParam) return null

    const found = initialContacts.find(
      (c) =>
        c.id.toLowerCase() === profileParam.toLowerCase() ||
        c.name.toLowerCase() === profileParam.toLowerCase().replace(/-/g, " ")
    )

    if (found) {
      return {
        id: found.id,
        name: found.name,
        avatar: found.avatar,
        role: found.role,
        employeeId: found.employeeId,
        email: found.email,
        phone: found.phone,
        reportingTo: found.reportingTo || "Rajiv Sharma",
        isOnline: found.isOnline,
      }
    }

    return {
      id: profileParam,
      name: "Alexander",
      role: "UIUX Designer",
      avatar: "/images/alexander.png",
      employeeId: "154356",
      email: "alexander@gmail.com",
      phone: "909890978",
      reportingTo: "Rajiv Sharma",
      isOnline: true,
    }
  }, [profileParam])

  const handleCloseProfileModal = useCallback(() => {
    const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
    params.delete("profile")
    const q = params.toString()
    router.push(`${pathname}${q ? `?${q}` : ""}`, { scroll: false })
  }, [searchParams, pathname, router])

  const mobileView = viewParam === "chat" || (!viewParam && Boolean(chatParam)) ? "chat" : "tree"

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
    const mainEl = document.querySelector("main")
    if (mainEl) {
      mainEl.scrollTop = 0
    }
  }, [tab])

  const setMobileView = useCallback(
    (view: "tree" | "chat") => {
      const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
      if (view === "tree") {
        params.delete("view")
      } else {
        params.set("view", "chat")
      }
      const query = params.toString()
      router.push(`${pathname}${query ? `?${query}` : ""}`, { scroll: false })
    },
    [searchParams, pathname, router]
  )

  if (tab === "meetings") {
    return <EngageMeetingsView />
  }

  if (isChatActive) {
    return (
      <div className="w-full h-full min-h-0 flex-1 px-3 py-3 sm:px-4 sm:pt-3 md:px-5 md:pt-3 pb-4 sm:pb-5 flex flex-col select-none overflow-hidden">
        <EngageGroupChatView />
        <ContactProfileModal
          contact={activeProfileContact}
          onClose={handleCloseProfileModal}
        />
      </div>
    )
  }

  const isHrHiring = Boolean(pathname?.startsWith("/hrmanager") && tab === "hiring")

  return (
    <div className="w-full h-full min-h-0 flex-1 px-3 py-3 sm:px-4 sm:pt-3 md:px-5 md:pt-3 pb-4 sm:pb-5 flex flex-col gap-2.5 sm:gap-3 select-none overflow-hidden">
      {!isHrHiring && (
        <div className="xl:hidden w-full bg-white rounded-xl p-1.5 flex items-center justify-between gap-2 shadow-xs border border-gray-100 shrink-0">
        <div className="flex items-center gap-1.5 flex-1">
          <button
            type="button"
            onClick={() => setMobileView("tree")}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              mobileView === "tree"
                ? "bg-[#8571EE] text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <TreeStructure size={15} weight="bold" />
            <span>Hierarchy Tree</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileView("chat")}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              mobileView === "chat"
                ? "bg-[#8571EE] text-white shadow-xs"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <ChatCircleDots size={15} weight="bold" />
            <span>Team Chat</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            const params = new URLSearchParams(searchParams ? Array.from(searchParams.entries()) : [])
            params.set("tab", "meetings")
            router.push(`${pathname}?${params.toString()}`)
          }}
          className="p-2 text-gray-600 hover:text-[#8571EE] hover:bg-purple-50 rounded-lg transition-colors cursor-pointer shrink-0"
          title="Meetings"
          aria-label="Meetings"
        >
          <VideoCamera size={18} weight="bold" />
        </button>
      </div>
      )}

      <div className="flex-1 min-h-0 flex flex-col xl:flex-row gap-3.5 sm:gap-4 items-stretch overflow-hidden">
        <div
          className={`flex-1 min-w-0 w-full flex flex-col gap-3 h-full min-h-0 ${
            mobileView === "chat" && !isChatActive && !isGroupActive ? "hidden xl:flex" : "flex"
          }`}
        >
          {isGroupActive ? (
            <EngageGroupConversationView groupName={groupParam || "Product Design Team"} />
          ) : isChatActive ? (
            <EngageGroupChatView />
          ) : tab === "hiring" ? (
            pathname?.startsWith("/hrmanager") ? (
              <HrEngageHiringView />
            ) : (
              <EngageHiringView />
            )
          ) : tab === "my-team" || tab === "team" ? (
            <EngageMyTeamView />
          ) : (
            <EngageTreeChart />
          )}
        </div>

        {!isGroupActive && !isHrHiring && (
          <div
            className={`w-full xl:w-[320px] 2xl:w-[340px] shrink-0 flex flex-col h-[520px] xl:h-full min-h-0 ${
              isChatActive || mobileView === "tree" ? "hidden xl:flex" : "flex"
            }`}
          >
            <EngageChatPanel />
          </div>
        )}
      </div>

      <ContactProfileModal
        contact={activeProfileContact}
        onClose={handleCloseProfileModal}
      />
    </div>
  )
}

export default function EmployeeEngagePage() {
  return (
    <Suspense fallback={<div className="w-full h-40 animate-pulse bg-white/40 rounded-2xl m-4" />}>
      <EngageContent />
    </Suspense>
  )
}
