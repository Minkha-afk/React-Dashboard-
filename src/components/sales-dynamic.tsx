"use client"

import { Maximize2 } from "lucide-react"

export function SalesDynamic() {
  return (
    <div className="bg-white rounded-xl p-4 border border-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold text-zinc-900">Sales dynamic</span>
        <Maximize2 className="w-4 h-4 text-zinc-400" />
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between text-[9px] text-zinc-400 mb-2 px-2">
        <span>W 1</span>
        <span>W 4</span>
        <span>W 5</span>
        <span>V17</span>
        <span>W 9</span>
        <span>W 10</span>
      </div>

      {/* Line Chart */}
      <div className="relative h-24 mb-3">
        <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
          {/* Green line (bottom) - flat with slight rise */}
          <path d="M 0,82 C 50,82 100,80 150,78 S 250,75 300,72 S 350,68 400,65" fill="none" stroke="#22c55e" strokeWidth="2" />

          {/* Gray line (middle) */}
          <path d="M 0,72 C 50,72 100,70 150,68 S 250,65 300,60 S 350,55 400,50" fill="none" stroke="#d4d4d8" strokeWidth="2" />

          {/* Pink/red line (rising) */}
          <path d="M 0,65 C 50,62 100,55 150,48 S 250,38 300,32 S 350,28 400,25" fill="none" stroke="#f87171" strokeWidth="2" />

          {/* Yellow line (top - steeper rise) */}
          <path d="M 0,55 C 50,50 100,42 150,35 S 250,25 300,20 S 350,15 400,12" fill="none" stroke="#fbbf24" strokeWidth="2" />

          {/* Data point badges */}
          {/* Green triangle badge with "A" - on green line */}
          <g transform="translate(150, 78)">
            <polygon points="0,-10 8,5 -8,5" fill="#22c55e" />
            <text x="0" y="0" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">A</text>
          </g>

          {/* Gray circle badge - on gray line */}
          <g transform="translate(300, 60)">
            <circle r="8" fill="#d4d4d8" />
            <text x="0" y="3" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">0</text>
          </g>

          {/* Pink triangle badge - on pink line */}
          <g transform="translate(330, 30)">
            <polygon points="0,-10 8,5 -8,5" fill="#ec4899" />
            <text x="0" y="0" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">3</text>
          </g>

          {/* Red circle badge - on yellow line at end */}
          <g transform="translate(385, 12)">
            <circle r="8" fill="#ef4444" />
            <text x="0" y="3" textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">2</text>
          </g>
        </svg>
      </div>

      {/* User row at bottom */}
      <div className="border-t border-zinc-100 pt-3">
        <div className="grid grid-cols-[1.5fr_1fr_0.8fr_0.6fr_0.6fr_0.6fr] gap-2 items-center">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-orange-400 flex items-center justify-center">
              <span className="text-[9px] font-medium text-white">EY</span>
            </div>
            <span className="text-xs font-medium text-zinc-900">Eren Y.</span>
          </div>
          <span className="text-xs font-semibold text-zinc-900">$117,115</span>
          <div className="flex items-center gap-1">
            <span className="px-1.5 py-0.5 bg-zinc-900 text-white rounded-full text-[9px] font-medium">22</span>
            <span className="text-xs text-zinc-600">96</span>
          </div>
          <span className="text-xs text-zinc-600">0.99</span>
          <span className="text-xs text-zinc-600">55%</span>
          <div className="flex items-center gap-1">
            <span className="px-1.5 py-0.5 bg-zinc-200 text-zinc-600 rounded-full text-[9px] font-medium">?</span>
            <span className="text-xs text-zinc-600">12</span>
          </div>
        </div>
      </div>
    </div>
  )
}
