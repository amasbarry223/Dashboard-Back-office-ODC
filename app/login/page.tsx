"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LogIn, Mail, Lock, Shield, Eye, EyeOff, Loader2, Sparkles } from "lucide-react"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"
import { useRedirectIfAuthenticated } from "@/hooks/use-redirect"
import { DEMO_USERS } from "@/constants/auth"
import { redirectToDashboard } from "@/lib/navigation"
import { loginSchema, type LoginFormData } from "@/lib/validations/auth"
import { cn } from "@/lib/utils"

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  // Rediriger si déjà connecté
  useRedirectIfAuthenticated()

  const onSubmit = async (data: LoginFormData) => {
    setError("")
    setIsLoading(true)

    // Simulation d'une requête API
    setTimeout(() => {
      const user = DEMO_USERS.find(
        (u) => u.email === data.email && u.password === data.password
      )

      if (user) {
        const { password: _, ...userData } = user
        login(userData)
        redirectToDashboard(user.role, router)
      } else {
        setError("Email ou mot de passe incorrect")
        setIsLoading(false)
      }
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-orange-50/30 to-orange-100/20 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 p-4 md:p-6 lg:p-8 relative overflow-hidden">
      {/* Éléments décoratifs d'arrière-plan */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      {/* Container principal centré */}
      <div className="w-full max-w-sm relative z-10">
        <Card className="backdrop-blur-sm bg-card/95 border-2 shadow-2xl shadow-primary/5">
          <CardHeader className="space-y-3 pb-4">
            {/* Logo et titre */}
            <div className="flex flex-col items-center space-y-4">
              <Image 
                src="/logo.png" 
                alt="Logo E-Learning" 
                width={240} 
                height={90} 
                className="h-24 w-auto object-contain"
                priority
              />
              <div className="text-center space-y-1">
                <CardTitle className="text-xl font-semibold">Connexion</CardTitle>
                <CardDescription className="text-sm">
                  Connectez-vous pour accéder à votre espace
                </CardDescription>
              </div>
            </div>
          </CardHeader>

          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Champ Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Adresse email
                </Label>
                <div className="relative group">
                  <div
                    className={cn(
                      "absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200",
                      focusedField === "email" ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    <Mail className="h-5 w-5" />
                  </div>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        className={cn(
                          "pl-10 h-11 transition-all duration-200",
                          errors.email
                            ? "border-destructive focus-visible:ring-destructive"
                            : focusedField === "email"
                              ? "border-primary focus-visible:ring-primary"
                              : "border-input",
                          "focus-visible:ring-2 focus-visible:ring-offset-2"
                        )}
                        {...field}
                        value={field.value || ""}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        disabled={isLoading}
                        autoComplete="email"
                      />
                    )}
                  />
                </div>
                {errors.email && (
                  <p className="text-sm text-destructive flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
                    <span className="text-destructive">•</span>
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Champ Mot de passe */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Mot de passe
                </Label>
                <div className="relative group">
                  <div
                    className={cn(
                      "absolute left-3 top-1/2 -translate-y-1/2 transition-colors duration-200",
                      focusedField === "password" ? "text-primary" : "text-muted-foreground"
                    )}
                  >
                    <Lock className="h-5 w-5" />
                  </div>
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className={cn(
                          "pl-10 pr-10 h-11 transition-all duration-200",
                          errors.password
                            ? "border-destructive focus-visible:ring-destructive"
                            : focusedField === "password"
                              ? "border-primary focus-visible:ring-primary"
                              : "border-input",
                          "focus-visible:ring-2 focus-visible:ring-offset-2"
                        )}
                        {...field}
                        value={field.value || ""}
                        onFocus={() => setFocusedField("password")}
                        onBlur={() => setFocusedField(null)}
                        disabled={isLoading}
                        autoComplete="current-password"
                      />
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-10 w-10 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                    aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
                {errors.password && (
                  <p className="text-sm text-destructive flex items-center gap-1 animate-in fade-in slide-in-from-top-1">
                    <span className="text-destructive">•</span>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Message d'erreur */}
              {error && (
                <div className="text-sm text-destructive bg-destructive/10 border border-destructive/20 p-3 rounded-lg flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
                  <span className="text-destructive">•</span>
                  {error}
                </div>
              )}

              {/* Bouton de connexion */}
              <Button
                type="submit"
                className="w-full h-11 text-sm font-semibold shadow-lg hover:shadow-xl transition-all duration-200 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Connexion en cours...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-5 w-5" />
                    Se connecter
                  </>
                )}
              </Button>
            </form>

            {/* Comptes de démonstration */}
            <div className="mt-6 pt-4 border-t border-border/50">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                <p className="text-xs font-medium text-foreground">Comptes de démonstration</p>
              </div>
              <div className="space-y-2">
                <div className="group relative overflow-hidden rounded-lg border border-primary/20 bg-gradient-to-br from-primary/5 to-indigo-500/5 p-3 transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                  <div className="flex items-start gap-2.5">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Shield className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground mb-1">Administrateur</p>
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-muted-foreground font-mono break-all">
                          {DEMO_USERS[0].email}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-mono">
                          {DEMO_USERS[0].password}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="group relative overflow-hidden rounded-lg border border-primary/20 bg-gradient-to-br from-primary/5 to-indigo-500/5 p-3 transition-all duration-200 hover:border-primary/40 hover:shadow-sm">
                  <div className="flex items-start gap-2.5">
                    <div className="flex-shrink-0 mt-0.5">
                      <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors overflow-hidden">
                        <Image 
                          src="/logo.png" 
                          alt="Logo" 
                          width={16} 
                          height={16} 
                          className="h-4 w-4 object-contain"
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground mb-1">Formateur</p>
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-muted-foreground font-mono break-all">
                          {DEMO_USERS[1].email}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-mono">
                          {DEMO_USERS[1].password}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
