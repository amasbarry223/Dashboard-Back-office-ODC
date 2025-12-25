import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  BarChart3,
  Settings,
  FileText,
  Award,
  Tag,
  MessageSquare,
  Upload,
  FileQuestion,
  Shield,
  Bell,
} from "lucide-react"
import type { Route } from "@/types"

// Admin navigation routes
export const adminRoutes: Route[] = [
  {
    label: "Tableau de bord",
    icon: LayoutDashboard,
    href: "/admin",
  },
  {
    label: "Utilisateurs",
    icon: Users,
    href: "/admin/users",
  },
  {
    label: "Formations",
    icon: BookOpen,
    href: "/admin/courses",
  },
  {
    label: "Instructeurs",
    icon: GraduationCap,
    href: "/admin/instructors",
  },
  {
    label: "Catégories",
    icon: Tag,
    href: "/admin/categories",
  },
  {
    label: "Certifications",
    icon: Award,
    href: "/admin/certifications",
  },
  {
    label: "Statistiques",
    icon: BarChart3,
    href: "/admin/analytics",
  },
  {
    label: "Commentaires",
    icon: MessageSquare,
    href: "/admin/reviews",
  },
  {
    label: "Contenus",
    icon: FileText,
    href: "/admin/content",
  },
  {
    label: "Modération",
    icon: Shield,
    href: "/admin/moderation",
  },
  {
    label: "Notifications",
    icon: Bell,
    href: "/admin/notifications",
  },
  {
    label: "Badges",
    icon: Award,
    href: "/admin/badges",
  },
  {
    label: "Classements",
    icon: Award,
    href: "/admin/leaderboard",
  },
  {
    label: "Paramètres",
    icon: Settings,
    href: "/admin/settings",
  },
]

export const instructorRoutes: Route[] = [
  {
    label: "Tableau de bord",
    icon: LayoutDashboard,
    href: "/instructor",
  },
  {
    label: "Mes Formations",
    icon: BookOpen,
    href: "/instructor/courses",
  },
  {
    label: "Contenus",
    icon: Upload,
    href: "/instructor/content",
  },
  {
    label: "Quiz & Exercices",
    icon: FileQuestion,
    href: "/instructor/quizzes",
  },
  {
    label: "Mes Apprenants",
    icon: Users,
    href: "/instructor/students",
  },
  {
    label: "Certificats",
    icon: Award,
    href: "/instructor/certificates",
  },
  {
    label: "Statistiques",
    icon: BarChart3,
    href: "/instructor/analytics",
  },
  {
    label: "Paramètres",
    icon: Settings,
    href: "/instructor/settings",
  },
]

