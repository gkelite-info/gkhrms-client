"use client"

import { UserPlus } from "phosphor-react"
import ReusableSidebar, {
  ReusableSidebarItem,
} from "../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../src/components/navigation/standardPortalNav"

const standardHrNavItems = createStandardPortalNavItems("/hr")

export const hrNavItems: ReusableSidebarItem[] = [
  standardHrNavItems[0],
  {
    label: "User Registration",
    href: "/hr/user-registration",
    icon: UserPlus,
  },
  ...standardHrNavItems.slice(1),
]

export default function HrSidebar() {
  const isHrItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/hr") {
      return currentPath === "/hr" || currentPath === "/"
    }
    if (item.href === "/hr/attendance") {
      return (
        currentPath === "/hr/attendance" ||
        currentPath.startsWith("/hr/attendance") ||
        currentPath.startsWith("/hr/attendance-leaves") ||
        currentPath.startsWith("/hr/member") ||
        currentPath.startsWith("/hr/apply-leave") ||
        currentPath.startsWith("/hr/request-wfh") ||
        currentPath.startsWith("/hr/requests") ||
        currentPath.startsWith("/hr/exception-history")
      )
    }
    if (item.href === "/hr/finance") {
      return (
        currentPath.startsWith("/hr/finance") ||
        currentPath.startsWith("/hr/payrole-compliance")
      )
    }
    if (item.href === "/hr/engage") {
      return (
        currentPath.startsWith("/hr/engage") ||
        currentPath.startsWith("/hr/engagement-culture")
      )
    }
    const baseHref = item.href.split("?")[0]
    return currentPath === baseHref || currentPath.startsWith(`${baseHref}/`)
  }

  return (
    <ReusableSidebar
      items={hrNavItems}
      brandRoleLabel="HR"
      toggleEventName="toggle-hr-sidebar"
      closeEventName="close-hr-sidebar"
      isItemActive={isHrItemActive}
    />
  )
}
