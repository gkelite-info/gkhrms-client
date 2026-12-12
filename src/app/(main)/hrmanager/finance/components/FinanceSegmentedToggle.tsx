"use client"

import React from "react"

export interface SegmentedToggleOption<T extends string> {
  id: T
  label: string
  icon?: React.ComponentType<{ className?: string }>
}

export interface FinanceSegmentedToggleProps<T extends string> {
  options: SegmentedToggleOption<T>[]
  activeId: T
  onChange: (id: T) => void
  className?: string
}

export default function FinanceSegmentedToggle<T extends string>({
  options,
  activeId,
  onChange,
  className = "",
}: FinanceSegmentedToggleProps<T>) {
  return (
    <div
      className={`inline-flex w-full sm:w-auto items-center bg-white rounded-xl p-1 shadow-2xs border border-[#EAE7F5] ${className}`}
    >
      <div className="flex items-center gap-1 w-full sm:w-auto">
        {options.map((option) => {
          const isActive = option.id === activeId
          const Icon = option.icon
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={`flex-1 sm:flex-initial sm:min-w-[140px] py-2 px-4 sm:px-6 rounded-lg text-xs sm:text-sm transition-all cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap ${
                isActive
                  ? "bg-[#5B50EC] text-white font-semibold shadow-xs"
                  : "text-[#3D3850] hover:text-[#5B50EC] hover:bg-[#FAF9FD] font-medium"
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
              <span>{option.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

