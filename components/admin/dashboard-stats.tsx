"use client"

import { StatCard } from "@/components/shared/stat-card"
import { Users, BookOpen, TrendingUp, UserPlus } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type StatItem = {
  title: string
  value: string
  change?: string
  icon: LucideIcon
  color: string
}

export function DashboardStats() {
  const stats: StatItem[] = [
    {
      title: "Utilisateurs Actifs",
      value: "12,543",
      change: "+12.5%",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Formations",
      value: "256",
      change: "+8.2%",
      icon: BookOpen,
      color: "text-primary",
    },
    {
      title: "Taux de complétion",
      value: "68.4%",
      change: "+5.3%",
      icon: TrendingUp,
      color: "text-primary",
    },
    {
      title: "Inscriptions du mois",
      value: "1,234",
      change: "+18.2%",
      icon: UserPlus,
      color: "text-primary",
    },
  ]

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
          color={stat.color}
        />
      ))}
    </div>
  )
}
