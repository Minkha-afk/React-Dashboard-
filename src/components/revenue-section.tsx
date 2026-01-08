"use client"

import { ChevronDown, Plus, Download, Share2, Star, ChevronRight, Users } from "lucide-react"

export function RevenueSection() {
  return (
    <div className="space-y-5">
      {/* Collaborators Row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button className="w-9 h-9 rounded-full border-2 border-dashed border-zinc-300 flex items-center justify-center hover:border-zinc-400 transition-colors">
            <Plus className="w-4 h-4 text-zinc-400" />
          </button>

          <div className="flex items-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center border-2 border-white">
              <span className="text-xs font-medium text-amber-800">AA</span>
            </div>
            <span className="text-xs font-medium text-zinc-700">Armin A.</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-orange-400 flex items-center justify-center border-2 border-white">
              <span className="text-xs font-medium text-white">EY</span>
            </div>
            <span className="text-xs font-medium text-zinc-700">Eren Y.</span>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center border-2 border-white">
              <span className="text-xs font-medium text-white">MA</span>
            </div>
            <span className="text-xs font-medium text-zinc-700">Mikasa A.</span>
          </div>

          <div className="w-9 h-9 rounded-full bg-zinc-900 flex items-center justify-center border-2 border-white">
            <div className="w-4 h-4 rounded-full border-2 border-white" />
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-zinc-100 rounded-lg border border-zinc-200">
            <Share2 className="w-4 h-4 text-zinc-600" />
          </button>
          <button className="p-2 hover:bg-zinc-100 rounded-lg">
            <Download className="w-4 h-4 text-zinc-600" />
          </button>
          <button className="p-2 hover:bg-zinc-100 rounded-lg">
            <Users className="w-4 h-4 text-zinc-600" />
          </button>
        </div>
      </div>

      {/* Title and Timeframe Row */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-light text-zinc-300">New report</h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="relative w-10 h-5 bg-zinc-900 rounded-full cursor-pointer">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full" />
            </div>
            <span className="text-sm font-medium text-zinc-700">Timeframe</span>
          </div>

          <button className="flex items-center gap-2 text-sm font-medium border border-zinc-200 rounded-lg px-3 py-1.5 bg-white hover:bg-zinc-50">
            <span>Sep 1 - Nov 30, 2023</span>
            <ChevronDown className="w-4 h-4 text-zinc-400" />
          </button>
        </div>
      </div>

      {/* Revenue Cards Grid */}
      <div className="grid grid-cols-[1.5fr_0.8fr_1fr_1fr] gap-4">
        {/* Main Revenue Section */}
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-zinc-900">Revenue</h2>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-bold text-zinc-900">$528,976</span>
            <span className="text-3xl font-light text-zinc-300">.82</span>
            <span className="ml-2 px-2 py-0.5 bg-green-100 text-green-700 rounded text-xs font-medium">5.79%</span>
            <span className="px-2 py-0.5 bg-[#e91e63] text-white rounded text-xs font-medium">$27,955.00</span>
          </div>
          <button className="text-xs text-zinc-500 flex items-center gap-1 hover:text-zinc-700">
            vs prov $501,647.23 Jun 1 - Aug 31, 2023
            <ChevronDown className="w-3 h-3" />
          </button>
        </div>

        {/* Top Sales Card */}
        <div className="bg-white rounded-xl p-4 border border-zinc-100">
          <div className="text-xs text-zinc-500 mb-2">Top sales</div>
          <div className="text-3xl font-bold text-zinc-900 mb-3">72</div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center">
                <span className="text-[8px] font-medium text-white">M</span>
              </div>
              <span className="text-xs font-medium text-zinc-700">Mikasa</span>
            </div>
            <ChevronRight className="w-4 h-4 text-zinc-400" />
          </div>
        </div>

     {/* Best Deal Card */}
<div className="bg-zinc-900 text-white rounded-xl p-4 shadow-sm">
  <div className="flex items-center justify-between mb-3">
    <span className="text-xs text-zinc-400">Best deal</span>
    <Star className="w-4 h-4 text-zinc-500" />
  </div>

  <div className="text-2xl font-semibold mb-3">
    $42,300
  </div>

  <div className="flex items-center justify-between">
    <span className="text-xs text-zinc-300">Roll Inc.</span>

    <div className="w-5 h-5 rounded-md bg-zinc-800 flex items-center justify-center">
      <span className="text-[10px] text-zinc-300 font-semibold">?</span>
    </div>
  </div>
</div>

        {/* Small Metric Cards Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 border border-zinc-100">
            <div className="text-xs text-zinc-500 mb-1">Deals</div>
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="px-1.5 py-0.5 bg-zinc-900 text-white rounded text-[10px] font-medium">1.6</span>
            </div>
            <div className="text-lg font-bold text-zinc-900">6</div>
          </div>

          <div className="bg-white rounded-xl p-3 border border-zinc-100">
            <div className="text-xs text-zinc-500 mb-1">Usige</div>
            <div className="mb-0.5">
              <span className="px-1.5 py-0.5 bg-pink-100 text-[#e91e63] rounded text-[10px] font-medium">0.6%</span>
            </div>
            <div className="text-xs text-zinc-500">↗ 79%</div>
          </div>

          <div className="bg-white rounded-xl p-3 border border-zinc-100 col-span-2">
            <div className="text-xs text-zinc-500 mb-1">Win rate</div>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-zinc-100 text-zinc-600 rounded text-[10px] font-medium">1.2%</span>
              <span className="text-xs text-zinc-500">↗ 12%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
