"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, AlertCircle, Loader2, MessageCircle } from "lucide-react"
import { useLanguage } from "../contexts/language-context"

export function ContactForm() {
  const { t } = useLanguage()
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  // Votre numéro WhatsApp (format international sans + ni espaces)
  const WHATSAPP_NUMBER = "237682805009" // Remplacez par votre numéro

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear message when user starts typing
    if (message) setMessage(null)
  }

  const validateForm = () => {
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setMessage({ type: "error", text: "Le nom doit contenir au moins 2 caractères" })
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setMessage({ type: "error", text: "Veuillez entrer une adresse email valide" })
      return false
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 5) {
      setMessage({ type: "error", text: "Le sujet doit contenir au moins 5 caractères" })
      return false
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setMessage({ type: "error", text: "Le message doit contenir au moins 10 caractères" })
      return false
    }

    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)
    setMessage(null)

    // Simuler un délai de traitement
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Créer le message WhatsApp formaté
    const whatsappMessage = encodeURIComponent(
      `🌟 *Nouveau Contact Portfolio* 🌟\n\n` +
        `👤 *Nom:* ${formData.name}\n` +
        `📧 *Email:* ${formData.email}\n` +
        `📋 *Sujet:* ${formData.subject}\n\n` +
        `💬 *Message:*\n${formData.message}\n\n` +
        `---\n` +
        `Envoyé depuis votre portfolio`,
    )

    // Créer le lien WhatsApp
    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`

    try {
      // Ouvrir WhatsApp
      window.open(whatsappLink, "_blank")

      setMessage({
        type: "success",
        text: `Merci ${formData.name} ! WhatsApp s'est ouvert avec votre message pré-rempli. Envoyez-le pour finaliser votre demande.`,
      })

      // Reset form après succès
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      setMessage({
        type: "error",
        text: "Impossible d'ouvrir WhatsApp. Veuillez me contacter directement au +237 682 80 50 09",
      })
    }

    setIsLoading(false)
  }

  return (
    <Card className="border-purple-200 shadow-xl">
      <CardHeader>
        <CardTitle className="text-xl sm:text-2xl font-bold text-purple-800 text-center">
          {t("contact.form.title")}
        </CardTitle>
        <p className="text-gray-600 text-center text-sm sm:text-base">{t("contact.form.subtitle")}</p>
      </CardHeader>

      <CardContent className="p-4 sm:p-6">
        {/* Info sur le fonctionnement */}
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-green-800">Contact via WhatsApp</h4>
          </div>
          <p className="text-sm text-green-700">
            Ce formulaire ouvrira WhatsApp avec votre message pré-rempli. Vous pourrez ensuite l'envoyer directement
            pour une réponse rapide !
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Message de statut */}
          {message && (
            <div
              className={`p-3 sm:p-4 rounded-lg flex items-center gap-3 text-sm sm:text-base ${
                message.type === "success"
                  ? "bg-green-50 border border-green-200 text-green-800"
                  : "bg-red-50 border border-red-200 text-red-800"
              }`}
            >
              {message.type === "success" ? (
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 flex-shrink-0" />
              )}
              <p className="font-medium">{message.text}</p>
            </div>
          )}

          {/* Nom */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-purple-800 font-medium text-sm sm:text-base">
              {t("contact.form.name")} *
            </Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder={t("contact.form.name.placeholder")}
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="border-purple-200 focus:border-purple-500 focus:ring-purple-500 text-sm sm:text-base"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-purple-800 font-medium text-sm sm:text-base">
              {t("contact.form.email")} *
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder={t("contact.form.email.placeholder")}
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="border-purple-200 focus:border-purple-500 focus:ring-purple-500 text-sm sm:text-base"
              required
            />
          </div>

          {/* Sujet */}
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-purple-800 font-medium text-sm sm:text-base">
              {t("contact.form.subject")} *
            </Label>
            <Input
              id="subject"
              name="subject"
              type="text"
              placeholder={t("contact.form.subject.placeholder")}
              value={formData.subject}
              onChange={(e) => handleInputChange("subject", e.target.value)}
              className="border-purple-200 focus:border-purple-500 focus:ring-purple-500 text-sm sm:text-base"
              required
            />
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-purple-800 font-medium text-sm sm:text-base">
              {t("contact.form.message")} *
            </Label>
            <Textarea
              id="message"
              name="message"
              placeholder={t("contact.form.message.placeholder")}
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              className="border-purple-200 focus:border-purple-500 focus:ring-purple-500 min-h-[100px] resize-none text-sm sm:text-base"
              required
            />
          </div>

          {/* Bouton de soumission */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-2 sm:py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none text-sm sm:text-base"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" />
                Préparation du message...
              </>
            ) : (
              <>
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Envoyer via WhatsApp
              </>
            )}
          </Button>
        </form>

        {/* Contact direct */}
        <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg text-center">
          <p className="text-sm text-gray-600 mb-2">Vous préférez me contacter directement ?</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center items-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-800 font-medium text-sm underline flex items-center gap-1"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp: +237 682 80 50 09
            </a>
            <span className="hidden sm:inline text-gray-400">•</span>
            <a
              href="mailto:camellenayahlessetcheu@gmail.com"
              className="text-purple-600 hover:text-purple-800 font-medium text-sm underline"
            >
              Email: camellenayahlessetcheu@gmail.com
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
