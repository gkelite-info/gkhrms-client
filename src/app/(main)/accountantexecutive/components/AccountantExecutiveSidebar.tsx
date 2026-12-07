"use client"

import ReusableSidebar, {
  ReusableSidebarItem,
} from "../../../../../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../../../../components/navigation/standardPortalNav"

export const accountantExecutiveNavItems: ReusableSidebarItem[] =
  createStandardPortalNavItems("/accountantexecutive")

export default function AccountantExecutiveSidebar() {
  const isAccountantExecutiveItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/accountantexecutive") {
      return currentPath === "/accountantexecutive"
    }
    if (item.href === "/accountantexecutive/attendance") {
      return (
        currentPath.startsWith("/accountantexecutive/attendance") ||
        currentPath.startsWith("/accountantexecutive/apply-leave") ||
        currentPath.startsWith("/accountantexecutive/apply-exception") ||
        currentPath.startsWith("/accountantexecutive/request-wfh") ||
        currentPath.startsWith("/accountantexecutive/requests") ||
        currentPath.startsWith("/accountantexecutive/exception-history") ||
        currentPath.startsWith("/accountantexecutive/member")
      )
    }
    const baseHref = item.href.split("?")[0]
    return currentPath === baseHref || currentPath.startsWith(`${baseHref}/`)
  }

  return (
    <ReusableSidebar
      items={accountantExecutiveNavItems}
      brandRoleLabel="ACCOUNTANT EXECUTIVE"
      toggleEventName="toggle-accountantexecutive-sidebar"
      closeEventName="close-accountantexecutive-sidebar"
      isItemActive={isAccountantExecutiveItemActive}
    />
  )
}
