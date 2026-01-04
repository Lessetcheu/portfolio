import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IconRenderer } from "../icon-renderer"

interface SkillCardProps {
  icon: string
  title: string
  description: string
  technologies: string[]
}

export function SkillCard({ icon, title, description, technologies }: SkillCardProps) {
  return (
    <Card className="border-purple-200 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <CardHeader>
        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center mb-4">
          <IconRenderer name={icon} className="w-6 h-6 text-white" />
        </div>
        <CardTitle className="text-purple-800">{title}</CardTitle>
        <CardDescription className="text-justify">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <Badge
              key={idx}
              variant="secondary"
              className="bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
