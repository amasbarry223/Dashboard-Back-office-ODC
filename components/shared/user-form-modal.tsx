"use client"

import { ModalForm } from "@/components/ui/modal-form"
import { FormField } from "@/components/ui/form-field"
import { userSchema, type UserFormData } from "@/lib/validations/user"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

type UserFormModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  defaultValues?: Partial<UserFormData>
  onSubmit: (data: UserFormData) => void
  submitLabel?: string
}

export function UserFormModal({
  open,
  onOpenChange,
  title,
  description,
  defaultValues,
  onSubmit,
  submitLabel = "Enregistrer",
}: UserFormModalProps) {
  const form = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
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
      resolver={zodResolver(userSchema)}
    >
      {(formInstance) => (
        <>
          <FormField
            type="input"
            name="name"
            label="Nom complet"
            placeholder="Jean Dupont"
            register={formInstance.register}
            error={formInstance.formState.errors.name?.message}
          />
          <FormField
            type="input"
            name="email"
            label="Email"
            placeholder="jean.dupont@email.com"
            inputType="email"
            register={formInstance.register}
            error={formInstance.formState.errors.email?.message}
          />
          <FormField
            type="select"
            name="role"
            label="Rôle"
            control={formInstance.control}
            options={[
              { value: "Apprenant", label: "Apprenant" },
              { value: "Instructeur", label: "Instructeur" },
              { value: "Admin", label: "Administrateur" },
            ]}
            error={formInstance.formState.errors.role?.message}
          />
          <FormField
            type="select"
            name="status"
            label="Statut"
            control={formInstance.control}
            options={[
              { value: "Actif", label: "Actif" },
              { value: "Inactif", label: "Inactif" },
              { value: "Suspendu", label: "Suspendu" },
            ]}
            error={formInstance.formState.errors.status?.message}
          />
        </>
      )}
    </ModalForm>
  )
}

