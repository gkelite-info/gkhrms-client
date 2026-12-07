"use client"

import ReusableSidebar, {
  ReusableSidebarItem,
} from "../../../../../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../../../../components/navigation/standardPortalNav"

export const financeNavItems: ReusableSidebarItem[] =
  createStandardPortalNavItems("/financemanager")

export default function FinanceSidebar() {
  const isFinanceItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/financemanager") {
      return (
        currentPath === "/financemanager" ||
        currentPath === "/financemanger" ||
        currentPath === "/finance"
      )
    }
    if (item.href === "/financemanager/attendance") {
      return (
        currentPath.includes("/attendance") ||
        currentPath.includes("/apply-leave") ||
        currentPath.includes("/request-wfh") ||
        currentPath.includes("/requests") ||
        currentPath.includes("/exception-history") ||
        currentPath.includes("/member")
      )
    }
    const baseHref = item.href.split("?")[0]
    return currentPath === baseHref || currentPath.startsWith(`${baseHref}/`)
  }

  return (
    <ReusableSidebar
      items={financeNavItems}
      brandRoleLabel="FINANCE MANAGER"
      toggleEventName="toggle-finance-sidebar"
      closeEventName="close-finance-sidebar"
      isItemActive={isFinanceItemActive}
    />
  )
}
