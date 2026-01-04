"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Eye } from "lucide-react"
import { useLanguage } from "../../contexts/language-context"
import { useState } from "react"

interface ProjectCardProps {
  title: string
  description: string
  image: string
  technologies: string[]
  link: string
  github: string
}

export function ProjectCard({ title, description, image, technologies, link, github }: ProjectCardProps) {
  const { t } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleViewProject = () => {
    if (link && link !== "#") {
      window.open(link, "_blank", "noopener,noreferrer")
    }
  }

  const handleViewGithub = () => {
    if (github && github !== "#") {
      window.open(github, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <Card
      className="border-purple-200 hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:rotate-1 overflow-hidden group w-full max-w-sm hover-lift relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Effet de brillance */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative overflow-hidden">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className={`w-full h-48 object-cover group-hover:scale-110 transition-all duration-700 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Overlay avec effet de vague */}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 via-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        </div>

        {/* Bouton preview au hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <Button
            size="sm"
            className="bg-white/90 text-purple-700 hover:bg-white transform scale-90 group-hover:scale-100 transition-all duration-300"
            onClick={handleViewProject}
            disabled={!link || link === "#"}
          >
            <Eye className="w-4 h-4 mr-2" />
            Aperçu
          </Button>
        </div>

        {/* Particules flottantes */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white rounded-full animate-ping"
                style={{
                  top: `${10 + Math.random() * 80}%`,
                  left: `${10 + Math.random() * 80}%`,
                  animationDelay: `${i * 0.15}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      <CardHeader className="p-4 sm:p-6 relative z-10">
        <CardTitle className="text-purple-800 text-lg sm:text-xl group-hover:text-purple-600 transition-colors duration-300">
          {title}
        </CardTitle>
        <CardDescription className="text-sm sm:text-base group-hover:text-gray-700 transition-colors duration-300 text-justify">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 pt-0 relative z-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, idx) => (
            <Badge
              key={idx}
              variant="secondary"
              className="bg-purple-100 text-purple-700 text-xs sm:text-sm hover:bg-purple-200 transition-all duration-300 transform hover:scale-105 cursor-default"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            className="bg-purple-600 hover:bg-purple-700 text-white flex-1 text-xs sm:text-sm group/btn relative overflow-hidden"
            onClick={handleViewProject}
            disabled={!link || link === "#"}
          >
            <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 transition-transform duration-300 group-hover/btn:rotate-12" />
            <span className="relative z-10">{t("projects.viewProject")}</span>
            {/* Effet de vague */}
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
          </Button>

          <Button
            size="sm"
            variant="outline"
            className="border-purple-600 text-purple-600 hover:bg-purple-50 hover:scale-110 transition-all duration-300 group/btn"
            onClick={handleViewGithub}
            disabled={!github || github === "#"}
          >
            <Github className="w-3 h-3 sm:w-4 sm:h-4 transition-transform duration-300 group-hover/btn:rotate-12" />
          </Button>
        </div>
      </CardContent>

      {/* Bordure animée */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-purple-300/50 transition-all duration-500" />
    </Card>
  )
}
