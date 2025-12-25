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
import { UserFormModal } from "@/components/shared/user-form-modal"
import { ConfirmDialog } from "@/components/ui/confirm-dialog"
import { ViewUserModal } from "./modals/view-user-modal"
import type { ColumnDef } from "@tanstack/react-table"
import { Eye, Edit, Trash2, User, GraduationCap, Shield, Mail, Calendar, BookOpen } from "lucide-react"
import type { UserFormData } from "@/lib/validations/user"

type User = {
  id: number
  name: string
  email: string
  role: "Apprenant" | "Instructeur" | "Admin"
  status: "Actif" | "Inactif" | "Suspendu"
  joinedDate: string
  courses: number
  avatar?: string
}

export function UsersList() {
  const addModal = useModal<User>()
  const editModal = useModal<User>()
  const deleteModal = useModal<User>()
  const viewModal = useModal<User>()

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Marie Dupont",
      email: "marie.dupont@email.com",
      role: "Apprenant",
      status: "Actif",
      joinedDate: "12 Jan 2024",
      courses: 5,
      avatar: "/diverse-woman-portrait.png",
    },
    {
      id: 2,
      name: "Thomas Martin",
      email: "thomas.martin@email.com",
      role: "Instructeur",
      status: "Actif",
      joinedDate: "05 Fév 2024",
      courses: 12,
      avatar: "/man.jpg",
    },
    {
      id: 3,
      name: "Sophie Bernard",
      email: "sophie.bernard@email.com",
      role: "Apprenant",
      status: "Actif",
      joinedDate: "18 Mar 2024",
      courses: 3,
      avatar: "/diverse-woman-portrait.png",
    },
    {
      id: 4,
      name: "Lucas Petit",
      email: "lucas.petit@email.com",
      role: "Admin",
      status: "Actif",
      joinedDate: "22 Avr 2024",
      courses: 0,
    },
    {
      id: 5,
      name: "Emma Moreau",
      email: "emma.moreau@email.com",
      role: "Apprenant",
      status: "Inactif",
      joinedDate: "30 Mai 2024",
      courses: 1,
    },
  ])

  const { searchQuery, setSearchQuery, filteredData } = useSearch<User>({
    data: users,
    searchKeys: ["name", "email"],
  })

  const handleAddUser = (data: UserFormData) => {
    const newUser: User = {
      id: users.length + 1,
      ...data,
      joinedDate: new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" }),
      courses: 0,
    }
    setUsers([...users, newUser])
  }

  const handleUpdateUser = (data: UserFormData) => {
    if (editModal.selectedItem) {
      setUsers(
        users.map((user) =>
          user.id === editModal.selectedItem!.id ? { ...editModal.selectedItem, ...data } : user
        )
      )
    }
  }

  const handleDeleteUser = () => {
    if (deleteModal.selectedItem) {
      setUsers(users.filter((user) => user.id !== deleteModal.selectedItem!.id))
    }
  }

  const columns: ColumnDef<User>[] = useMemo(
    () => [
      {
        accessorKey: "name",
        header: "Utilisateur",
        cell: ({ row }) => {
          const user = row.original
          return (
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                <AvatarFallback>{user.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-medium flex items-center gap-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  {user.name}
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                  <Mail className="h-3.5 w-3.5" />
                  {user.email}
                </div>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "role",
        header: "Rôle",
        cell: ({ row }) => {
          const role = row.original.role
          return (
            <StatusBadge
              status={role}
              variant={role === "Admin" ? "default" : role === "Instructeur" ? "secondary" : "outline"}
            />
          )
        },
      },
      {
        accessorKey: "status",
        header: "Statut",
        cell: ({ row }) => <StatusBadge status={row.original.status} />,
      },
      {
        accessorKey: "joinedDate",
        header: "Date d'inscription",
        cell: ({ row }) => (
          <div className="flex items-center gap-1 text-sm">
            <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
            {row.original.joinedDate}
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
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
          const user = row.original
          return (
            <ActionMenu
              actions={[
                {
                  label: "Voir détails",
                  icon: <Eye className="h-4 w-4" />,
                  onClick: () => viewModal.open(user),
                },
                {
                  label: "Modifier",
                  icon: <Edit className="h-4 w-4" />,
                  onClick: () => editModal.open(user),
                },
                {
                  label: "Supprimer",
                  icon: <Trash2 className="h-4 w-4" />,
                  onClick: () => deleteModal.open(user),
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
        title="Utilisateurs"
        action={{
          label: "Ajouter un utilisateur",
          onClick: () => addModal.open(),
        }}
      />

      <Card className="mt-6">
        <CardContent>
          <div className="mb-4">
            <SearchBar
              placeholder="Rechercher par nom ou email..."
              value={searchQuery}
              onChange={setSearchQuery}
            />
          </div>
          <DataTable columns={columns} data={filteredData} searchValue={searchQuery} />
        </CardContent>
      </Card>

      <UserFormModal
        open={addModal.isOpen}
        onOpenChange={(open) => !open && addModal.close()}
        title="Ajouter un utilisateur"
        description="Créez un nouveau compte utilisateur sur la plateforme"
        onSubmit={handleAddUser}
        submitLabel="Créer l'utilisateur"
      />

      {editModal.selectedItem && (
        <UserFormModal
          open={editModal.isOpen}
          onOpenChange={(open) => !open && editModal.close()}
          title="Modifier l'utilisateur"
          description="Modifiez les informations de l'utilisateur"
          defaultValues={editModal.selectedItem}
          onSubmit={handleUpdateUser}
          submitLabel="Enregistrer les modifications"
        />
      )}

      {viewModal.selectedItem && (
        <ViewUserModal
          open={viewModal.isOpen}
          onOpenChange={(open) => !open && viewModal.close()}
          user={viewModal.selectedItem}
        />
      )}

      <ConfirmDialog
        open={deleteModal.isOpen}
        onOpenChange={(open) => !open && deleteModal.close()}
        onConfirm={handleDeleteUser}
        title="Supprimer l'utilisateur"
        description={`Êtes-vous sûr de vouloir supprimer ${deleteModal.selectedItem?.name} ? Cette action est irréversible.`}
        confirmText="Supprimer"
        variant="destructive"
      />
    </>
  )
}
