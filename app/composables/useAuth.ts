// composables/useAuth.ts - FICHIER COMPLET À CRÉER
import type {LoginCredentials, RegisterData, User} from "~/models/user";

export const useAuth = () => {
  //const { $api } = useNuxtApp()
  const authStore = useAuthStore()

  // Propriétés réactives
  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const isStudent = computed(() => authStore.isStudent)
  const isFreelance = computed(() => authStore.isFreelance)

  // 🔹 FONCTION LOGIN
  const login = async (credentials: LoginCredentials) => {
    try {
      // Version mock pour le développement (remplace par ton API plus tard)
      const mockResponse: { access_token: string; user: User } = {
        access_token: 'mock-token-' + Date.now(),
        user: {
          id: '1',
          email: credentials.email,
          userType: 'student' as const,
          profile: {
            firstName: 'Jean',
            lastName: 'Dupont',
            avatarUrl: "Avatar Url",
            companyName: "Company name"
          }
        }
      }

      authStore.setAuth(mockResponse.access_token, mockResponse.user)
      return mockResponse

      // Version finale avec API (décommenter quand ton backend sera prêt)
      /*
      const response = await $api<{
        access_token: string
        user: User
      }>('/auth/login', {
        method: 'POST',
        body: credentials
      })

      authStore.setAuth(response.access_token, response.user)
      return response
      */
    } catch (error: any) {
      throw error
    }
  }

  // 🔹 FONCTION REGISTER
  const register = async (userData: RegisterData) => {
    try {
      // Version mock pour le développement
      const mockResponse: { access_token: string; user: User } = {
        access_token: 'mock-token-' + Date.now(),
        user: {
          id: '2',
          email: userData.email,
          userType: userData.userType,
          profile: {
            firstName: userData.firstName,
            lastName: userData.lastName,
            avatarUrl: "Avatar Url",
            companyName: "Company name"
          }
        }
      }

      // Simuler un délai d'API
      await new Promise(resolve => setTimeout(resolve, 1000))

      authStore.setAuth(mockResponse.access_token, mockResponse.user)
      return mockResponse

      // Version finale avec API (décommenter quand ton backend sera prêt)
      /*
      const response = await $api<{
        access_token: string
        user: User
      }>('/auth/register', {
        method: 'POST',
        body: userData
      })

      authStore.setAuth(response.access_token, response.user)
      return response
      */
    } catch (error) {
      throw error
    }
  }

  // 🔹 FONCTION LOGOUT
  const logout = async () => {
    authStore.clearAuth()
    await navigateTo('/')
  }

  // 🔹 FONCTION POUR RÉCUPÉRER L'UTILISATEUR ACTUEL
  const fetchCurrentUser = async () => {
    if (!authStore.token) return null

    try {
      // Mock pour le développement
      if (authStore.user) {
        return authStore.user
      }

      // Version finale avec API
      /*
      const response = await $api<User>('/auth/me')
      authStore.setUser(response)
      return response
      */
    } catch (error) {
      console.warn(error)
      authStore.clearAuth()
      return null
    }
  }

  // 🔹 RETOUR DE TOUTES LES FONCTIONS ET PROPRIÉTÉS
  return {
    // Propriétés réactives (lecture seule)
    isAuthenticated: readonly(isAuthenticated),
    user: readonly(user),
    isStudent: readonly(isStudent),
    isFreelance: readonly(isFreelance),

    // Fonctions
    login,           // ← fonction de connexion
    register,        // ← fonction d'inscription (VOILÀ D'OÙ ELLE VIENT !)
    logout,          // ← fonction de déconnexion
    fetchCurrentUser // ← fonction pour récupérer l'utilisateur
  }
}