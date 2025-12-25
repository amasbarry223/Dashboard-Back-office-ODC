import { z } from "zod"

export const userSchema = z.object({
  name: z.string().min(1, "Le nom est requis").min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().min(1, "L'email est requis").email("Format d'email invalide"),
  role: z.enum(["Apprenant", "Instructeur", "Admin"], {
    required_error: "Le rôle est requis",
  }),
  status: z.enum(["Actif", "Inactif", "Suspendu"], {
    required_error: "Le statut est requis",
  }),
})

export type UserFormData = z.infer<typeof userSchema>

