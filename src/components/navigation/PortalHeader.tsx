"use client"

import { useState, useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import {
  Bell,
  List,
  MagnifyingGlass,
  Megaphone,
  SquaresFour,
  Tray,
} from "phosphor-react"
import { RootState } from "../../../Redux/Store"
import NotificationModal from "../../../utils/notificationModel"
import InboxModal from "../../../utils/inboxModal"
import EmployeeConnectDrawer from "../../../reusableComponents/social-media/EmployeeConnectDrawer"
import ProfileSettingsDrawer from "../../../reusableComponents/profile-settings/ProfileSettingsDrawer"

export interface PortalHeaderProps {
  sidebarToggleEvent: string
  roleLabel: string
  defaultName?: string
  defaultPhotoUrl?: string
  searchPlaceholder?: string
  useUppercaseRole?: boolean
}

const DEFAULT_AVATAR_URL =
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80"

export default function PortalHeader({
  sidebarToggleEvent,
  roleLabel,
  defaultName = "Eleanor Vance",
  defaultPhotoUrl = DEFAULT_AVATAR_URL,
  searchPlaceholder = "Search employees, teams, requests, etc...",
  useUppercaseRole = true,
}: PortalHeaderProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showInbox, setShowInbox] = useState(false)
  const [showSocialMedia, setShowSocialMedia] = useState(false)
  const [showProfileDrawer, setShowProfileDrawer] = useState(false)

  const { fullname, photoURL } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    const handleToggle = () => setShowSocialMedia((prev) => !prev)
    window.addEventListener("toggle-social-media", handleToggle)
    return () => window.removeEventListener("toggle-social-media", handleToggle)
  }, [])

  const displayName = fullname || defaultName
  const displayPhoto = photoURL || defaultPhotoUrl
  const isSocialActive = showSocialMedia || Boolean(pathname?.includes("/activity"))

  return (
    <>
      <header className="w-full h-16 flex items-center justify-between bg-white border-b border-gray-100 select-none px-2.5 sm:px-6 gap-1.5 sm:gap-4 sticky top-0 z-20 shrink-0">
        <div className="flex items-center gap-1.5 sm:gap-2 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => {
              window.dispatchEvent(new CustomEvent(sidebarToggleEvent))
            }}
            className="p-1.5 rounded-lg text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center justify-center transition-colors"
            aria-label="Toggle navigation menu"
          >
            <List size={20} weight="bold" />
          </button>
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-lg bg-[#5B50EC] flex items-center justify-center text-white shadow-xs shrink-0">
              <SquaresFour size={16} weight="fill" />
            </div>
            <span className="text-[11px] sm:text-xs font-extrabold text-[#111827] whitespace-nowrap">
              GK-HRMS
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-start pl-0 sm:pl-2 min-w-0">
          <div className="hidden sm:flex items-center bg-[#C5C1FF] gap-3 h-[40px] w-full max-w-[520px] rounded-full px-4">
            <MagnifyingGlass
              size={18}
              weight="bold"
              className="text-[#323232] cursor-pointer shrink-0"
            />
            <input
              type="text"
              placeholder={searchPlaceholder}
              className="text-[#323232] font-medium placeholder:text-[#4B5563] text-xs focus:outline-none w-full bg-transparent"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-0.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setShowSocialMedia((prev) => !prev)}
            className={`p-1.5 sm:p-2 rounded-full transition-colors cursor-pointer ${
              isSocialActive
                ? "bg-[#EEF2FF] text-[#5B50EC]"
                : "text-gray-600 hover:bg-gray-100"
            }`}
            aria-label="Employee Connect Feed"
            title="Employee Connect Feed"
          >
            <Megaphone size={19} weight={isSocialActive ? "fill" : "bold"} />
          </button>

          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={() => setShowNotifications(true)}
              className="text-gray-600 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell size={19} weight="bold" />
            </button>
            <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 rounded-full bg-[#FF4F81] ring-2 ring-white pointer-events-none" />
          </div>

          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={() => setShowInbox(true)}
              className="text-gray-600 p-1.5 sm:p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Inbox"
              title="Inbox"
            >
              <Tray size={19} weight="bold" />
            </button>
            <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 w-2 h-2 rounded-full bg-[#FF4F81] ring-2 ring-white pointer-events-none" />
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          <button
            type="button"
            onClick={() => setShowProfileDrawer(true)}
            title={`${displayName} - Profile & Settings`}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group text-left pl-1 sm:pl-0"
          >
            <div className="hidden sm:flex flex-col text-right leading-tight">
              <span className="text-xs font-bold text-gray-900 group-hover:text-[#5B50EC] transition-colors">
                {displayName}
              </span>
              <span
                className={`text-[10px] font-semibold text-gray-400 ${
                  useUppercaseRole ? "uppercase tracking-wider" : ""
                }`}
              >
                {roleLabel}
              </span>
            </div>
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden ring-1 ring-gray-200 group-hover:ring-2 group-hover:ring-[#5B50EC]/30 transition-all shrink-0">
              <img
                src={displayPhoto}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            </div>
          </button>
        </div>
      </header>

      <NotificationModal
        open={showNotifications}
        onClose={() => setShowNotifications(false)}
      />
      <InboxModal open={showInbox} onClose={() => setShowInbox(false)} />
      <EmployeeConnectDrawer
        isOpen={showSocialMedia}
        onClose={() => setShowSocialMedia(false)}
      />
      <ProfileSettingsDrawer
        isOpen={showProfileDrawer}
        onClose={() => setShowProfileDrawer(false)}
        onSignOut={() => router.push("/login")}
      />
    </>
  )
}
