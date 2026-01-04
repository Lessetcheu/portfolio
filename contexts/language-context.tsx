"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "fr" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.about": "À propos",
    "nav.services": "Services",
    "nav.skills": "Compétences",
    "nav.projects": "Projets",
    "nav.contact": "Contact",

    // Hero Section
    "hero.title": "Nayah Lessetcheu",
    "hero.subtitle": "Développeur Fullstack JavaScript",
    "hero.description":
      "Passionné par la création d'expériences numériques innovantes et performantes. Je transforme vos idées en solutions digitales exceptionnelles.",
    "hero.contact": "Me contacter",
    "hero.download": "Télécharger CV",

    // About Section
    "about.title": "À propos de moi",
    "about.who": "Qui suis-je ?",
    "about.description1":
      "Je suis Nayah Lessetcheu, un développeur fullstack JavaScript passionné par l'innovation technologique et la création d'expériences numériques exceptionnelles.",
    "about.description2":
      "Diplômé de l'institut de formation GetSmarter, j'ai acquis une expertise solide dans le développement web moderne, le développement mobile et l'UI/UX design.",
    "about.description3":
      "Ma mission est de transformer vos idées en solutions digitales performantes et innovantes. J'accompagne mes clients de la conception à la réalisation, en mettant l'accent sur la qualité, l'efficacité et l'expérience utilisateur.",
    "about.philosophy": "Ma philosophie",
    "about.philosophy.text":
      "Je crois en l'importance de créer des solutions qui ne sont pas seulement techniquement excellentes, mais aussi intuitives et accessibles. Chaque projet est une opportunité d'apprendre, d'innover et de dépasser les attentes.",

    // Services Section
    "services.title": "Mes Services",
    "services.web.title": "Développement Web",
    "services.web.description":
      "Création d'applications web modernes, responsives et performantes avec les dernières technologies.",
    "services.mobile.title": "Développement Mobile",
    "services.mobile.description": "Applications mobiles natives et cross-platform pour iOS et Android.",
    "services.design.title": "UI/UX Design",
    "services.design.description":
      "Conception d'interfaces utilisateur intuitives et d'expériences utilisateur optimales.",

    // Skills Section
    "skills.title": "Mes Compétences",
    "skills.frontend.title": "Frontend",
    "skills.frontend.description": "Interfaces utilisateur modernes et responsives",
    "skills.backend.title": "Backend",
    "skills.backend.description": "APIs robustes et architectures scalables",
    "skills.database.title": "Base de données",
    "skills.database.description": "Gestion et optimisation des données",
    "skills.mobile.title": "Mobile",
    "skills.mobile.description": "Applications mobiles cross-platform",
    "skills.design.title": "Design",
    "skills.design.description": "UI/UX et expérience utilisateur",
    "skills.devops.title": "DevOps",
    "skills.devops.description": "Déploiement et infrastructure",

    // Projects Section
    "projects.title": "Mes Projets",
    "projects.viewAll": "Voir tous les projets",
    "projects.viewProject": "Voir le projet",
    "projects.etrack.description": "Plateforme de gestion de finance personnelle",
    "projects.zen.description":
      "ZEN est une plateforme de thérapie en ligne. Il propose des services de santé mentale pour des individus, couples...",

    // Contact Section
    "contact.title": "Contactez-moi",
    "contact.form.title": "Contactez-moi",
    "contact.form.subtitle": "Envoyez-moi un message",
    "contact.info": "Informations de contact",
    "contact.availability": "Disponibilité",
    "contact.email.response": "Réponse email",
    "contact.phone.call": "Appel téléphonique",
    "contact.new.project": "Nouveau projet",
    "contact.available": "Disponible",
    "contact.less24h": "Moins de 24 heures",
    "contact.appointment": "Sur rendez-vous",
    "contact.form.name": "Nom",
    "contact.form.email": "Email",
    "contact.form.subject": "Sujet",
    "contact.form.message": "Message",
    "contact.form.send": "Envoyer",
    "contact.form.sending": "Envoi en cours...",
    "contact.form.name.placeholder": "Votre nom",
    "contact.form.email.placeholder": "votre@email.com",
    "contact.form.subject.placeholder": "Sujet de votre message",
    "contact.form.message.placeholder": "Votre message...",

    // Stats
    "stats.experience": "Années d'expérience",
    "stats.projects": "Projets réalisés",
    "stats.clients": "Clients satisfaits",
    "stats.delivered": "Projets livrés",

    // Footer
    "footer.description": "Développeur Fullstack JavaScript passionné par l'innovation et l'excellence technique.",
    "footer.services": "Services",
    "footer.contact": "Contact",
    "footer.rights": "Tous droits réservés.",
    "footer.tagline": "Diplômé GetSmarter | Créateur d'expériences numériques exceptionnelles",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    // Hero Section
    "hero.title": "Nayah Lessetcheu",
    "hero.subtitle": "Fullstack JavaScript Developer",
    "hero.description":
      "Passionate about creating innovative and high-performance digital experiences. I transform your ideas into exceptional digital solutions.",
    "hero.contact": "Contact me",
    "hero.download": "Download CV",

    // About Section
    "about.title": "About me",
    "about.who": "Who am I?",
    "about.description1":
      "I am Nayah Lessetcheu, a fullstack JavaScript developer passionate about technological innovation and creating exceptional digital experiences.",
    "about.description2":
      "Graduate of GetSmarter training institute, I have acquired solid expertise in modern web development, mobile development and UI/UX design.",
    "about.description3":
      "My mission is to transform your ideas into high-performance and innovative digital solutions. I support my clients from conception to realization, focusing on quality, efficiency and user experience.",
    "about.philosophy": "My philosophy",
    "about.philosophy.text":
      "I believe in the importance of creating solutions that are not only technically excellent, but also intuitive and accessible. Each project is an opportunity to learn, innovate and exceed expectations.",

    // Services Section
    "services.title": "My Services",
    "services.web.title": "Web Development",
    "services.web.description":
      "Creation of modern, responsive and high-performance web applications with the latest technologies.",
    "services.mobile.title": "Mobile Development",
    "services.mobile.description": "Native and cross-platform mobile applications for iOS and Android.",
    "services.design.title": "UI/UX Design",
    "services.design.description": "Design of intuitive user interfaces and optimal user experiences.",

    // Skills Section
    "skills.title": "My Skills",
    "skills.frontend.title": "Frontend",
    "skills.frontend.description": "Modern and responsive user interfaces",
    "skills.backend.title": "Backend",
    "skills.backend.description": "Robust APIs and scalable architectures",
    "skills.database.title": "Database",
    "skills.database.description": "Data management and optimization",
    "skills.mobile.title": "Mobile",
    "skills.mobile.description": "Cross-platform mobile applications",
    "skills.design.title": "Design",
    "skills.design.description": "UI/UX and user experience",
    "skills.devops.title": "DevOps",
    "skills.devops.description": "Deployment and infrastructure",

    // Projects Section
    "projects.title": "My Projects",
    "projects.viewAll": "View all projects",
    "projects.viewProject": "View project",
    "projects.etrack.description": "Personal finance management platform",
    "projects.zen.description":
      "ZEN is an online therapy platform. It offers mental health services for individuals, couples...",

    // Contact Section
    "contact.title": "Contact me",
    "contact.form.title": "Contact me",
    "contact.form.subtitle": "Send me a message",
    "contact.info": "Contact information",
    "contact.availability": "Availability",
    "contact.email.response": "Email response",
    "contact.phone.call": "Phone call",
    "contact.new.project": "New project",
    "contact.available": "Available",
    "contact.less24h": "Less than 24 hours",
    "contact.appointment": "By appointment",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.send": "Send",
    "contact.form.sending": "Sending...",
    "contact.form.name.placeholder": "Your name",
    "contact.form.email.placeholder": "your@email.com",
    "contact.form.subject.placeholder": "Subject of your message",
    "contact.form.message.placeholder": "Your message...",

    // Stats
    "stats.experience": "Years of experience",
    "stats.projects": "Completed projects",
    "stats.clients": "Satisfied clients",
    "stats.delivered": "Projects delivered",

    // Footer
    "footer.description": "Fullstack JavaScript Developer passionate about innovation and technical excellence.",
    "footer.services": "Services",
    "footer.contact": "Contact",
    "footer.rights": "All rights reserved.",
    "footer.tagline": "GetSmarter Graduate | Creator of exceptional digital experiences",
  },
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fr")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
