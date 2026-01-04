"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { LanguageSwitcher } from "../language-switcher"
import { useLanguage } from "../../contexts/language-context"

interface HeaderProps {
  activeSection: string
}

export function Header({ activeSection }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navigationItems = [
    { id: "home", label: t("nav.home") },
    { id: "about", label: t("nav.about") },
    { id: "services", label: t("nav.services") },
    { id: "skills", label: t("nav.skills") },
    { id: "projects", label: t("nav.projects") },
    { id: "contact", label: t("nav.contact") },
  ]

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-lg border-b border-purple-100 shadow-lg"
          : "bg-white/90 backdrop-blur-md border-b border-purple-100 shadow-sm"
      }`}
    >
      <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
        <nav className="flex justify-between items-center">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-300 cursor-pointer">
            Nayah Lessetcheu
          </h1>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navigationItems.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition-all duration-300 hover:text-purple-600 text-sm xl:text-base relative group ${
                  activeSection === item.id ? "text-purple-600 font-semibold" : "text-gray-700"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {item.label}
                {/* Ligne animée sous le lien actif */}
                <span
                  className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all duration-300 ${
                    activeSection === item.id ? "w-full" : "group-hover:w-full"
                  }`}
                />
              </a>
            ))}
            <LanguageSwitcher />
          </div>

          {/* Mobile/Tablet Navigation */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageSwitcher />
            <button
              className="p-2 hover:bg-purple-50 rounded-lg transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="relative w-5 h-5 sm:w-6 sm:h-6">
                <Menu
                  className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? "opacity-0 rotate-180" : "opacity-100 rotate-0"}`}
                />
                <X
                  className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-180"}`}
                />
              </div>
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mt-4 pb-4 border-t border-purple-100">
            <div className="flex flex-col space-y-3 pt-4">
              {navigationItems.map((item, index) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-gray-700 hover:text-purple-600 transition-all duration-300 py-2 text-sm sm:text-base transform hover:translate-x-2 ${
                    activeSection === item.id ? "text-purple-600 font-semibold" : ""
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    animation: isMenuOpen ? "slideInFromTop 0.5s ease-out forwards" : "none",
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
