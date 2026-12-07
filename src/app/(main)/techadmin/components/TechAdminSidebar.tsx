"use client"

import ReusableSidebar, {
  ReusableSidebarItem,
} from "../../../../../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../../../../components/navigation/standardPortalNav"

export const techAdminNavItems: ReusableSidebarItem[] =
  createStandardPortalNavItems("/techadmin")

export default function TechAdminSidebar() {
  const isTechAdminItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/techadmin") {
      return currentPath === "/techadmin"
    }
    if (item.href === "/techadmin/attendance") {
      return (
        currentPath.startsWith("/techadmin/attendance") ||
        currentPath.startsWith("/techadmin/apply-leave") ||
        currentPath.startsWith("/techadmin/apply-exception") ||
        currentPath.startsWith("/techadmin/request-wfh") ||
        currentPath.startsWith("/techadmin/requests") ||
        currentPath.startsWith("/techadmin/exception-history") ||
        currentPath.startsWith("/techadmin/member")
      )
    }
    const baseHref = item.href.split("?")[0]
    return currentPath === baseHref || currentPath.startsWith(`${baseHref}/`)
  }

  return (
    <ReusableSidebar
      items={techAdminNavItems}
      brandRoleLabel="TECH ADMIN"
      toggleEventName="toggle-techadmin-sidebar"
      closeEventName="close-techadmin-sidebar"
      isItemActive={isTechAdminItemActive}
    />
  )
}
