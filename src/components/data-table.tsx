"use client"

import { X, Flame } from "lucide-react"

const tableData = [
  {
    name: "Armin A.",
    initials: "AA",
    bgColor: "bg-amber-100",
    textColor: "text-amber-800",
    revenue: "$209,833",
    sales: "11",
    leads: "119",
    kr: "0.94",
    wl: "31%",
    wlBadge: "13",
    other: "22",
  },
  {
    name: "Mikasa A.",
    initials: "MA",
    bgColor: "bg-teal-500",
    textColor: "text-white",
    revenue: "$156,841",
    sales: "48",
    leads: "126",
    kr: "0.99",
    wl: "30%",
    wlBadge: "00",
    wlBadgePink: true,
    other: "29",
    hasDelete: true,
  },
]

export function DataTable() {
  return (
    <div className="bg-white rounded-xl p-4 border border-zinc-100">
      {/* Table Header */}
      <div className="grid grid-cols-[1.4fr_1fr_1fr_0.6fr_0.8fr] gap-2 text-[10px] text-zinc-400 mb-2 px-1">
        <div>Sales</div>
        <div>Revenue</div>
        <div>Leads</div>
        <div>KR</div>
        <div>W/L</div>
      </div>

      {/* Table Rows */}
      <div className="space-y-1 mb-4">
        {tableData.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-[1.4fr_1fr_1fr_0.6fr_0.8fr] gap-2 items-center py-2 px-1 hover:bg-zinc-50 rounded-lg"
          >
            {/* Name with avatar */}
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full ${row.bgColor} flex items-center justify-center flex-shrink-0`}>
                <span className={`text-[9px] font-medium ${row.textColor}`}>{row.initials}</span>
              </div>
              <span className="text-xs font-medium text-zinc-900">{row.name}</span>
            </div>

            {/* Revenue */}
            <div className="text-xs font-semibold text-zinc-900">{row.revenue}</div>

            {/* Leads with badge */}
            <div className="flex items-center gap-1">
              <span className="px-2 py-0.5 bg-zinc-900 text-white rounded text-[9px] font-medium">{row.sales}</span>
              <span className="text-xs text-zinc-600">{row.leads}</span>
            </div>

            {/* KR */}
            <div className="text-xs text-zinc-600">{row.kr}</div>

            {/* W/L with badge and delete */}
            <div className="flex items-center gap-1">
              <span className="text-xs text-zinc-600">{row.wl}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${row.wlBadgePink ? "bg-[#e91e63] text-white" : "bg-zinc-900 text-white"}`}
              >
                {row.wlBadge}
              </span>
              <span className="text-xs text-zinc-600">{row.other}</span>
              {row.hasDelete && (
                <button className="w-5 h-5 rounded-full bg-[#e91e63] text-white flex items-center justify-center hover:bg-[#d81b60] ml-1">
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Tags */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <span className="px-2.5 py-1 bg-zinc-100 rounded-full text-[10px] font-medium text-zinc-700 flex items-center gap-1">
          Top sales <Flame className="w-3 h-3 text-orange-500" />
        </span>
        <span className="px-2.5 py-1 bg-zinc-100 rounded-full text-[10px] font-medium text-zinc-700 flex items-center gap-1">
          Sales streak <Flame className="w-3 h-3 text-orange-500" />
        </span>
        <span className="px-2.5 py-1 bg-zinc-100 rounded-full text-[10px] font-medium text-zinc-700 flex items-center gap-1">
          Top review <Flame className="w-3 h-3 text-orange-500" />
        </span>
      </div>

      {/* Work with platforms section */}
      <div className="border-t border-zinc-100 pt-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-zinc-900">Work with platforms</span>
          <div className="flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 bg-green-500 text-white rounded text-[10px] font-medium">+5</span>
            <span className="px-2 py-0.5 bg-[#e91e63] text-white rounded text-[10px] font-medium">$116,461</span>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Left side - Dribbble checkbox and large percentage */}
          <div className="flex-1">
            {/* Dribbble checkbox */}
            <div className="flex items-center gap-2 mb-4">
              <input type="checkbox" defaultChecked className="w-3.5 h-3.5 rounded border-zinc-300 accent-pink-500" />
              <svg className="w-4 h-4 text-[#ea4c89]" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" />
              </svg>
              <span className="text-xs text-zinc-700">Dribbble</span>
            </div>

            {/* Large percentage display */}
            <div className="mt-4">
              <span className="text-4xl font-bold text-zinc-900">45.3%</span>
              <span className="text-xl font-light text-zinc-300 ml-2">$71,048</span>
            </div>
          </div>

          {/* Right side - Stacked platform cards */}
          <div className="flex-1 space-y-2">
            <div className="border border-zinc-200 rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-3 h-3 rounded border-zinc-300 accent-pink-500" />
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <defs>
                      <linearGradient id="ig-card" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FFDC80" />
                        <stop offset="50%" stopColor="#F56040" />
                        <stop offset="100%" stopColor="#833AB4" />
                      </linearGradient>
                    </defs>
                    <circle cx="12" cy="12" r="10" fill="url(#ig-card)" />
                  </svg>
                  <span className="text-xs text-zinc-700">Instagram</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-500">26.1%</span>
                  <span className="text-[10px] text-zinc-400">$34,0%</span>
                </div>
              </div>
              {/* Instagram sub-row */}
              <div className="flex items-center justify-between pl-6 mt-1">
                <span className="text-sm font-semibold text-zinc-700">28.1%</span>
                <span className="text-sm text-zinc-400">$44,527</span>
              </div>
            </div>

            <div className="border border-zinc-200 rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked className="w-3 h-3 rounded border-zinc-300 accent-pink-500" />
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  <span className="text-xs text-zinc-700">Google</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-zinc-900 text-white rounded text-[9px] font-medium">8.5%</span>
                  <span className="text-[10px] text-zinc-400">$39,088</span>
                </div>
              </div>
            </div>

            <div className="border border-zinc-200 rounded-lg p-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input type="checkbox" className="w-3 h-3 rounded border-zinc-300 accent-pink-500" />
                  <div className="w-4 h-4 rounded bg-zinc-200"></div>
                  <span className="text-xs text-zinc-500">Other</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-zinc-500">26%</span>
                  <span className="text-[10px] text-zinc-400">$11,63%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
