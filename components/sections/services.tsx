"use client"

import { ServiceCard } from "../cards/service-card"
import { useLanguage } from "../../contexts/language-context"

export function Services() {
  const { t } = useLanguage()

  const services = [
    {
      icon: "Globe",
      title: t("services.web.title"),
      description: t("services.web.description"),
      features: ["React/Vue.js", "Node.js/Express", "API REST", "Base de données"],
    },
    {
      icon: "Smartphone",
      title: t("services.mobile.title"),
      description: t("services.mobile.description"),
      features: ["React Native", "Google Play"],
    },
    {
      icon: "Palette",
      title: t("services.design.title"),
      description: t("services.design.description"),
      features: ["Figma/Adobe XD", "Prototypage"],
    },
  ]

  return (
    <section
      id="services"
      className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 bg-gradient-to-br from-purple-50 to-indigo-50"
    >
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          {t("services.title")}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto justify-items-center">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
