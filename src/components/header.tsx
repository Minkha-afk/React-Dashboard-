"use client"

import { Search, Menu, Plus } from "lucide-react"

export function Header() {
  return (
    <header className="bg-linear-to-br from-[#faf9f7] via-[#fef6f8] to-[#fce7f3] px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder='Try searching "insights"'
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#e91e63]/20 focus:border-[#e91e63]"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-zinc-100 rounded-lg">
            <Menu className="w-5 h-5 text-zinc-600" />
          </button>

          <div className="w-9 h-9 rounded-full bg-linear-to-br from-yellow-300 via-orange-400 to-orange-500" />

          <button className="w-9 h-9 bg-[#e91e63] hover:bg-[#d81b60] text-white rounded-full flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
