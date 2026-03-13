"use client"

import { useState } from "react"
import { useAppStore } from "@/lib/app-context"
import { SidebarMenu } from "./sidebar-menu"

interface MobileHeaderProps {
  title?: string
}

export function MobileHeader({ title = "SocialFlow" }: MobileHeaderProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { language } = useAppStore()

  return (
    <>
      <header className="sf-header sticky top-0 z-30 px-4 py-3 shadow-md">
        <div className="flex items-center justify-between">
          {/* Burger Menu */}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="flex flex-col gap-1 lg:hidden">
            <span className="w-6 h-0.5 bg-white rounded"></span>
            <span className="w-6 h-0.5 bg-white rounded"></span>
            <span className="w-6 h-0.5 bg-white rounded"></span>
          </button>

          {/* Logo & Title */}
          <div className="flex-1 flex items-center justify-center lg:justify-start gap-3">
            <div className="w-8 h-8 relative overflow-hidden bg-white rounded-full">
              <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                <path d="M32 4L8 16V32C8 46.4 18.4 59.2 32 62C45.6 59.2 56 46.4 56 32V16L32 4Z" fill="#1F2F56" />
                <path d="M32 8L12 18V32C12 44.3 21.2 55.4 32 58C42.8 55.4 52 44.3 52 32V18L32 8Z" fill="#243A6A" />
                <path d="M20 32L28 28L32 32L36 28L44 32" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M24 36L28 32L32 36L36 32L40 36" stroke="#4CAF50" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M28 42C28 42 30 44 32 44C34 44 36 42 36 42" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-white text-sm">{title}</h1>
              <p className="text-xs text-blue-100">SocialFlow</p>
            </div>
          </div>

          {/* Chatbot Icon */}
          <button className="text-2xl hover:opacity-80">💬</button>
        </div>
      </header>

      {/* Sidebar */}
      <SidebarMenu isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  )
}
