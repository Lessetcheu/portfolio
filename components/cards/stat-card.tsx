import { Card } from "@/components/ui/card"

interface StatCardProps {
  value: string
  label: string
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <Card className="border-purple-200 text-center p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
      <div className="text-3xl font-bold text-purple-600 mb-2">{value}</div>
      <div className="text-gray-600">{label}</div>
    </Card>
  )
}
