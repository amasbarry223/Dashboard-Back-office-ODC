"use client"

import { ModalForm } from "@/components/ui/modal-form"
import { FormField } from "@/components/ui/form-field"
import { instructorSchema, type InstructorFormData } from "@/lib/validations/instructor"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

type InstructorFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  defaultValues?: Partial<InstructorFormData>
  onSubmit: (data: InstructorFormData) => void
  submitLabel?: string
}

export function InstructorFormModal({
  open,
  onOpenChange,
  title,
  description,
  defaultValues,
  onSubmit,
  submitLabel = "Enregistrer",
}: InstructorFormModalProps) {
  const form = useForm<InstructorFormData>({
    resolver: zodResolver(instructorSchema),
    defaultValues,
  })

  return (
    <ModalForm
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      defaultValues={defaultValues}
      onSubmit={onSubmit}
      submitLabel={submitLabel}
      resolver={zodResolver(instructorSchema)}
    >
      {(formInstance) => (
        <>
          <FormField
            type="input"
            name="name"
            label="Nom complet"
            placeholder="Jean Martin"
            register={formInstance.register}
            error={formInstance.formState.errors.name?.message}
          />
          <FormField
            type="input"
            name="email"
            label="Email"
            placeholder="jean.martin@email.com"
            inputType="email"
            register={formInstance.register}
            error={formInstance.formState.errors.email?.message}
          />
          <FormField
            type="input"
            name="specialization"
            label="Spécialisation"
            placeholder="Développement Web"
            register={formInstance.register}
            error={formInstance.formState.errors.specialization?.message}
          />
          <FormField
            type="select"
            name="status"
            label="Statut"
            control={formInstance.control}
            options={[
              { value: "Actif", label: "Actif" },
              { value: "Inactif", label: "Inactif" },
              { value: "En attente", label: "En attente" },
            ]}
            error={formInstance.formState.errors.status?.message}
          />
          <FormField
            type="textarea"
            name="bio"
            label="Biographie (optionnel)"
            placeholder="Description de l'instructeur..."
            register={formInstance.register}
            rows={3}
            error={formInstance.formState.errors.bio?.message}
          />
        </>
      )}
    </ModalForm>
  )
}

