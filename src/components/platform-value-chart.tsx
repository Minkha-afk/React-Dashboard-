"use client"

import { ChevronDown } from "lucide-react"

export function PlatformValueChart() {
  const barGroups = [
    {
      bars: [
        { h: 95, pink: false },
        { h: 65, pink: false },
        { h: 30, pink: true },
      ],
      value: "$9,280",
      valueColor: "bg-zinc-700",
      showValue: true,
      hasAvatars: true,
    },
    {
      bars: [
        { h: 85, pink: true },
        { h: 55, pink: true },
        { h: 20, pink: true },
      ],
      value: "$11,888",
      valueColor: "bg-[#e91e63]",
      showValue: true,
      hasAvatars: true,
    },
    {
      bars: [
        { h: 90, pink: true },
        { h: 20, pink: true },
        { h: 60, pink: true },
      ],
      value: "$8,089",
      valueColor: "bg-[#e91e63]",
      showValue: true,
      hasAvatars: true,
    },
    
  ]

  return (
    <div className="bg-white rounded-xl p-4 border border-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-pink-100 flex items-center justify-center">
            <svg className="w-4 h-4 text-[#e91e63]" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" />
            </svg>
          </div>
          <div>
            <div className="text-[10px] text-zinc-400">Platform value</div>
            <button className="text-xs font-medium text-zinc-900 flex items-center gap-0.5">
              Dribbble
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
        <div className="flex gap-1">
          <button className="px-3 py-1 bg-[#e91e63] text-white rounded-full text-[10px] font-medium">Revenue</button>
          <button className="px-3 py-1 bg-white border border-zinc-200 text-zinc-600 rounded-full text-[10px] font-medium hover:bg-zinc-50">
            Leads
          </button>
          <button className="px-3 py-1 bg-white border border-zinc-200 text-zinc-600 rounded-full text-[10px] font-medium hover:bg-zinc-50">
            W/L
          </button>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex gap-3">
        {/* Pink Info Card - Left side */}
        <div
          className="w-32 bg-[#e91e63] rounded-xl p-3 text-white relative overflow-hidden flex-shrink-0"
          style={{ minHeight: "160px" }}
        >
          {/* Vertical rotated text on left edge */}
          <div className="absolute left-1 top-0 bottom-0 flex items-center">
            <div
              className="text-[7px] opacity-40 whitespace-nowrap tracking-wider uppercase font-medium"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              Soemple aligind
            </div>
          </div>

          <div className="ml-4 relative z-10">
            <div className="text-[11px] opacity-90 mb-0.5">Deamano</div>
            <div className="text-xl font-bold mb-4">$76,552</div>

            <div className="space-y-3 text-[9px]">
              <div>
                <div className="opacity-70">Lost.me</div>
                <div className="font-semibold text-[10px]">3,72, 11,076</div>
              </div>
              <div>
                <div className="opacity-70">Spon fr.as</div>
                <div className="font-semibold text-[10px]">18/2, 81,979</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart Section - Right side */}
        <div className="flex-1 relative" style={{ minHeight: "160px" }}>
          {/* Y-axis labels on right */}
          <div className="absolute right-0 top-0 h-[120px] flex flex-col justify-between text-[8px] text-zinc-400 text-right pr-1">
            <span>$11,699</span>
            <span>90,999</span>
            <span>$5,230</span>
            <span>$3,556</span>
          </div>

          {/* Bar Chart Container */}
          <div className="flex items-end gap-1 h-[120px] pr-12">
            {barGroups.map((group, i) => (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                {/* Value label above bar group */}
                {group.showValue && (
                  <div className={`px-1.5 py-0.5 rounded text-[7px] font-medium text-white ${group.valueColor}`}>
                    {group.value}
                  </div>
                )}
                {/* Bar pair - make them wider */}
                <div className="flex items-end gap-1 w-full justify-center h-full">
                  {group.bars.map((bar, j) => (
                    <div
                      key={j}
                      className={`flex-1 rounded-t-sm transition-colors ${bar.pink ? "bg-[#e91e63] hover:bg-[#d81b60]" : "bg-zinc-300 hover:bg-zinc-400"}`}
                      style={{ height: `${bar.h}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Avatar dots row below bars */}
          <div className="flex gap-1.5 mt-2 pr-12">
            {barGroups.map((group, i) => (
              <div key={i} className="flex-1 flex gap-1">
                {group.bars.map((bar, j) => (
                  <div key={j} className="flex-1 flex justify-center">
                    {group.hasAvatars && (
                      <div className={`w-3 h-3 rounded-full ${
                        j === 0 ? 'bg-amber-300' : j === 1 ? 'bg-teal-400' : 'bg-orange-400'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* X-axis date labels */}
          <div className="flex gap-1.5 mt-1 text-[7px] text-zinc-400 pr-12">
            <div className="flex-1 text-center">9/v6</div>
            <div className="flex-1 text-center">9/v6</div>
            <div className="flex-1 text-center">9/v6</div>
            <div className="flex-1 text-center">M/15</div>
            <div className="flex-1 text-center"></div>
            <div className="flex-1 text-center"></div>
            <div className="flex-1 text-center"></div>
            <div className="flex-1 text-center"></div>
          </div>
        </div>
      </div>

      {/* Footer stats row */}
      <div className="flex items-center gap-2 text-[8px] text-zinc-400 mt-4 pt-3 border-t border-zinc-100 flex-wrap">
        <div className="flex items-center gap-1">
          <div className="w-2.5 h-2.5 bg-zinc-800 rounded-sm"></div>
          <span>$3,777</span>
        </div>
        <span className="text-zinc-400">Beats</span>
        <span className="text-zinc-400">↓ Rations</span>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          <span>Last week</span>
        </div>
        <div className="flex items-center gap-1">
          <svg className="w-3 h-3 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v8M8 12h8" />
          </svg>
          <span>86 %...</span>
        </div>
        <div className="px-1.5 py-0.5 bg-zinc-100 rounded text-zinc-600 font-medium">32</div>
        <span>33.96%</span>
        <div className="flex items-center gap-1 text-amber-500">
          <span>▲</span>
        </div>
        <span>28%</span>
        <ChevronDown className="w-2.5 h-2.5" />
      </div>
    </div>
  )
}
