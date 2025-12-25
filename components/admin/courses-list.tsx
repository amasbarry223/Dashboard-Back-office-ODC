"use client"

import { useState, useMemo } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { SearchBar } from "@/components/ui/search-bar"
import { DataTable } from "@/components/ui/data-table"
import { ActionMenu } from "@/components/ui/action-menu"
import { StatusBadge } from "@/components/ui/status-badge"
import { Card, CardContent } from "@/components/ui/card"
import { useModal } from "@/hooks/use-modal"
import { useSearch } from "@/hooks/use-search"
import { CourseBuilderWizard } from "@/components/admin/courses/course-builder-wizard"
import type { CourseBuilderFormData } from "@/lib/validations/course-builder"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { ViewCourseModal } from "./modals/view-course-modal"
import { CourseFormModal } from "@/components/shared/course-form-modal"
import type { ColumnDef } from "@tanstack/react-table"
import { Eye, Edit, Trash2, DollarSign, Users, Clock, Star, BookOpen } from "lucide-react"
import type { CourseFormData } from "@/lib/validations/course"

type Course = {
  id: number
  title: string
  instructor: string
  category: string
  students: number
  status: "Publié" | "Brouillon" | "En révision"
  duration: string
  rating: number
  thumbnail?: string
}

export function CoursesList() {
  const addModal = useModal<Course>()
  const editModal = useModal<Course>()
  const deleteModal = useModal<Course>()
  const viewModal = useModal<Course>()

  const [courses, setCourses] = useState<Course[]>([
    {
      id: 1,
      title: "Formation React Avancé",
      instructor: "Marie Dupont",
      category: "Développement Web",
      students: 450,
      status: "Publié",
      duration: "12h 30min",
      rating: 4.8,
    },
    {
      id: 2,
      title: "Formation Node.js Complet",
      instructor: "Thomas Martin",
      category: "Backend",
      students: 380,
      status: "Publié",
      duration: "15h 45min",
      rating: 4.6,
    },
    {
      id: 3,
      title: "Python pour Data Science",
      instructor: "Sophie Bernard",
      category: "Data Science",
      students: 520,
      status: "Publié",
      duration: "20h 15min",
      rating: 4.9,
    },
    {
      id: 4,
      title: "JavaScript ES6+",
      instructor: "Lucas Petit",
      category: "Développement Web",
      students: 620,
      status: "Publié",
      duration: "10h 00min",
      rating: 4.7,
    },
    {
      id: 5,
      title: "TypeScript Fondamentaux",
      instructor: "Emma Moreau",
      category: "Développement Web",
      students: 340,
      status: "En révision",
      duration: "8h 30min",
      rating: 4.5,
    },
  ])

  const { searchQuery, setSearchQuery, filteredData } = useSearch<Course>({
    data: courses,
    searchKeys: ["title", "instructor", "category"],
  })

  const handleAddCourse = (data: CourseFormData | CourseBuilderFormData) => {
    // Si c'est un CourseBuilderFormData, convertir en Course simple
    if ("structure" in data) {
      const builderData = data as CourseBuilderFormData
      const newCourse: Course = {
        id: courses.length + 1,
        title: builderData.title,
        instructor: builderData.instructor,
        category: builderData.category,
        duration: builderData.structure?.totalDuration || "0h 0min",
        status: builderData.status || "Brouillon",
        students: 0,
        rating: 0,
      }
      setCourses([...courses, newCourse])
    } else {
      const formData = data as CourseFormData
      const newCourse: Course = {
        id: courses.length + 1,
        ...formData,
        students: 0,
        rating: 0,
      }
      setCourses([...courses, newCourse])
    }
  }

  const handleUpdateCourse = (data: CourseFormData) => {
    if (editModal.selectedItem) {
      setCourses(
        courses.map((course) =>
          course.id === editModal.selectedItem!.id ? { ...editModal.selectedItem, ...data } : course
        )
      )
    }
  }

  const handleDeleteCourse = () => {
    if (deleteModal.selectedItem) {
      setCourses(courses.filter((course) => course.id !== deleteModal.selectedItem!.id))
    }
  }

  const columns: ColumnDef<Course>[] = useMemo(
    () => [
      {
        accessorKey: "title",
        header: "Formation",
        cell: ({ row }) => (
          <div className="font-medium flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-muted-foreground" />
            {row.original.title}
          </div>
        ),
      },
      {
        accessorKey: "instructor",
        header: "Instructeur",
      },
      {
        accessorKey: "category",
        header: "Catégorie",
      },
      {
        accessorKey: "students",
        header: "Étudiants",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4 text-muted-foreground" />
            {row.original.students}
          </div>
        ),
      },
      {
        accessorKey: "duration",
        header: "Durée",
        cell: ({ row }) => (
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4 text-muted-foreground" />
            {row.original.duration}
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
          const course = row.original
          return (
            <ActionMenu
              actions={[
                {
                  label: "Voir détails",
                  icon: <Eye className="h-4 w-4" />,
                  onClick: () => viewModal.open(course),
                },
                {
                  label: "Modifier",
                  icon: <Edit className="h-4 w-4" />,
                  onClick: () => editModal.open(course),
                },
                {
                  label: "Supprimer",
                  icon: <Trash2 className="h-4 w-4" />,
                  onClick: () => deleteModal.open(course),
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
        title="Formations"
        action={{
          label: "Ajouter une formation",
          onClick: () => addModal.open(),
        }}
      />

      <Card className="mt-6">
        <CardContent>
          <div className="mb-4">
            <SearchBar
              placeholder="Rechercher une formation..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <DataTable columns={columns} data={filteredData} searchValue={searchQuery} />
        </CardContent>
      </Card>

      <CourseBuilderWizard
        open={addModal.isOpen}
        onOpenChange={(open) => !open && addModal.close()}
        onComplete={handleAddCourse}
      />

      {editModal.selectedItem && (
        <CourseFormModal
          open={editModal.isOpen}
          onOpenChange={(open) => !open && editModal.close()}
          title="Modifier la formation"
          description="Modifiez les informations de la formation"
          defaultValues={editModal.selectedItem}
          onSubmit={handleUpdateCourse}
          submitLabel="Enregistrer les modifications"
        />
      )}

      {viewModal.selectedItem && (
        <ViewCourseModal
          open={viewModal.isOpen}
          onOpenChange={(open) => !open && viewModal.close()}
          course={viewModal.selectedItem}
        />
      )}

      <ConfirmDialog
        open={deleteModal.isOpen}
        onOpenChange={(open) => !open && deleteModal.close()}
        onConfirm={handleDeleteCourse}
        title="Supprimer la formation"
        description={`Êtes-vous sûr de vouloir supprimer ${deleteModal.selectedItem?.title} ? Cette action est irréversible.`}
        confirmText="Supprimer"
        variant="destructive"
      />
    </>
  )
}
