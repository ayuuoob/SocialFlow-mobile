"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/app-context"
import { getTranslation } from "@/lib/i18n"

export function AppHeader() {
  const router = useRouter()
  const { language, setLanguage, user, setIsAuthenticated, setUser } = useAppStore()
  const t = (key: string) => getTranslation(key, language)

  const handleLogout = () => {
    setIsAuthenticated(false)
    setUser(null)
    router.push("/")
  }

  return (
    <header className="sf-header sticky top-0 z-40 px-4 py-4">
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 font-bold text-lg">
          <div className="w-8 h-8 relative overflow-hidden bg-white rounded-full">
            <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
              <path d="M32 4L8 16V32C8 46.4 18.4 59.2 32 62C45.6 59.2 56 46.4 56 32V16L32 4Z" fill="#1F2F56" />
              <path d="M32 8L12 18V32C12 44.3 21.2 55.4 32 58C42.8 55.4 52 44.3 52 32V18L32 8Z" fill="#243A6A" />
              <path d="M20 32L28 28L32 32L36 28L44 32" stroke="#2E7D32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M24 36L28 32L32 36L36 32L40 36" stroke="#4CAF50" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M28 42C28 42 30 44 32 44C34 44 36 42 36 42" stroke="#C9A227" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span>Social<span className="text-[#2E7D32]">Flow</span></span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            <button
              onClick={() => setLanguage("fr")}
              className={`px-2 py-1 text-sm rounded transition-colors ${language === "fr" ? "bg-white text-sf-navy" : "hover:bg-white/20 text-white"
                }`}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage("ar")}
              className={`px-2 py-1 text-sm rounded transition-colors ${language === "ar" ? "sf-bg-green text-white" : "hover:bg-white/20 text-white"
                }`}
            >
              AR
            </button>
          </div>
          <button onClick={handleLogout} className="text-sm hover:underline text-white">
            {t("header.logout")}
          </button>
        </div>
      </div>
    </header>
  )
}
