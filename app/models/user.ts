export interface User {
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

export interface LoginCredentials {
  email: string
  password: string
  remember?: boolean
}

export interface RegisterData {
  userType: 'student' | 'freelance'
  firstName: string
  lastName: string
  email: string
  password: string
  confirmPassword: string
  school?: string
  studyLevel?: string
  companyName?: string
  acceptTerms: boolean
}