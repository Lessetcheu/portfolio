"use client"

import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "../../contexts/language-context"

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          {t("about.title")}
        </h2>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Photo section */}
          <div className="flex justify-center lg:order-1">
            <div className="relative">
              <div className="w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 bg-gradient-to-br from-purple-400 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl">
                <img
                  src="/images/nayah-photo.png"
                  alt="Nayah Lessetcheu"
                  className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full object-cover border-4 border-white shadow-lg"
                />
              </div>
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full animate-pulse opacity-20"></div>
              <div className="absolute -bottom-2 -left-2 sm:-bottom-4 sm:-left-4 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full animate-bounce opacity-30"></div>
            </div>
          </div>

          {/* About content */}
          <div className="space-y-4 sm:space-y-6 lg:order-2">
            <Card className="border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-purple-800 mb-3 sm:mb-4">{t("about.who")}</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-3 sm:mb-4 text-justify">
                  {t("about.description1")}
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed mb-3 sm:mb-4 text-justify">
                  {t("about.description2")}
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed text-justify">
                  {t("about.description3")}
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="p-4 sm:p-6">
                <h4 className="text-lg sm:text-xl font-bold text-purple-800 mb-3 sm:mb-4">{t("about.philosophy")}</h4>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-justify">
                  {t("about.philosophy.text")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
