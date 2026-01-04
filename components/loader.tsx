"use client"

import { useEffect, useState } from "react"

export function Loader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900">
      <div className="text-center">
        <div className="relative">
          {/* Logo animé */}
          <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mx-auto mb-6 flex items-center justify-center animate-pulse">
            <span className="text-3xl font-bold text-white">NL</span>
          </div>

          {/* Cercles animés */}
          <div className="absolute -top-2 -left-2 w-28 h-28 border-4 border-purple-300 rounded-full animate-spin border-t-transparent"></div>
          <div className="absolute -top-4 -left-4 w-32 h-32 border-2 border-pink-300 rounded-full animate-ping opacity-20"></div>
        </div>

        <h2 className="text-2xl font-bold text-white mb-2 animate-fade-in">Nayah Lessetcheu</h2>
        <p className="text-purple-200 animate-fade-in-delay">Chargement du portfolio...</p>

        {/* Barre de progression */}
        <div className="w-64 h-1 bg-purple-800 rounded-full mx-auto mt-6 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-loading-bar"></div>
        </div>
      </div>
    </div>
  )
}
