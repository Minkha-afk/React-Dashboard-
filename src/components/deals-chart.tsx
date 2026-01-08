"use client"

import { ChevronDown, Copy } from "lucide-react"

export function DealsChart() {
  const bars = [
    { height: 55 },
    { height: 75 },
    { height: 65 },
    { height: 85 },
    { height: 70 }
  ]

  return (
    <div className="bg-white rounded-xl p-4 border border-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-zinc-100 rounded">
            <svg className="w-4 h-4 text-zinc-500" viewBox="0 0 16 16" fill="currentColor">
              <rect x="1" y="9" width="3" height="6" rx="0.5" />
              <rect x="6.5" y="5" width="3" height="10" rx="0.5" />
              <rect x="12" y="1" width="3" height="14" rx="0.5" />
            </svg>
          </button>
          <ChevronDown className="w-3 h-3 text-zinc-400" />
        </div>
        <button className="flex items-center gap-1.5 text-xs text-zinc-500 border border-zinc-200 px-2.5 py-1.5 rounded-md hover:bg-zinc-50">
          Filters
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>

      <div className="relative w-full" style={{ height: "180px" }}>
        {/* Bar Chart - Properly sized gray bars */}
        <div className="absolute bottom-6 left-0 right-0 h-32 flex items-end justify-between gap-1 px-1">
          {bars.map((bar, i) => (
            <div
              key={i}
              className="flex-1 bg-zinc-300 hover:bg-zinc-400 rounded-t-sm transition-colors"
              style={{ height: `${bar.height}%` }}
            />
          ))}
        </div>

        {/* Floating Brand Icons - positioned to match bar heights */}
        {/* Bar 1 (55%) - Figma */}
        <div className="absolute left-[10%] w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center shadow-sm z-10 border border-zinc-200" style={{ top: `${100 - 55 - 5}%` }}>
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#A259FF" d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" />
            <path fill="#1ABCFE" d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" />
            <path fill="#0ACF83" d="M4 4c0-2.2 1.8-4 4-4h4v8H8C5.8 8 4 6.2 4 4z" />
            <path fill="#FF7262" d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" />
            <path fill="#F24E1E" d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" />
          </svg>
        </div>

        {/* Bar 2 (75%) - Dribbble */}
        <div className="absolute left-[25%] w-9 h-9 rounded-full bg-[#ea4c89] flex items-center justify-center shadow-md z-10" style={{ top: `${100 - 75 - 5}%` }}>
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.993.93c.23.317 1.756 2.417 3.17 4.93-3.998 1.062-7.526 1.046-7.914 1.04A8.54 8.54 0 018.007 4.405z" />
          </svg>
        </div>

        {/* Bar 3 (65%) - Instagram */}
        <div className="absolute left-1/2 -translate-x-1/2 w-9 h-9 rounded-lg bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] flex items-center justify-center shadow-md z-10" style={{ top: `${100 - 65 - 5}%` }}>
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2c2.717 0 3.056.01 4.122.06 1.065.05 1.79.217 2.428.465.66.254 1.216.598 1.772 1.153a4.908 4.908 0 0 1 1.153 1.772c.247.637.415 1.363.465 2.428.047 1.066.06 1.405.06 4.122 0 2.717-.01 3.056-.06 4.122-.05 1.065-.218 1.79-.465 2.428a4.883 4.883 0 0 1-1.153 1.772 4.915 4.915 0 0 1-1.772 1.153c-.637.247-1.363.415-2.428.465-1.066.047-1.405.06-4.122.06-2.717 0-3.056-.01-4.122-.06-1.065-.05-1.79-.218-2.428-.465a4.89 4.89 0 0 1-1.772-1.153 4.904 4.904 0 0 1-1.153-1.772c-.248-.637-.415-1.363-.465-2.428C2.013 15.056 2 14.717 2 12c0-2.717.01-3.056.06-4.122.05-1.066.217-1.79.465-2.428a4.88 4.88 0 0 1 1.153-1.772A4.897 4.897 0 0 1 5.45 2.525c.638-.248 1.362-.415 2.428-.465C8.944 2.013 9.283 2 12 2zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.25a1.25 1.25 0 0 0-2.5 0 1.25 1.25 0 0 0 2.5 0zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
          </svg>
        </div>

        {/* Bar 4 (85%) - Copy/Slack */}
        <div className="absolute right-[25%] w-9 h-9 rounded-lg bg-zinc-100 flex items-center justify-center shadow-sm z-10 border border-zinc-200" style={{ top: `${100 - 85 - 5}%` }}>
          <Copy className="w-4 h-4 text-zinc-400" />
        </div>

        {/* Bar 5 (70%) - Google */}
        <div className="absolute right-[10%] w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center shadow-sm z-10" style={{ top: `${100 - 70 - 5}%` }}>
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
        </div>
      </div>

      {/* Footer Label */}
      <div className="text-center mt-2">
        <div className="text-xs text-zinc-500">Deals amount</div>
        <button className="text-xs text-zinc-400 flex items-center gap-1 justify-center mx-auto hover:text-zinc-500">
          by referrer category
          <ChevronDown className="w-3 h-3" />
        </button>
      </div>
    </div>
  )
}
