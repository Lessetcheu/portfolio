import { Globe, Smartphone, Palette, Server, Database, Code, Mail, Phone, Linkedin, Github } from "lucide-react"

interface IconRendererProps {
  name: string
  className?: string
}

const iconMap = {
  Globe,
  Smartphone,
  Palette,
  Server,
  Database,
  Code,
  Mail,
  Phone,
  Linkedin,
  Github,
}

export function IconRenderer({ name, className = "w-6 h-6" }: IconRendererProps) {
  const IconComponent = iconMap[name as keyof typeof iconMap]

  if (!IconComponent) {
    return <div className={className} />
  }

  return <IconComponent className={className} />
}
