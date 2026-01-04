"use client"

import { useState, useEffect } from "react"
import { Loader } from "./components/loader"
import { Header } from "./components/sections/header"
import { Hero } from "./components/sections/hero"
import { About } from "./components/sections/about"
import { Services } from "./components/sections/services"
import { Skills } from "./components/sections/skills"
import { Projects } from "./components/sections/projects"
import { Contact } from "./components/sections/contact"
import { Footer } from "./components/sections/footer"
import { LanguageProvider } from "./contexts/language-context"

export default function Component() {
  const [isLoading, setIsLoading] = useState(true)
  const [activeSection, setActiveSection] = useState("home")
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  // Curseur personnalisé
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  useEffect(() => {
    const observerOptions = {
      threshold: 0.3,
      rootMargin: "0px 0px -100px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
          entry.target.classList.add("is-visible")

          // Ajouter des animations staggered aux enfants
          const children = entry.target.querySelectorAll(".stagger-animation")
          children.forEach((child, index) => {
            setTimeout(() => {
              child.classList.add("animate-fade-in-up")
            }, index * 100)
          })
        }
      })
    }, observerOptions)

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => {
      observer.observe(section)
      section.classList.add("fade-in-section")
    })

    return () => observer.disconnect()
  }, [])

  if (isLoading) {
    return <Loader />
  }

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-indigo-50 relative overflow-x-hidden">
        {/* Curseur personnalisé */}
        <div
          className="cursor-dot"
          style={{
            transform: `translate(${mousePosition.x - 4}px, ${mousePosition.y - 4}px)`,
          }}
        />
        <div
          className="cursor-outline"
          style={{
            transform: `translate(${mousePosition.x - 20}px, ${mousePosition.y - 20}px)`,
          }}
        />

        {/* Particules de fond */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-300 rounded-full opacity-10 animate-particle-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${5 + Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <Header activeSection={activeSection} />
          <Hero />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
        </div>

        {/* Bouton de retour en haut */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 z-50 opacity-0 hover:opacity-100 animate-bounce"
          style={{
            opacity: activeSection !== "home" ? 1 : 0,
            pointerEvents: activeSection !== "home" ? "auto" : "none",
          }}
        >
          ↑
        </button>
      </div>
    </LanguageProvider>
  )
}
