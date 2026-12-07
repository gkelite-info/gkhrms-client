"use client"

import PortalHeader from "../../../../components/navigation/PortalHeader"

export default function ProductManagerHeader() {
  return (
    <PortalHeader
      sidebarToggleEvent="toggle-productmanager-sidebar"
      roleLabel="PRODUCT MANAGER"
    />
  )
}
