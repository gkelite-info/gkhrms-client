"use client"

import PortalHeader from "../../../../components/navigation/PortalHeader"

export default function ManagerHeader() {
  return (
    <PortalHeader
      sidebarToggleEvent="toggle-manager-sidebar"
      roleLabel="MANAGER"
    />
  )
}
