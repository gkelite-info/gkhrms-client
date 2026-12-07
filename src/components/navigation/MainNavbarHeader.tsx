"use client"

import { usePathname } from "next/navigation"
import { useSelector } from "react-redux"
import { RootState } from "../../../Redux/Store"
import PortalHeader, { PortalHeaderProps } from "./PortalHeader"

const getPortalHeaderConfig = (
  pathname: string | null,
  role: string | null | undefined
): PortalHeaderProps => {
  const path = pathname || ""

  if (path.startsWith("/employee") || role === "Employee") {
    return {
      sidebarToggleEvent: "toggle-employee-sidebar",
      roleLabel: role || "Employee",
      defaultPhotoUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80",
      useUppercaseRole: false,
    }
  }

  if (path.startsWith("/superadmin")) {
    return {
      sidebarToggleEvent: "toggle-superadmin-sidebar",
      roleLabel: "SUPER ADMIN",
    }
  }

  if (path.startsWith("/techadmin")) {
    return {
      sidebarToggleEvent: "toggle-techadmin-sidebar",
      roleLabel: "TECH ADMIN",
    }
  }

  if (path.startsWith("/accountantexecutive")) {
    return {
      sidebarToggleEvent: "toggle-accountantexecutive-sidebar",
      roleLabel: "ACCOUNTANT EXECUTIVE",
    }
  }

  if (path.startsWith("/financeexecutive")) {
    return {
      sidebarToggleEvent: "toggle-financeexecutive-sidebar",
      roleLabel: "FINANCE EXECUTIVE",
    }
  }

  if (path.startsWith("/accountantmanager") || path.startsWith("/accountant")) {
    return {
      sidebarToggleEvent: "toggle-accountant-sidebar",
      roleLabel: "ACCOUNTANT MANAGER",
    }
  }

  if (
    path.startsWith("/financemanager") ||
    path.startsWith("/financemanger") ||
    path.startsWith("/finance")
  ) {
    return {
      sidebarToggleEvent: "toggle-finance-sidebar",
      roleLabel: "FINANCE MANAGER",
    }
  }

  if (path.startsWith("/hr")) {
    return {
      sidebarToggleEvent: "toggle-hr-sidebar",
      roleLabel: "HR",
    }
  }

  if (path.startsWith("/admin")) {
    return {
      sidebarToggleEvent: "toggle-sidebar",
      roleLabel: "ADMIN",
    }
  }

  return {
    sidebarToggleEvent: "toggle-sidebar",
    roleLabel: role ? role.toUpperCase() : "PORTAL",
  }
}

export default function MainNavbarHeader() {
  const pathname = usePathname()
  const { role } = useSelector((state: RootState) => state.auth)
  const config = getPortalHeaderConfig(pathname, role)

  return <PortalHeader {...config} />
}
