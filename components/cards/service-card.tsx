"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { IconRenderer } from "../icon-renderer"
import { useState } from "react"

interface ServiceCardProps {
  icon: string
  title: string
  description: string
  features: string[]
}

export function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Card
      className="border-purple-200 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-rotate-1 group relative overflow-hidden hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Effet de brillance en arrière-plan */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-transparent to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Particules flottantes au hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full animate-ping"
              style={{
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      )}

      <CardHeader className="text-center relative z-10">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 mx-auto text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 hover-glow relative overflow-hidden">
          <IconRenderer name={icon} className="w-8 h-8 relative z-10" />
          {/* Effet de rotation en arrière-plan */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform rotate-45 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
        </div>
        <CardTitle className="text-purple-800 text-xl group-hover:text-purple-600 transition-colors duration-300">
          {title}
        </CardTitle>
        <CardDescription className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 text-justify">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="relative z-10">
        <ul className="space-y-2">
          {features.map((feature, idx) => (
            <li
              key={idx}
              className="flex items-center text-sm text-gray-600 group-hover:text-gray-700 transition-all duration-300 transform group-hover:translate-x-1"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 group-hover:scale-125 group-hover:bg-purple-600 transition-all duration-300"></div>
              {feature}
            </li>
          ))}
        </ul>
      </CardContent>

      {/* Bordure animée */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-purple-300 transition-all duration-500" />
    </Card>
  )
}
