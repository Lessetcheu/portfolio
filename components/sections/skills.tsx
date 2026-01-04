"use client"

import { SkillCard } from "../cards/skill-card"
import { useLanguage } from "../../contexts/language-context"

export function Skills() {
  const { t } = useLanguage()

  const skills = [
    {
      icon: "Globe",
      title: t("skills.frontend.title"),
      description: t("skills.frontend.description"),
      technologies: ["React", "TypeScript", "Tailwind CSS"],
    },
    {
      icon: "Server",
      title: t("skills.backend.title"),
      description: t("skills.backend.description"),
      technologies: ["Node.js", "Express"],
    },
    {
      icon: "Database",
      title: t("skills.database.title"),
      description: t("skills.database.description"),
      technologies: ["MongoDB", "Mysql", "Appwrite"],
    },
    {
      icon: "Smartphone",
      title: t("skills.mobile.title"),
      description: t("skills.mobile.description"),
      technologies: ["React Native"],
    },
    {
      icon: "Palette",
      title: t("skills.design.title"),
      description: t("skills.design.description"),
      technologies: ["Figma", "Adobe XD", "Prototyping"],
    },
    {
      icon: "Code",
      title: t("skills.devops.title"),
      description: t("skills.devops.description"),
      technologies: ["Vercel"],
    },
  ]

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          {t("skills.title")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <SkillCard
              key={index}
              icon={skill.icon}
              title={skill.title}
              description={skill.description}
              technologies={skill.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
