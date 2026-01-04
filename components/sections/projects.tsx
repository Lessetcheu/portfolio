"use client"
import { ProjectCard } from "../cards/project-card"
import { useLanguage } from "../../contexts/language-context"

export function Projects() {
  const { t } = useLanguage()

  const projects = [
    {
      title: "E.track",
      description: t("projects.etrack.description"),
      image: "/images/etrack-dashboard.png",
      technologies: ["React", "Node.js", "MongoDB", "MySQL"],
      link: "#",
      github: "#",
    },
    {
      title: "ZEN",
      description: t("projects.zen.description"),
      image: "/images/zen-landing.png",
      technologies: ["HTML", "CSS", "JavaScript"],
      link: "https://site-therapie.vercel.app",
      github: "https://github.com/Lessetcheu/site-therapie",
    },
  ]

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 bg-gradient-to-br from-purple-50 to-indigo-50"
    >
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          {t("projects.title")}
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto justify-items-center">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              link={project.link}
              github={project.github}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
