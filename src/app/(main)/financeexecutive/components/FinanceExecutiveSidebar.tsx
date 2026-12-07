"use client"

import ReusableSidebar, {
  ReusableSidebarItem,
} from "../../../../../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../../../../components/navigation/standardPortalNav"

export const financeExecutiveNavItems: ReusableSidebarItem[] =
  createStandardPortalNavItems("/financeexecutive")

export default function FinanceExecutiveSidebar() {
  const isFinanceExecutiveItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/financeexecutive") {
      return currentPath === "/financeexecutive"
    }
    if (item.href === "/financeexecutive/attendance") {
      return (
        currentPath.startsWith("/financeexecutive/attendance") ||
        currentPath.startsWith("/financeexecutive/apply-leave") ||
        currentPath.startsWith("/financeexecutive/apply-exception") ||
        currentPath.startsWith("/financeexecutive/request-wfh") ||
        currentPath.startsWith("/financeexecutive/requests") ||
        currentPath.startsWith("/financeexecutive/exception-history") ||
        currentPath.startsWith("/financeexecutive/member")
      )
    }
    const baseHref = item.href.split("?")[0]
    return currentPath === baseHref || currentPath.startsWith(`${baseHref}/`)
  }

  return (
    <ReusableSidebar
      items={financeExecutiveNavItems}
      brandRoleLabel="FINANCE EXECUTIVE"
      toggleEventName="toggle-financeexecutive-sidebar"
      closeEventName="close-financeexecutive-sidebar"
      isItemActive={isFinanceExecutiveItemActive}
    />
  )
}
