// stores/auth.ts
import { defineStore } from 'pinia'

interface User {
  id: string
  email: string
  userType: 'student' | 'freelance'
  profile?: {
    firstName: string
    lastName: string
    avatarUrl?: string
    companyName?: string
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: null as string | null,
    user: null as User | null,
  }),

  getters: {
    isAuthenticated: (state): boolean => !!state.token,
    isStudent: (state): boolean => state.user?.userType === 'student',
    isFreelance: (state): boolean => state.user?.userType === 'freelance',
  },

  actions: {
    setAuth(token: string, user: User) {
      this.token = token
      this.user = user
    },

    clearAuth() {
      this.token = null
      this.user = null
    },
  }
})