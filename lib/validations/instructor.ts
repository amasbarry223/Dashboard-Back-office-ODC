import { z } from "zod"

export const instructorSchema = z.object({
  name: z.string().min(1, "Le nom est requis").min(2, "Le nom doit contenir au moins 2 caractères"),
  email: z.string().min(1, "L'email est requis").email("Format d'email invalide"),
  specialization: z.string().min(1, "La spécialisation est requise"),
  status: z.enum(["Actif", "Inactif", "En attente"], {
    required_error: "Le statut est requis",
  }),
  bio: z.string().optional(),
})

export type InstructorFormData = z.infer<typeof instructorSchema>

