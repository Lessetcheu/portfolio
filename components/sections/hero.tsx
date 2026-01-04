"use client"

import { Button } from "@/components/ui/button"
import { Mail, ChevronDown, Sparkles } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { useState, useEffect } from "react"

export function Hero() {
  const { t } = useLanguage()
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section id="home" className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 overflow-hidden relative">
      {/* Particules flottantes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-purple-300 rounded-full opacity-20 animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Gradient animé en arrière-plan */}
      <div className="absolute inset-0 bg-gradient-animated animate-gradient-shift opacity-5" />

      <div className="container mx-auto text-center relative z-10">
        <div className="mb-6 sm:mb-8 animate-bounce-in">
          <div
            className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 rounded-full mx-auto mb-4 sm:mb-6 flex items-center justify-center animate-morphing animate-glow-pulse hover-lift cursor-pointer relative overflow-hidden group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-white relative z-10 transition-transform duration-300 group-hover:scale-110">
              NL
            </span>
            {/* Effet de brillance au hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-all duration-700" />
            {/* Particules autour du logo */}
            {isHovered &&
              [...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                  style={{
                    top: `${20 + Math.random() * 60}%`,
                    left: `${20 + Math.random() * 60}%`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gradient-animated animate-gradient-shift mb-3 sm:mb-4 animate-slide-in-top animation-delay-200">
          {t("hero.title")}
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-purple-700 mb-4 sm:mb-6 animate-fade-in-up animation-delay-400">
          {t("hero.subtitle")}
        </p>

        <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-6 sm:mb-8 max-w-2xl lg:max-w-3xl mx-auto animate-fade-in-up animation-delay-600 px-2 text-justify">
          {t("hero.description")}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-slide-in-bottom animation-delay-800 px-2">
          <Button className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover-lift hover-glow text-sm sm:text-base group relative overflow-hidden">
            <Mail className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
            <span className="relative z-10">{t("hero.contact")}</span>
            {/* Effet de vague au hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Button>
        </div>

        {/* Indicateur de scroll animé */}
        <div className="mt-12 sm:mt-16 animate-bounce animation-delay-1000">
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-10 border-2 border-purple-600 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-purple-600 rounded-full mt-2 animate-bounce" />
            </div>
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 animate-bounce animation-delay-200" />
          </div>
        </div>

        {/* Étoiles scintillantes */}
        <div className="absolute top-10 left-10 animate-wiggle animation-delay-1000">
          <Sparkles className="w-6 h-6 text-purple-400 opacity-60" />
        </div>
        <div className="absolute top-20 right-20 animate-wiggle animation-delay-500">
          <Sparkles className="w-4 h-4 text-indigo-400 opacity-40" />
        </div>
        <div className="absolute bottom-20 left-20 animate-wiggle animation-delay-700">
          <Sparkles className="w-5 h-5 text-pink-400 opacity-50" />
        </div>
      </div>
    </section>
  )
}
