"use server"

// Types pour les données du formulaire
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  budget?: string
  timeline?: string
}

// Fonction de validation personnalisée
function validateContactForm(data: ContactFormData) {
  const errors: Record<string, string> = {}

  // Validation du nom
  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Le nom doit contenir au moins 2 caractères"
  }

  // Validation de l'email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!data.email || !emailRegex.test(data.email)) {
    errors.email = "Veuillez entrer une adresse email valide"
  }

  // Validation du sujet
  if (!data.subject || data.subject.trim().length < 5) {
    errors.subject = "Le sujet doit contenir au moins 5 caractères"
  }

  // Validation du message
  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Le message doit contenir au moins 10 caractères"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export async function submitContactForm(formData: FormData) {
  try {
    // Simulation d'un délai de traitement
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const data: ContactFormData = {
      name: (formData.get("name") as string) || "",
      email: (formData.get("email") as string) || "",
      phone: (formData.get("phone") as string) || "",
      subject: (formData.get("subject") as string) || "",
      message: (formData.get("message") as string) || "",
      budget: (formData.get("budget") as string) || "",
      timeline: (formData.get("timeline") as string) || "",
    }

    // Validation des données
    const validation = validateContactForm(data)

    if (!validation.isValid) {
      return {
        success: false,
        message: "Veuillez corriger les erreurs dans le formulaire.",
        errors: validation.errors,
      }
    }

    // Ici, vous pourriez envoyer l'email via un service comme Resend, SendGrid, etc.
    console.log("Données du formulaire validées:", data)

    // Simulation d'envoi d'email
    const emailSent = Math.random() > 0.1 // 90% de chance de succès

    if (!emailSent) {
      return {
        success: false,
        message: "Erreur lors de l'envoi du message. Veuillez réessayer.",
      }
    }

    return {
      success: true,
      message: `Merci ${data.name} ! Votre message a été envoyé avec succès. Je vous répondrai dans les plus brefs délais.`,
    }
  } catch (error) {
    console.error("Erreur lors du traitement du formulaire:", error)
    return {
      success: false,
      message: "Une erreur inattendue s'est produite. Veuillez réessayer.",
    }
  }
}
