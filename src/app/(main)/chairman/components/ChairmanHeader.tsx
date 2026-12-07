"use client"

import PortalHeader from "../../../../components/navigation/PortalHeader"

export default function ChairmanHeader() {
  return (
    <PortalHeader
      sidebarToggleEvent="toggle-chairman-sidebar"
      roleLabel="CHAIRMAN"
    />
  )
}
