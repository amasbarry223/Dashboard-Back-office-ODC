"use client"

import { useState, useMemo } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { SearchBar } from "@/components/ui/search-bar"
import { DataTable } from "@/components/ui/data-table"
import { ActionMenu } from "@/components/ui/action-menu"
import { StatusBadge } from "@/components/ui/status-badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { useModal } from "@/hooks/use-modal"
import { useSearch } from "@/hooks/use-search"
import { InstructorFormModal } from "@/components/shared/instructor-form-modal"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { ViewInstructorModal } from "./modals/view-instructor-modal"
import type { ColumnDef } from "@tanstack/react-table"
import { Eye, Edit, Trash2, Mail, BookOpen, Users, Star, GraduationCap } from "lucide-react"
import type { InstructorFormData } from "@/lib/validations/instructor"

type Instructor = {
  id: number
  name: string
  email: string
  specialization: string
  courses: number
  students: number
  rating: number
  status: "Actif" | "Inactif" | "En attente"
  joinedDate: string
  avatar?: string
}

export function InstructorsList() {
  const addModal = useModal<Instructor>()
  const editModal = useModal<Instructor>()
  const deleteModal = useModal<Instructor>()
  const viewModal = useModal<Instructor>()

  const [instructors, setInstructors] = useState<Instructor[]>([
    {
      id: 1,
      name: "Jean Martin",
      email: "jean.martin@email.com",
      specialization: "Développement Web",
      courses: 12,
      students: 1250,
      rating: 4.8,
      status: "Actif",
      joinedDate: "15 Jan 2023",
      avatar: "/man.jpg",
    },
    {
      id: 2,
      name: "Sophie Dubois",
      email: "sophie.dubois@email.com",
      specialization: "Data Science",
      courses: 8,
      students: 890,
      rating: 4.9,
      status: "Actif",
      joinedDate: "20 Fév 2023",
      avatar: "/diverse-woman-portrait.png",
    },
    {
      id: 3,
      name: "Pierre Leroy",
      email: "pierre.leroy@email.com",
      specialization: "DevOps",
      courses: 5,
      students: 450,
      rating: 4.6,
      status: "Inactif",
      joinedDate: "10 Mar 2023",
    },
  ])

  const { searchQuery, setSearchQuery, filteredData } = useSearch<Instructor>({
    data: instructors,
    searchKeys: ["name", "email", "specialization"],
  })

  const handleAddInstructor = (data: InstructorFormData) => {
    const newInstructor: Instructor = {
      id: instructors.length + 1,
      ...data,
      courses: 0,
      students: 0,
      rating: 0,
      joinedDate: new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }),
    }
    setInstructors([...instructors, newInstructor])
  }

  const handleUpdateInstructor = (data: InstructorFormData) => {
    if (editModal.selectedItem) {
      setInstructors(
        instructors.map((inst) =>
          inst.id === editModal.selectedItem!.id ? { ...editModal.selectedItem, ...data } : inst
        )
      )
    }
  }

  const handleDeleteInstructor = () => {
    if (deleteModal.selectedItem) {
      setInstructors(instructors.filter((inst) => inst.id !== deleteModal.selectedItem!.id))
    }
  }

  const columns: ColumnDef<Instructor>[] = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Instructeur",
        cell: ({ row }) => {
          const instructor = row.original
          return (
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={instructor.avatar || "/placeholder.svg"} alt={instructor.name} />
                <AvatarFallback>{instructor.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium">{instructor.name}</div>
                <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                  <Mail className="h-3.5 w-3.5" />
                  {instructor.email}
                </div>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "specialization",
        header: "Spécialisation",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            {row.original.specialization}
          </div>
        ),
      },
      {
        accessorKey: "courses",
        header: "Formations",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4 text-muted-foreground" />
            {row.original.courses}
          </div>
        ),
      },
      {
        accessorKey: "students",
        header: "Apprenants",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4 text-muted-foreground" />
            {row.original.students}
          </div>
        ),
      },
      {
        accessorKey: "rating",
        header: "Note",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            {row.original.rating}
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "Statut",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const instructor = row.original
          return (
            <ActionMenu
              actions={[
                {
                  label: "Voir détails",
                  icon: <Eye className="h-4 w-4" />,
                  onClick: () => viewModal.open(instructor),
                },
                {
                  label: "Modifier",
                  icon: <Edit className="h-4 w-4" />,
                  onClick: () => editModal.open(instructor),
                },
                {
                  label: "Supprimer",
                  icon: <Trash2 className="h-4 w-4" />,
                  onClick: () => deleteModal.open(instructor),
                  variant: "destructive",
                },
              ]}
            />
          )
        },
      },
    ],
    [viewModal, editModal, deleteModal]
  )

  return (
    <>
      <PageHeader
        title="Instructeurs"
        action={{
          label: "Ajouter un instructeur",
          onClick: () => addModal.open(),
        }}
      />

      <Card className="mt-6">
        <CardContent>
          <div className="mb-4">
            <SearchBar
              placeholder="Rechercher un instructeur..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <DataTable columns={columns} data={filteredData} searchValue={searchQuery} />
        </CardContent>
      </Card>

      <InstructorFormModal
        open={addModal.isOpen}
        onOpenChange={(open) => !open && addModal.close()}
        title="Ajouter un instructeur"
        description="Créez un nouveau compte instructeur sur la plateforme"
        onSubmit={handleAddInstructor}
        submitLabel="Créer l'instructeur"
      />

      {editModal.selectedItem && (
        <InstructorFormModal
          open={editModal.isOpen}
          onOpenChange={(open) => !open && editModal.close()}
          title="Modifier l'instructeur"
          description="Modifiez les informations de l'instructeur"
          defaultValues={editModal.selectedItem}
          onSubmit={handleUpdateInstructor}
          submitLabel="Enregistrer les modifications"
        />
      )}

      {viewModal.selectedItem && (
        <ViewInstructorModal
          open={viewModal.isOpen}
          onOpenChange={(open) => !open && viewModal.close()}
          instructor={viewModal.selectedItem}
        />
      )}

      <ConfirmDialog
        open={deleteModal.isOpen}
        onOpenChange={(open) => !open && deleteModal.close()}
        onConfirm={handleDeleteInstructor}
        title="Supprimer l'instructeur"
        description={`Êtes-vous sûr de vouloir supprimer ${deleteModal.selectedItem?.name} ? Cette action est irréversible.`}
        confirmText="Supprimer"
        variant="destructive"
      />
    </>
  )
}
