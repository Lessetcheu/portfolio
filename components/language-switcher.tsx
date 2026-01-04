"use client"

import { Button } from "@/components/ui/button"
import { useLanguage } from "../contexts/language-context"
import { Languages } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === "fr" ? "en" : "fr")}
      className="border-purple-200 text-purple-600 hover:bg-purple-50 flex items-center gap-2"
    >
      <Languages className="w-4 h-4" />
      <span className="text-sm font-medium">{language === "fr" ? "EN" : "FR"}</span>
    </Button>
  )
}
