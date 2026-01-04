"use client"

import { IconRenderer } from "../icon-renderer"
import { useLanguage } from "../../contexts/language-context"
import { contactInfo } from "../../data/portfolio-data"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gradient-to-r from-purple-900 via-purple-800 to-indigo-900 text-white py-8 sm:py-12 px-2 sm:px-4">
      <div className="container mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">
              {contactInfo.name}
            </h3>
            <p className="text-purple-200 mb-3 sm:mb-4 text-sm sm:text-base text-justify">{t("footer.description")}</p>
            <div className="flex space-x-3 sm:space-x-4">
              <a href={contactInfo.linkedin} className="text-purple-300 hover:text-white transition-colors">
                <IconRenderer name="Linkedin" className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href={contactInfo.github} className="text-purple-300 hover:text-white transition-colors">
                <IconRenderer name="Github" className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
              <a href={`mailto:${contactInfo.email}`} className="text-purple-300 hover:text-white transition-colors">
                <IconRenderer name="Mail" className="w-5 h-5 sm:w-6 sm:h-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-purple-300">{t("footer.services")}</h4>
            <ul className="space-y-1 sm:space-y-2 text-purple-200 text-sm sm:text-base">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {t("services.web.title")}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {t("services.mobile.title")}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {t("services.design.title")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-purple-300">{t("footer.contact")}</h4>
            <div className="space-y-1 sm:space-y-2 text-purple-200 text-sm sm:text-base">
              <p className="break-all">{contactInfo.email}</p>
              <p>{contactInfo.phone}</p>
              <p>{contactInfo.location}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-700 pt-6 sm:pt-8 text-center">
          <p className="text-purple-300 text-sm sm:text-base">
            © 2024 {contactInfo.name}. {t("footer.rights")}
          </p>
          <p className="text-purple-400 mt-2 text-xs sm:text-sm">
            {contactInfo.title} | {t("footer.tagline")}
          </p>
        </div>
      </div>
    </footer>
  )
}
