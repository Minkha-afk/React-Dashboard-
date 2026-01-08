"use client"

import type React from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-linear-to-br from-[#faf9f7] via-[#fef6f8] to-[#fce7f3]">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto bg-linear-to-br from-[#faf9f7] via-[#fef6f8] to-[#fce7f3]">{children}</main>
      </div>
    </div>
  )
}
