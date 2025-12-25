"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CoursePerformance } from "./course-performance"
import { UserGrowthChart } from "./user-growth-chart"
import { StatCard } from "@/components/shared/stat-card"
import { ReportCard } from "@/components/admin/reports/report-card"
import {
  TrendingUp,
  GraduationCap,
  Clock,
  Star,
  Users,
  BookOpen,
  BarChart3,
  FileText,
} from "lucide-react"

export function AnalyticsDashboard() {
  // Métriques spécifiques à l'analytics (différentes du dashboard principal)
  const analyticsMetrics = [
    {
      title: "Taux de complétion",
      value: "68%",
      change: "+5.2%",
      icon: GraduationCap,
      color: "text-[hsl(var(--success))]",
    },
    {
      title: "Temps moyen d'apprentissage",
      value: "4.2h",
      change: "Par semaine",
      icon: Clock,
      color: "text-[hsl(var(--warning))]",
    },
    {
      title: "Note moyenne",
      value: "4.7/5",
      change: "Basé sur 1,234 avis",
      icon: Star,
      color: "text-[hsl(var(--warning))]",
    },
    {
      title: "Taux d'engagement",
      value: "82.5%",
      change: "+3.1%",
      icon: TrendingUp,
      color: "text-[hsl(var(--warning))]",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Métriques Analytics - Spécifiques à cette page */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {analyticsMetrics.map((metric) => (
          <StatCard
            key={metric.title}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            icon={metric.icon}
            color={metric.color}
          />
        ))}
      </div>

      {/* Graphiques principaux */}
      <div className="grid gap-6 lg:grid-cols-2">
        <UserGrowthChart />
        <CoursePerformance />
      </div>

      {/* Onglets pour analyses détaillées */}
      <Tabs defaultValue="engagement" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-5">
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="retention">Rétention</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="conversion" className="hidden lg:block">Conversion</TabsTrigger>
          <TabsTrigger value="reports">Rapports</TabsTrigger>
        </TabsList>

        <TabsContent value="engagement" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold leading-tight">Engagement des Utilisateurs</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Temps passé, sessions, interactions et activité
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-6 rounded-lg border shadow-sm bg-card">
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">Temps moyen par session</p>
                  <p className="text-3xl font-bold leading-tight">24 min</p>
                  <p className="text-xs text-muted-foreground mt-2">+2.5% vs mois dernier</p>
                </div>
                <div className="p-6 rounded-lg border shadow-sm bg-card">
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">Sessions actives</p>
                  <p className="text-3xl font-bold leading-tight">1,234</p>
                  <p className="text-xs text-muted-foreground mt-2">+156 ce mois</p>
                </div>
                <div className="p-6 rounded-lg border shadow-sm bg-card">
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">Taux d'interaction</p>
                  <p className="text-3xl font-bold leading-tight">68.5%</p>
                  <p className="text-xs text-muted-foreground mt-2">+4.2% vs mois dernier</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="retention" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold leading-tight">Rétention des Utilisateurs</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Analyse des cohortes et taux de retour
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-6 rounded-lg border shadow-sm bg-card">
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">Taux de rétention J7</p>
                  <p className="text-3xl font-bold leading-tight">45.2%</p>
                  <p className="text-xs text-muted-foreground mt-2">+2.1% vs mois dernier</p>
                </div>
                <div className="p-6 rounded-lg border shadow-sm bg-card">
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">Taux de rétention J30</p>
                  <p className="text-3xl font-bold leading-tight">28.5%</p>
                  <p className="text-xs text-muted-foreground mt-2">+1.8% vs mois dernier</p>
                </div>
                <div className="p-6 rounded-lg border shadow-sm bg-card">
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">Taux de retour</p>
                  <p className="text-3xl font-bold leading-tight">62.3%</p>
                  <p className="text-xs text-muted-foreground mt-2">+3.5% vs mois dernier</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold leading-tight">Performance des Formations</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Analyse détaillée des formations les plus performantes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CoursePerformance />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold leading-tight">Funnel d'Engagement</CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Taux d'engagement par étape du parcours utilisateur
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border shadow-sm bg-card">
                  <span className="text-sm font-medium">Visiteurs</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-bold">10,000</span>
                    <span className="text-sm text-muted-foreground">100%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border shadow-sm bg-card">
                  <span className="text-sm font-medium">Inscriptions</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-bold">2,500</span>
                    <span className="text-sm text-muted-foreground">25%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border shadow-sm bg-card">
                  <span className="text-sm font-medium">Formations démarrées</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-bold">1,250</span>
                    <span className="text-sm text-muted-foreground">12.5%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border shadow-sm bg-card">
                  <span className="text-sm font-medium">Complétions</span>
                  <div className="flex items-center gap-4">
                    <span className="text-xl font-bold">850</span>
                    <span className="text-sm text-muted-foreground">8.5%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl font-semibold leading-tight flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Rapports
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Générez et exportez des rapports détaillés sur votre plateforme
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <ReportCard
                  reportType={{
                    id: "engagement",
                    title: "Rapport d'Engagement",
                    description: "Complétion, temps passé, scores et interactions",
                    icon: BarChart3,
                    color: "text-[hsl(var(--chart-1))]",
                  }}
                />
                <ReportCard
                  reportType={{
                    id: "users",
                    title: "Rapport Utilisateurs",
                    description: "Inscriptions, rétention, segmentation et croissance",
                    icon: Users,
                    color: "text-[hsl(var(--chart-2))]",
                  }}
                />
                <ReportCard
                  reportType={{
                    id: "courses",
                    title: "Rapport Formations",
                    description: "Performance, popularité et statistiques par formation",
                    icon: BookOpen,
                    color: "text-[hsl(var(--chart-3))]",
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
