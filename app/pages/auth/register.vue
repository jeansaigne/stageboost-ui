<template>
  <div>
    <UCard class="w-full">
      <template #header>
        <h1 class="text-2xl font-bold text-center">Inscription</h1>
        <p class="text-center text-gray-600 mt-2">
          Créez votre compte StageBoost gratuitement
        </p>
      </template>

      <UForm
          :schema="schema"
          :state="state"
          class="space-y-4"
          @submit="onSubmit"
      >
        <!-- Type d'utilisateur -->
        <UFormField label="Je suis" name="userType" required>
          <URadioGroup
              v-model="state.userType"
              variant="table"
              orientation="horizontal"
              :items="userTypeOptions"
              :ui="{ fieldset: 'flex space-x-4' }"
          />
        </UFormField>

        <USeparator />

        <!-- Informations de base -->
        <div class="grid grid-cols-2 gap-4">
          <UFormField label="Prénom" name="firstName" required>
            <UInput
                v-model="state.firstName"
                placeholder="Jean"
                size="lg"
            />
          </UFormField>

          <UFormField label="Nom" name="lastName" required>
            <UInput
                v-model="state.lastName"
                placeholder="Dupont"
                size="lg"
            />
          </UFormField>
        </div>

        <UFormField label="Email" name="email" required>
          <UInput
              v-model="state.email"
              type="email"
              placeholder="jean@email.com"
              icon="i-heroicons-envelope"
              size="lg"
              class="w-full"
          />
        </UFormField>

        <UFormField label="Mot de passe" name="password" required>
          <UInput
              v-model="state.password"
              type="password"
              placeholder="••••••••"
              icon="i-heroicons-lock-closed"
              size="lg"
              class="w-full"
          />
        </UFormField>

        <UFormField label="Confirmer le mot de passe" name="confirmPassword" required>
          <UInput
              v-model="state.confirmPassword"
              type="password"
              placeholder="••••••••"
              icon="i-heroicons-lock-closed"
              size="lg"
              class="w-full"
          />
        </UFormField>

        <!-- Conditions spécifiques selon le type -->
        <template v-if="state.userType === 'student'">
          <UFormField label="École/Université" name="school">
            <UInput
                v-model="state.school"
                placeholder="Université de Paris"
                size="lg"
                class="w-full"
            />
          </UFormField>

          <UFormField label="Niveau d'études" name="studyLevel">
            <USelectMenu
                v-model="state.studyLevel"
                :items="studyLevelOptions"
                placeholder="Sélectionnez votre niveau"
                size="lg"
                class="w-full"
            />
          </UFormField>
        </template>

        <template v-if="state.userType === 'freelance'">
          <UFormField label="Nom de l'entreprise" name="companyName">
            <UInput
                v-model="state.companyName"
                placeholder="Mon Entreprise SARL"
                size="lg"
                class="w-full"
            />
          </UFormField>
        </template>

        <!-- Acceptation des conditions -->
        <UFormField name="acceptTerms" required>
          <UCheckbox
              v-model="state.acceptTerms"
              required
          >
            <template #label>
              J'accepte les
              <ULink to="/legal/terms" target="_blank" class="text-primary">
                conditions d'utilisation
              </ULink>
              et la
              <ULink to="/legal/privacy" target="_blank" class="text-primary">
                politique de confidentialité
              </ULink>
            </template>
          </UCheckbox>
        </UFormField>

        <UButton
            type="submit"
            block
            size="lg"
            :loading="loading"
            :disabled="loading"
        >
          Créer mon compte
        </UButton>
      </UForm>

      <template #footer>
        <div class="text-center">
          <p class="text-sm text-gray-600">
            Déjà un compte ?
            <ULink to="/auth/login" class="text-primary font-medium">
              Se connecter
            </ULink>
          </p>
        </div>
      </template>
    </UCard>
  </div>
</template>

<script setup lang="ts">
import { z } from 'zod'
import type { FormSubmitEvent } from '#ui/types'

// Layout
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

// Validation schema
const schema = z.object({
  userType: z.enum(['student', 'freelance']),
  firstName: z.string().min(2, 'Le prénom doit contenir au moins 2 caractères'),
  lastName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
  confirmPassword: z.string(),
  school: z.string().optional(),
  studyLevel: z.string().optional(),
  companyName: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: 'Vous devez accepter les conditions d\'utilisation'
  })
}).refine((data) => data.password === data.confirmPassword, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmPassword"]
})

type Schema = z.output<typeof schema>

// State
const state = reactive({
  userType: 'student' as 'student' | 'freelance',
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  school: '',
  studyLevel: '',
  companyName: '',
  acceptTerms: false
})

const loading = ref(false)
const toast = useToast()

// Options
const userTypeOptions = [
  { label: 'Étudiant', value: 'student', description: 'Tu veux devenir plus fort' },
  { label: 'Freelance', value: 'freelance', description: 'Tu as du travail à offrir' },
]

const studyLevelOptions = [
  'Bac+1',
  'Bac+2 (BTS/DUT)',
  'Bac+3 (Licence)',
  'Bac+4',
  'Bac+5 (Master)',
  'Bac+8 (Doctorat)'
]

// Submit handler
async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true

  try {
    // TODO: Remplacer par l'appel API réel
    const { register } = useAuth()
    await register(event.data)

    toast.add({
      title: 'Inscription réussie',
      description: 'Votre compte a été créé avec succès !',
      color: 'success'
    })

    await navigateTo('/dashboard')

  } catch (error: any) {
    toast.add({
      title: 'Erreur d\'inscription',
      description: error.message || 'Une erreur est survenue',
      color: 'error'
    })
  } finally {
    loading.value = false
  }
}

// SEO
useHead({
  title: 'Inscription - StageBoost'
})
</script>