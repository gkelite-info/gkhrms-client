"use client"

import React from "react"
import { Users, CalendarBlank, Flag, User } from "phosphor-react"
import { TeamMemberAssignment } from "./types"

interface ProjectOverviewCardProps {
  teamMembers: TeamMemberAssignment[]
  startDate: string
  endDate: string
  priority: string
  teamSize: number | string
}

export default function ProjectOverviewCard({
  teamMembers,
  startDate,
  endDate,
  priority,
  teamSize,
}: ProjectOverviewCardProps) {
  const pmMembers = teamMembers.filter((m) =>
    m.role.toLowerCase().includes("manager")
  )
  const displayPmCount = pmMembers.length > 0 ? pmMembers.length : 3

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-2xs space-y-6 lg:sticky lg:top-6">
      <div>
        <h3 className="text-base font-bold text-gray-900 tracking-tight">
          Project Overview
        </h3>
        <p className="text-xs text-gray-400 mt-1">
          A quick summary of the key details you&apos;ve added.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/70 border border-gray-100/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Users size={18} weight="bold" />
            </div>
            <span className="text-xs font-semibold text-gray-700">
              Selected PMs
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-gray-900">
              {displayPmCount}
            </span>
            <div className="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                alt="Priya Shah"
                className="w-6 h-6 rounded-full object-cover ring-2 ring-white"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
                alt="Arjun Rao"
                className="w-6 h-6 rounded-full object-cover ring-2 ring-white"
              />
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80"
                alt="Ravi Kumar"
                className="w-6 h-6 rounded-full object-cover ring-2 ring-white"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/70 border border-gray-100/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <CalendarBlank size={18} weight="bold" />
            </div>
            <span className="text-xs font-semibold text-gray-700">
              Duration
            </span>
          </div>
          <span className="text-xs font-semibold text-gray-800">
            {startDate} – {endDate}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/70 border border-gray-100/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <Flag size={18} weight="bold" />
            </div>
            <span className="text-xs font-semibold text-gray-700">
              Priority
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 border border-orange-200 text-orange-600">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
            {priority}
          </span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-2xl bg-gray-50/70 border border-gray-100/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EDE9FE] text-[#5B50EC] flex items-center justify-center shrink-0">
              <User size={18} weight="bold" />
            </div>
            <span className="text-xs font-semibold text-gray-700">
              Expected Team Size
            </span>
          </div>
          <span className="text-sm font-bold text-gray-900">
            {teamSize}
          </span>
        </div>
      </div>
    </div>
  )
}
