import { Package, AlertTriangle, TrendingUp, DollarSign, LucideIcon } from 'lucide-react'

interface StatsCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  color: 'primary' | 'green' | 'red' | 'orange'
  isCurrency?: boolean
}

const colorClasses = {
  primary: 'bg-primary-50 border-primary-200 text-primary-700',
  green: 'bg-green-50 border-green-200 text-green-700',
  red: 'bg-red-50 border-red-200 text-red-700',
  orange: 'bg-orange-50 border-orange-200 text-orange-700'
}

export function StatsCard({ icon: Icon, label, value, color }: StatsCardProps) {
  return (
    <div className={`card ${colorClasses[color]}`}>
      <div className="flex items-center gap-2 mb-1">
        <Icon size={18} />
        <span className="text-xs opacity-80">{label}</span>
      </div>
      <p className="text-xl font-bold">{value}</p>
    </div>
  )
}
