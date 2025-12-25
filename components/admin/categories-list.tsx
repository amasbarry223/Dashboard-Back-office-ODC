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
import { CategoryFormModal } from "@/components/shared/category-form-modal"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { ViewCategoryModal } from "./modals/view-category-modal"
import type { ColumnDef } from "@tanstack/react-table"
import { Eye, Edit, Trash2, Tag, BookOpen, FileText } from "lucide-react"
import type { CategoryFormData } from "@/lib/validations/category"

type Category = {
  id: number
  name: string
  description: string
  courses: number
  color: string
}

export function CategoriesList() {
  const addModal = useModal<Category>()
  const editModal = useModal<Category>()
  const deleteModal = useModal<Category>()
  const viewModal = useModal<Category>()

  const [categories, setCategories] = useState<Category[]>([
    {
      id: 1,
      name: "Développement Web",
      description: "Formations sur le développement web moderne",
      courses: 45,
      color: "bg-primary",
    },
    {
      id: 2,
      name: "Backend",
      description: "Formations sur les technologies backend",
      courses: 32,
      color: "bg-green-500",
    },
    {
      id: 3,
      name: "Data Science",
      description: "Formations en science des données et analyse",
      courses: 28,
      color: "bg-purple-500",
    },
    {
      id: 4,
      name: "Mobile",
      description: "Développement d'applications mobiles",
      courses: 19,
      color: "bg-orange-500",
    },
    {
      id: 5,
      name: "DevOps",
      description: "Pratiques DevOps et infrastructure",
      courses: 15,
      color: "bg-red-500",
    },
  ])

  const { searchQuery, setSearchQuery, filteredData } = useSearch<Category>({
    data: categories,
    searchKeys: ["name", "description"],
  })

  const handleAddCategory = (data: CategoryFormData) => {
    const newCategory: Category = {
      id: categories.length + 1,
      ...data,
      courses: 0,
    }
    setCategories([...categories, newCategory])
  }

  const handleUpdateCategory = (data: CategoryFormData) => {
    if (editModal.selectedItem) {
      setCategories(
        categories.map((cat) =>
          cat.id === editModal.selectedItem!.id ? { ...editModal.selectedItem, ...data } : cat
        )
      )
    }
  }

  const handleDeleteCategory = () => {
    if (deleteModal.selectedItem) {
      setCategories(categories.filter((cat) => cat.id !== deleteModal.selectedItem!.id))
    }
  }

  const columns: ColumnDef<Category>[] = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Catégorie",
        cell: ({ row }) => {
          const category = row.original
          return (
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${category.color}`} />
              <div>
                <div className="font-medium flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  {category.name}
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                  <FileText className="h-3.5 w-3.5" />
                  {category.description}
                </div>
              </div>
            </div>
          )
        },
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
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const category = row.original
          return (
            <ActionMenu
              actions={[
                {
                  label: "Voir détails",
                  icon: <Eye className="h-4 w-4" />,
                  onClick: () => viewModal.open(category),
                },
                {
                  label: "Modifier",
                  icon: <Edit className="h-4 w-4" />,
                  onClick: () => editModal.open(category),
                },
                {
                  label: "Supprimer",
                  icon: <Trash2 className="h-4 w-4" />,
                  onClick: () => deleteModal.open(category),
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
        title="Catégories"
        action={{
          label: "Ajouter une catégorie",
          onClick: () => addModal.open(),
        }}
      />

      <Card className="mt-6">
        <CardContent>
          <div className="mb-4">
            <SearchBar
              placeholder="Rechercher une catégorie..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <DataTable columns={columns} data={filteredData} searchValue={searchQuery} />
        </CardContent>
      </Card>

      <CategoryFormModal
        open={addModal.isOpen}
        onOpenChange={(open) => !open && addModal.close()}
        title="Ajouter une catégorie"
        description="Créez une nouvelle catégorie pour organiser les formations"
        onSubmit={handleAddCategory}
        submitLabel="Créer la catégorie"
      />

      {editModal.selectedItem && (
        <CategoryFormModal
          open={editModal.isOpen}
          onOpenChange={(open) => !open && editModal.close()}
          title="Modifier la catégorie"
          description="Modifiez les informations de la catégorie"
          defaultValues={editModal.selectedItem}
          onSubmit={handleUpdateCategory}
          submitLabel="Enregistrer les modifications"
        />
      )}

      {viewModal.selectedItem && (
        <ViewCategoryModal
          open={viewModal.isOpen}
          onOpenChange={(open) => !open && viewModal.close()}
          category={viewModal.selectedItem}
        />
      )}

      <ConfirmDialog
        open={deleteModal.isOpen}
        onOpenChange={(open) => !open && deleteModal.close()}
        onConfirm={handleDeleteCategory}
        title="Supprimer la catégorie"
        description={`Êtes-vous sûr de vouloir supprimer ${deleteModal.selectedItem?.name} ? Cette action est irréversible.`}
        confirmText="Supprimer"
        variant="destructive"
      />
    </>
  )
}
