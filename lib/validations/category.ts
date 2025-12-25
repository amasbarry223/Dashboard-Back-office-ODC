import { z } from "zod"

export const categorySchema = z.object({
  name: z.string().min(1, "Le nom est requis").min(2, "Le nom doit contenir au moins 2 caractères"),
  description: z.string().min(1, "La description est requise"),
  color: z.string().min(1, "La couleur est requise"),
})

export type CategoryFormData = z.infer<typeof categorySchema>

