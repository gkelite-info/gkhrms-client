"use client"

import { usePathname } from "next/navigation"
import { roleBasedNav } from "./RoleBasedLink"
import { RootState } from "../Redux/Store"
import { useSelector } from "react-redux"
import EmployeeSidebar from "./EmployeeSidebar"
import TeamLeadSidebar from "./TeamLeadSidebar"
import ManagerSidebar from "./ManagerSidebar"
import HrSidebar from "./HrSidebar"
import HrManagerSidebar from "./HrManagerSidebar"
import ProductManagerSidebar from "./ProductManagerSidebar"
import FinanceSidebar from "./FinanceSidebar"
import AccountantSidebar from "./AccountantSidebar"
import FinanceExecutiveSidebar from "./FinanceExecutiveSidebar"
import AccountantExecutiveSidebar from "./AccountantExecutiveSidebar"
import TechAdminSidebar from "./TechAdminSidebar"
import SuperAdminSidebar from "./SuperAdminSidebar"
import ChairmanSidebar from "./ChairmanSidebar"
import AsstManagerSidebar from "./AsstManagerSidebar"
import ReusableSidebar from "../reusableComponents/ReusableSidebar"
import { createStandardPortalNavItems } from "../src/components/navigation/standardPortalNav"

export default function Sidebar() {
  const pathname = usePathname()
  const { role } = useSelector((state: RootState) => state.auth)

  if (pathname?.startsWith("/superadmin")) {
    return <SuperAdminSidebar />
  }

  if (pathname?.startsWith("/chairman")) {
    return <ChairmanSidebar />
  }

  if (pathname?.startsWith("/asstmanager") || pathname?.startsWith("/assistantmanager")) {
    return <AsstManagerSidebar />
  }

  if (pathname?.startsWith("/techadmin")) {
    return <TechAdminSidebar />
  }

  if (pathname?.startsWith("/financeexecutive")) {
    return <FinanceExecutiveSidebar />
  }

  if (
    pathname?.startsWith("/financemanager") ||
    pathname?.startsWith("/financemanger") ||
    pathname?.startsWith("/finance")
  ) {
    return <FinanceSidebar />
  }

  if (pathname?.startsWith("/accountantexecutive")) {
    return <AccountantExecutiveSidebar />
  }

  if (
    pathname?.startsWith("/accountant") ||
    pathname?.startsWith("/accountantmanager")
  ) {
    return <AccountantSidebar />
  }

  if (pathname?.startsWith("/hrmanager")) {
    return <HrManagerSidebar />
  }

  if (pathname?.startsWith("/hr")) {
    return <HrSidebar />
  }

  if (pathname?.startsWith("/teamlead")) {
    return <TeamLeadSidebar />
  }

  if (pathname?.startsWith("/manager")) {
    return <ManagerSidebar />
  }

  if (pathname?.startsWith("/productmanager")) {
    return <ProductManagerSidebar />
  }

  if (pathname?.startsWith("/employee")) {
    return <EmployeeSidebar />
  }

  if (role === "HrManager") {
    return <HrManagerSidebar />
  }

  if (role === "Finance" || (role as string) === "FinanceManager") {
    return <FinanceSidebar />
  }

  if (
    role === "Accountant" ||
    (role as string) === "Accountant" ||
    role === "AccountantManager" ||
    (role as string) === "AccountantManager"
  ) {
    return <AccountantSidebar />
  }

  if (role === "FinanceExecutive" || (role as string) === "FinanceExecutive") {
    return <FinanceExecutiveSidebar />
  }

  if (role === "AccountantExecutive" || (role as string) === "AccountantExecutive") {
    return <AccountantExecutiveSidebar />
  }

  if (role === "TechAdmin" || (role as string) === "TechAdmin") {
    return <TechAdminSidebar />
  }

  if (role === "SuperAdmin" || (role as string) === "SuperAdmin") {
    return <SuperAdminSidebar />
  }

  if (role === "Chairman" || (role as string) === "Chairman") {
    return <ChairmanSidebar />
  }

  if (role === "AssistantManager" || (role as string) === "AssistantManager") {
    return <AsstManagerSidebar />
  }

  if (role === "Hr") {
    return <HrSidebar />
  }

  if (role === "TeamLead") {
    return <TeamLeadSidebar />
  }

  if (role === "Manager") {
    return <ManagerSidebar />
  }

  if (role === "ProductManager") {
    return <ProductManagerSidebar />
  }

  if (role === "Employee") {
    return <EmployeeSidebar />
  }

  const activeRole =
    pathname?.startsWith("/admin") || role === "Admin"
      ? "Admin"
      : role ?? "Employee"

  const navItems = pathname?.startsWith("/admin") || activeRole === "Admin"
    ? createStandardPortalNavItems("/admin")
    : roleBasedNav[activeRole] || []

  return (
    <ReusableSidebar
      items={navItems}
      brandRoleLabel={activeRole.toUpperCase()}
      toggleEventName="toggle-sidebar"
      closeEventName="close-sidebar"
    />
  )
}
