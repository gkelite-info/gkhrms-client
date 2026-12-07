"use client"

import {
  SquaresFour,
  Buildings,
  CurrencyInr,
  Users,
} from "phosphor-react"
import ReusableSidebar, {
  ReusableSidebarItem,
} from "../../../reusableComponents/ReusableSidebar"

export const superAdminNavItems: ReusableSidebarItem[] = [
  { label: "Dashboard", href: "/superadmin", icon: SquaresFour, exact: true },
  { label: "Companies", href: "/superadmin/companies", icon: Buildings },
  { label: "Teams", href: "/superadmin/teams", icon: Users },
  { label: "Finance", href: "/superadmin/finance", icon: CurrencyInr },
]

export default function SuperAdminNavbar() {
  const isSuperAdminItemActive = (
    item: ReusableSidebarItem,
    currentPath: string
  ): boolean => {
    if (item.exact || item.href === "/superadmin") {
      return currentPath === "/superadmin"
    }
    return currentPath === item.href || currentPath.startsWith(`${item.href}/`)
  }

  return (
    <ReusableSidebar
      items={superAdminNavItems}
      brandRoleLabel="SUPER ADMIN"
      toggleEventName="toggle-superadmin-sidebar"
      closeEventName="close-superadmin-sidebar"
      isItemActive={isSuperAdminItemActive}
    />
  )
}
