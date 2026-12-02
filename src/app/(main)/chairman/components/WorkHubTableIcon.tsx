"use client"

import React from "react"

interface WorkHubTableIconProps {
  size?: number
  className?: string
  weight?: string
}

export function WorkHubTableIcon({
  size = 22,
  className = "",
}: WorkHubTableIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect
        x="3"
        y="4"
        width="18"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <line
        x1="3"
        y1="9.5"
        x2="21"
        y2="9.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <line
        x1="3"
        y1="14.5"
        x2="21"
        y2="14.5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <line
        x1="10.5"
        y1="9.5"
        x2="10.5"
        y2="20"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

export default WorkHubTableIcon
