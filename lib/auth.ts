import type { User } from "@/types"
import { STORAGE_KEYS } from "@/constants/auth"

export const authService = {
  /**
   * Sauvegarde l'utilisateur dans le localStorage
   */
  saveUser(user: User): void {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    }
  },

  /**
   * Récupère l'utilisateur depuis le localStorage
   */
  getUser(): User | null {
    if (typeof window === "undefined") return null
    
    try {
      const storedUser = localStorage.getItem(STORAGE_KEYS.USER)
      if (!storedUser) return null
      
      return JSON.parse(storedUser) as User
    } catch (error) {
      console.error("Error parsing user from localStorage:", error)
      return null
    }
  },

  /**
   * Supprime l'utilisateur du localStorage
   */
  removeUser(): void {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.USER)
    }
  },

  /**
   * Vérifie si un utilisateur est connecté
   */
  isAuthenticated(): boolean {
    return this.getUser() !== null
  },
}

