"use client"

import ReusableSidebar, {
  ReusableSidebarItem,
} from "../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../src/components/navigation/standardPortalNav"

export const accountantNavItems: ReusableSidebarItem[] =
  createStandardPortalNavItems("/accountantmanager")

export default function AccountantSidebar() {
  const isAccountantItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/accountantmanager") {
      return currentPath === "/accountantmanager" || currentPath === "/accountant"
    }
    if (item.href === "/accountantmanager/attendance") {
      return (
        currentPath.includes("/attendance") ||
        currentPath.includes("/apply-leave") ||
        currentPath.includes("/request-wfh") ||
        currentPath.includes("/apply-exception") ||
        currentPath.includes("/requests") ||
        currentPath.includes("/exception-history") ||
        currentPath.includes("/member")
      )
    }
    if (item.href === "/accountantmanager/finance") {
      return (
        currentPath.startsWith("/accountantmanager/finance") ||
        currentPath.startsWith("/accountantmanager/expenses") ||
        currentPath.startsWith("/accountantmanager/payments") ||
        currentPath.startsWith("/accountantmanager/reimbursements") ||
        currentPath.startsWith("/accountantmanager/reports") ||
        currentPath.startsWith("/accountantmanager/transactions")
      )
    }
    const baseHref = item.href.split("?")[0]
    return currentPath === baseHref || currentPath.startsWith(`${baseHref}/`)
  }

  return (
    <ReusableSidebar
      items={accountantNavItems}
      brandRoleLabel="ACCOUNTANT MANAGER"
      toggleEventName="toggle-accountant-sidebar"
      closeEventName="close-accountant-sidebar"
      isItemActive={isAccountantItemActive}
    />
  )
}
