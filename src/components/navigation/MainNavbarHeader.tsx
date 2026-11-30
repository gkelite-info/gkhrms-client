"use client"

import { useState, useEffect } from "react"
import { Bell, MagnifyingGlass, Tray, List, Megaphone, SquaresFour } from "phosphor-react"
import NotificationCount from "../../../utils/notificationCount"
import NotificationModal from "../../../utils/notificationModel"
import InboxModal from "../../../utils/inboxModal"
import { usePathname, useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import { RootState } from "../../../Redux/Store"
import ReusableAvatar from "../../../reusableComponents/ReusableAvatar"
import EmployeeConnectDrawer from "../../../reusableComponents/social-media/EmployeeConnectDrawer"
import ProfileSettingsDrawer from "../../../reusableComponents/profile-settings/ProfileSettingsDrawer"

const getSidebarEvent = (path: string) => {
  if (path.startsWith("/superadmin")) return "toggle-superadmin-sidebar"
  if (path.startsWith("/chairman")) return "toggle-chairman-sidebar"
  if (path.startsWith("/asstmanager") || path.startsWith("/assistantmanager")) return "toggle-asstmanager-sidebar"
  if (path.startsWith("/techadmin")) return "toggle-techadmin-sidebar"
  if (path.startsWith("/accountantexecutive")) return "toggle-accountantexecutive-sidebar"
  if (path.startsWith("/financeexecutive")) return "toggle-financeexecutive-sidebar"
  if (path.startsWith("/accountant") || path.startsWith("/accountantmanager")) return "toggle-accountant-sidebar"
  if (path.startsWith("/finance") || path.startsWith("/financemanager") || path.startsWith("/financemanger")) return "toggle-finance-sidebar"
  if (path.startsWith("/hrmanager")) return "toggle-hrmanager-sidebar"
  if (path.startsWith("/manager")) return "toggle-manager-sidebar"
  if (path.startsWith("/hr")) return "toggle-hr-sidebar"
  if (path.startsWith("/teamlead")) return "toggle-teamlead-sidebar"
  return "toggle-employee-sidebar"
}

export default function MainNavbarHeader() {
  const router = useRouter()
  const pathname = usePathname()
  const [showModal, setShowModal] = useState(false)
  const [showIndex, setShowIndex] = useState(false)
  const [showSocialMedia, setShowSocialMedia] = useState(false)
  const [showProfileDrawer, setShowProfileDrawer] = useState(false)

  const { fullname, photoURL, role } = useSelector(
    (state: RootState) => state.auth
  )

  useEffect(() => {
    const handleToggle = () => setShowSocialMedia((prev) => !prev)
    window.addEventListener("toggle-social-media", handleToggle)
    return () => window.removeEventListener("toggle-social-media", handleToggle)
  }, [])

  const isEmployeeView = pathname?.startsWith("/employee") || role === "Employee"

  return (
    <>
      {isEmployeeView ? (
        <header className="w-full h-16 flex items-center justify-between bg-white border-b border-gray-100 select-none px-4 sm:px-6 gap-4 sticky top-0 z-20 shrink-0">
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("toggle-employee-sidebar"))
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
                placeholder="Search employees, teams, requests, etc..."
                className="text-[#323232] font-medium placeholder:text-[#4B5563] text-xs focus:outline-none w-full bg-transparent"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 sm:gap-4 shrink-0">
            <div className="relative flex items-center justify-center">
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell size={20} weight="bold" />
              </button>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF4F81] ring-2 ring-white" />
            </div>

            <div className="h-6 w-px bg-slate-200 hidden sm:block" />

            <div
              onClick={() => setShowProfileDrawer(true)}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="hidden sm:flex flex-col text-right leading-tight">
                <span className="text-xs font-bold text-gray-900 group-hover:text-[#5B50EC] transition-colors">
                  {fullname || "Eleanor Vance"}
                </span>
                <span className="text-[10px] font-semibold text-gray-400">
                  {role || "Employee"}
                </span>
              </div>
              <div className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-gray-200 group-hover:ring-2 group-hover:ring-[#5B50EC]/30 transition-all">
                <img
                  src={photoURL || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80"}
                  alt={fullname || "Eleanor Vance"}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>
      ) : (
        <header className="w-full h-[70px] flex items-center justify-between bg-white border-b border-gray-100 select-none px-2 sm:px-4 gap-2">
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <div className="w-[80px] sm:w-[108px] h-[70px] flex items-center justify-center border-r border-gray-100 pr-2 sm:pr-3">
              <img
                src="/images/gkLogoblack.png"
                alt="GK HRMS"
                className="w-full max-w-[85px] object-contain"
              />
            </div>

            {["/teamlead", "/manager", "/hr", "/employee", "/finance", "/financemanager", "/financemanger", "/financeexecutive", "/hrmanager", "/accountant", "/accountantmanager", "/accountantexecutive", "/techadmin", "/chairman", "/asstmanager", "/assistantmanager", "/superadmin"].some((p) => pathname?.startsWith(p)) && (
              <button
                type="button"
                onClick={() => {
                  window.dispatchEvent(new CustomEvent(getSidebarEvent(pathname || "")))
                }}
                className="lg:hidden p-2 rounded-xl text-gray-700 hover:bg-gray-100 cursor-pointer flex items-center justify-center transition-colors"
                aria-label="Toggle navigation menu"
              >
                <List size={20} weight="bold" />
              </button>
            )}
          </div>

          <div className="hidden md:flex flex-1 items-center justify-center px-4 max-w-[500px]">
            <div className="flex items-center bg-[#C5C1FF] gap-3 h-[40px] w-full rounded-full px-3.5">
              <MagnifyingGlass
                size={18}
                weight="bold"
                className="text-[#323232] cursor-pointer flex-shrink-0"
              />
              <input
                placeholder="Search employees, Payroll, Leave, Performance"
                className="text-[#323232] font-medium placeholder:text-[#4B5563] text-xs focus:outline-none w-full bg-transparent"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowSocialMedia((prev) => !prev)}
              className={`p-1.5 rounded-xl transition-all cursor-pointer relative ${
                showSocialMedia || Boolean(pathname?.includes("/activity"))
                  ? "bg-[#EEF2FF] text-[#5B50EC] shadow-2xs border border-[#5B50EC]/30"
                  : "text-[#1E1D32] hover:bg-gray-100"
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
                onClick={() => setShowModal(true)}
                className="text-[#1E1D32] p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell size={20} weight="bold" />
              </button>
              <NotificationCount count={100} style="-top-1 -right-1" />
            </div>

            <div className="relative flex items-center justify-center">
              <button
                type="button"
                onClick={() => setShowIndex(true)}
                className="text-[#1E1D32] p-1.5 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Inbox"
              >
                <Tray size={20} weight="bold" />
              </button>
              <NotificationCount count={100} style="-top-1 -right-1" />
            </div>

            <ReusableAvatar
              src={photoURL || "/images/alexander.png"}
              name={fullname || "Alexander"}
              size={34}
              shape="circle"
              showBorder={true}
              borderColor="#E5E7EB"
              onClick={() => setShowProfileDrawer(true)}
              title={`${fullname || "Alexander"} - Profile & Settings`}
              className="hover:ring-2 hover:ring-[#8570EE] transition-all cursor-pointer"
            />
          </div>
        </header>
      )}

      <NotificationModal open={showModal} onClose={() => setShowModal(false)} />
      <InboxModal open={showIndex} onClose={() => setShowIndex(false)} />
      <EmployeeConnectDrawer isOpen={showSocialMedia} onClose={() => setShowSocialMedia(false)} />
      <ProfileSettingsDrawer isOpen={showProfileDrawer} onClose={() => setShowProfileDrawer(false)} onSignOut={() => router.push("/login")} />
    </>
  )
}
