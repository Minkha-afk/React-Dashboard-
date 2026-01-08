"use client"

import type React from "react"

import { useState } from "react"
import {
  Star,
  Clock,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Settings,
  Hash,
  Link2,
  Home,
  LayoutGrid,
  Calendar,
  Sparkles,
  Tag,
} from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({
    shared: true,
    reports: true,
    sharewithme: true,
    myreports: true,
  })

  const toggleMenu = (key: string) => {
    setExpandedMenus((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="flex h-screen">
      {/* Icon Rail - Far left */}
      <div className="w-14 bg-white border-r border-zinc-100 flex flex-col items-center py-4 gap-2">
        {/* Logo */}
        <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center mb-4">
          <div className="w-5 h-5 rounded-full border-2 border-white" />
        </div>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-zinc-100">
          <Home className="w-5 h-5" />
        </button>

        <button className="w-10 h-10 rounded-xl bg-[#e91e63] flex items-center justify-center text-white">
          <LayoutGrid className="w-5 h-5" />
        </button>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-zinc-100">
          <Calendar className="w-5 h-5" />
        </button>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-zinc-100">
          <Hash className="w-5 h-5" />
        </button>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-zinc-100">
          <Link2 className="w-5 h-5" />
        </button>

        <div className="flex-1" />

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-zinc-100 relative">
          <MessageCircle className="w-5 h-5" />
          <div className="absolute top-2 right-2 w-2 h-2 bg-[#e91e63] rounded-full" />
        </button>

        <button className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-400 hover:bg-zinc-100">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Main Sidebar */}
      <aside className="w-52 bg-white border-r border-zinc-100 flex flex-col">
        <div className="p-4 flex items-center gap-2">
          <span className="font-semibold text-sm text-zinc-900">Codename.com</span>
          <ChevronDown className="w-4 h-4 text-zinc-400" />
        </div>

        <nav className="flex-1 overflow-y-auto px-3 space-y-0.5">
          <NavItem icon={Star} label="Starred" />
          <NavItem icon={Clock} label="Recent" />
          <div className="text-sm text-zinc-700 px-3 py-2">Sales list</div>
          <div className="text-sm text-zinc-700 px-3 py-2">Goals</div>
          <div className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-700">
            <span>Dashboard</span>
            <Sparkles className="w-4 h-4 text-zinc-400" />
          </div>

          <div className="pt-3">
            <div className="px-3 py-1.5 text-xs font-medium text-zinc-500">Codename</div>
            <button
              onClick={() => toggleMenu("shared")}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg"
            >
              <span>Shared with me</span>
              {expandedMenus["shared"] ? (
                <ChevronDown className="w-3 h-3 ml-auto text-zinc-400" />
              ) : (
                <ChevronRight className="w-3 h-3 ml-auto text-zinc-400" />
              )}
            </button>

            {expandedMenus["shared"] && (
              <div className="ml-3 space-y-0.5">
                <SubNavItem label="Cargo2go" />
                <SubNavItem label="Cloudo8r" badge="2" />
                <SubNavItem label="Infoniti" />
                <SubNavItem label="Syllables" />
                <SubNavItem label="x-Da" />
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              onClick={() => toggleMenu("reports")}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg"
            >
              <span className="font-medium">Reports</span>
              <span className="ml-auto flex items-center gap-1">
                <span className="px-1.5 py-0.5 text-[10px] bg-[#e91e63] text-white rounded">✦</span>
              </span>
            </button>

            {expandedMenus["reports"] && (
              <div className="ml-3 space-y-0.5">
                <button
                  onClick={() => toggleMenu("sharewithme")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg"
                >
                  <span>Share with me</span>
                  {expandedMenus["sharewithme"] ? (
                    <ChevronDown className="w-3 h-3 ml-auto text-zinc-400" />
                  ) : (
                    <ChevronRight className="w-3 h-3 ml-auto text-zinc-400" />
                  )}
                </button>

                {expandedMenus["sharewithme"] && (
                  <div className="ml-3 space-y-0.5">
                    <SubNavItem label="Deals by user" indent />
                    <SubNavItem label="Deal directory" indent />
                  </div>
                )}

                <button
                  onClick={() => toggleMenu("myreports")}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg"
                >
                  <span>My reports</span>
                  {expandedMenus["myreports"] ? (
                    <ChevronDown className="w-3 h-3 ml-auto text-zinc-400" />
                  ) : (
                    <ChevronRight className="w-3 h-3 ml-auto text-zinc-400" />
                  )}
                </button>

                {expandedMenus["myreports"] && (
                  <div className="ml-3 space-y-0.5">
                    <SubNavItem label="Emails received" indent />
                    <SubNavItem label="Emails clicked" indent />
                    <SubNavItem label="New report" active indent />
                    <SubNavItem label="Analytics" badge="2" indent />
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="pt-4">
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 rounded-lg">
              <Tag className="w-4 h-4" />
              <span>Manage folders</span>
            </button>
          </div>
        </nav>
      </aside>
    </div>
  )
}

function NavItem({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50">
      <Icon className="w-4 h-4 text-zinc-400" />
      <span>{label}</span>
    </button>
  )
}

function SubNavItem({
  label,
  badge,
  active = false,
  indent = false,
}: {
  label: string
  badge?: string
  active?: boolean
  indent?: boolean
}) {
  return (
    <button
      className={cn(
        "w-full flex items-center justify-between px-3 py-1.5 text-sm rounded-lg transition-colors",
        active ? "text-[#e91e63] font-medium" : "text-zinc-600 hover:bg-zinc-50",
        indent && "pl-3",
      )}
    >
      <span>{label}</span>
      {badge && <span className="px-1.5 py-0.5 text-[10px] bg-[#e91e63] text-white rounded-full">{badge}</span>}
    </button>
  )
}
