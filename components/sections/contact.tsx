"use client"

import { Card, CardContent } from "@/components/ui/card"
import { IconRenderer } from "../icon-renderer"
import { ContactForm } from "../contact-form"
import { useLanguage } from "../../contexts/language-context"
import { contactInfo } from "../../data/portfolio-data"

export function Contact() {
  const { t } = useLanguage()

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 bg-gradient-to-br from-purple-50 to-indigo-50"
    >
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          {t("contact.title")}
        </h2>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Informations de contact */}
          <div className="space-y-6 sm:space-y-8">
            <Card className="border-purple-200 shadow-lg">
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-semibold text-purple-800 mb-4 sm:mb-6">{t("contact.info")}</h3>
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-center group">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <IconRenderer name="Mail" className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">Email</p>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-purple-700 hover:text-purple-900 transition-colors font-medium text-sm sm:text-base break-all"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center group">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <IconRenderer name="Phone" className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">{t("contact.form.phone")}</p>
                      <a
                        href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                        className="text-purple-700 hover:text-purple-900 transition-colors font-medium text-sm sm:text-base"
                      >
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center group">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <IconRenderer name="Linkedin" className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">LinkedIn</p>
                      <a
                        href={contactInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-700 hover:text-purple-900 transition-colors font-medium text-sm sm:text-base"
                      >
                        LinkedIn Profile
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center group">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300">
                      <IconRenderer name="Github" className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600">GitHub</p>
                      <a
                        href={contactInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-700 hover:text-purple-900 transition-colors font-medium text-sm sm:text-base"
                      >
                        GitHub Profile
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Disponibilité */}
            <Card className="border-purple-200 shadow-lg">
              <CardContent className="p-4 sm:p-6">
                <h4 className="text-lg font-semibold text-purple-800 mb-3 sm:mb-4">{t("contact.availability")}</h4>
                <div className="space-y-2 sm:space-y-3">
                  <div className="flex items-center justify-between text-sm sm:text-base">
                    <span className="text-gray-600">{t("contact.email.response")}</span>
                    <span className="text-purple-700 font-medium">{t("contact.less24h")}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm sm:text-base">
                    <span className="text-gray-600">{t("contact.phone.call")}</span>
                    <span className="text-purple-700 font-medium">{t("contact.appointment")}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm sm:text-base">
                    <span className="text-gray-600">{t("contact.new.project")}</span>
                    <span className="text-green-600 font-medium flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      {t("contact.available")}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Formulaire de contact */}
          <div>
            <ContactForm />
            <p className="text-sm text-blue-700 text-justify">
              Ce formulaire ouvrira WhatsApp avec votre message pré-rempli. Vous pourrez ensuite l'envoyer directement
              pour une réponse rapide !
            </p>
            <p className="text-sm text-gray-600 mb-2 text-center">Vous préférez me contacter directement ?</p>
          </div>
        </div>
      </div>
    </section>
  )
}
