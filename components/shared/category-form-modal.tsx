"use client"

import { ModalForm } from "@/components/ui/modal-form"
import { FormField } from "@/components/ui/form-field"
import { categorySchema, type CategoryFormData } from "@/lib/validations/category"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

const colors = [
  { name: "Bleu", value: "bg-blue-500" },
  { name: "Vert", value: "bg-green-500" },
  { name: "Violet", value: "bg-purple-500" },
  { name: "Orange", value: "bg-orange-500" },
  { name: "Rouge", value: "bg-red-500" },
  { name: "Rose", value: "bg-pink-500" },
  { name: "Jaune", value: "bg-yellow-500" },
  { name: "Cyan", value: "bg-cyan-500" },
]

type CategoryFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  defaultValues?: Partial<CategoryFormData>
  onSubmit: (data: CategoryFormData) => void
  submitLabel?: string
}

export function CategoryFormModal({
  open,
  onOpenChange,
  title,
  description,
  defaultValues,
  onSubmit,
  submitLabel = "Enregistrer",
}: CategoryFormModalProps) {
  const form = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: { color: "bg-primary", ...defaultValues },
  })

  return (
    <ModalForm
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      defaultValues={{ color: "bg-primary", ...defaultValues }}
      onSubmit={onSubmit}
      submitLabel={submitLabel}
      resolver={zodResolver(categorySchema)}
    >
      {(formInstance) => (
        <>
          <FormField
            type="input"
            name="name"
            label="Nom de la catégorie"
            placeholder="Développement Web"
            register={formInstance.register}
            error={formInstance.formState.errors.name?.message}
          />
          <FormField
            type="textarea"
            name="description"
            label="Description"
            placeholder="Description de la catégorie..."
            register={formInstance.register}
            rows={3}
            error={formInstance.formState.errors.description?.message}
          />
          <FormField
            type="select"
            name="color"
            label="Couleur"
            control={formInstance.control}
            options={colors.map((c) => ({ value: c.value, label: c.name }))}
            error={formInstance.formState.errors.color?.message}
          />
        </>
      )}
    </ModalForm>
  )
}

