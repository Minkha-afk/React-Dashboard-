"use client"

import { ChevronDown } from "lucide-react"

const platforms = [
  { name: "Dribbble", amount: "$227,459", percentage: "60%", icon: "dribbble" },
  { name: "Instagram", amount: "$142,823", percentage: "57%", icon: "instagram" },
  { name: "Behance", amount: "$98,935", percentage: "60%", icon: "behance" },
  { name: "Google", amount: "$37,028", percentage: "00%", icon: "google" },
]

export function PlatformList() {
  return (
    <div className="bg-white rounded-xl p-4 border border-zinc-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-zinc-100 rounded">
            <svg className="w-4 h-4 text-zinc-500" viewBox="0 0 16 16" fill="currentColor">
              <rect y="2" width="10" height="1.5" rx="0.5" />
              <rect y="7" width="16" height="1.5" rx="0.5" />
              <rect y="12" width="13" height="1.5" rx="0.5" />
            </svg>
          </button>
          <ChevronDown className="w-3 h-3 text-zinc-400" />
        </div>
        <button className="flex items-center gap-1.5 text-xs text-zinc-500 border border-zinc-200 px-2.5 py-1.5 rounded-md hover:bg-zinc-50">
          Filters
          <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 3h10M3 6h6M5 9h2" />
          </svg>
        </button>
      </div>

      {/* Platform Items */}
      <div className="space-y-2">
        {platforms.map((platform, i) => (
          <div key={i} className="flex items-center gap-3 p-3 border border-zinc-200 rounded-lg hover:border-zinc-300 hover:bg-zinc-50 transition-colors">
            <div className="w-8 h-8 flex items-center justify-center">
              {platform.icon === "dribbble" && (
                <div className="w-8 h-8 rounded-full bg-[#ea4c89] flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" />
                  </svg>
                </div>
              )}
              {platform.icon === "instagram" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#F77737] flex items-center justify-center">
                  <svg
                    className="w-4 h-4 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="18" cy="6" r="1.5" fill="currentColor" />
                  </svg>
                </div>
              )}
              {platform.icon === "behance" && (
                <div className="w-8 h-8 rounded-full bg-[#1769ff] flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">Be</span>
                </div>
              )}
              {platform.icon === "google" && (
                <div className="w-8 h-8 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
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
              )}
            </div>
            <div className="flex-1">
              <span className="text-sm text-zinc-700">{platform.name}</span>
            </div>
            <span className="text-sm font-semibold text-zinc-900">{platform.amount}</span>
            <span className="text-xs text-zinc-400 w-8 text-right">{platform.percentage}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
