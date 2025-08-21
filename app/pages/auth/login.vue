<template>
  <div>
    <UCard class="w-full">
      <template #header>
        <h1 class="text-2xl font-bold text-center">Connexion</h1>
        <p class="text-center text-gray-600 mt-2">
          Connectez-vous à votre compte StageBoost
        </p>
      </template>

      <UForm
          :schema="schema"
          :state="state"
          @submit="onSubmit"
          class="space-y-4"
      >
        <UFormField label="Email" name="email" required>
          <UInput
              v-model="state.email"
              type="email"
              placeholder="votre@email.com"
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

        <div class="flex items-center justify-between">
          <UCheckbox
              v-model="state.remember"
              label="Se souvenir de moi"
          />
          <ULink to="/auth/forgot-password" class="text-sm text-primary">
            Mot de passe oublié ?
          </ULink>
        </div>

        <UButton
            type="submit"
            block
            size="lg"
            :loading="loading"
            :disabled="loading"
        >
          Se connecter
        </UButton>
      </UForm>

      <template #footer>
        <div class="text-center">
          <p class="text-sm text-gray-600">
            Pas encore de compte ?
            <ULink to="/auth/register" class="text-primary font-medium">
              S'inscrire gratuitement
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
  email: z.string().email('Email invalide'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères'),
  remember: z.boolean().default(false)
})

type Schema = z.output<typeof schema>

// State
const state = reactive({
  email: '',
  password: '',
  remember: false
})

const loading = ref(false)
const { login } = useAuth()
const toast = useToast()
const route = useRoute()

// Submit handler
async function onSubmit(event: FormSubmitEvent<Schema>) {
  loading.value = true

  try {
    await login(event.data)

    toast.add({
      title: 'Connexion réussie',
      description: 'Bienvenue sur StageBoost !',
      color: 'success'
    })

    // Redirection
    const redirect = route.query.redirect as string
    await navigateTo(redirect || '/dashboard')

  } catch (error: any) {
    toast.add({
      title: 'Erreur de connexion',
      description: error.message || 'Identifiants invalides',
      color: 'error'
    })
  } finally {
    loading.value = false
  }
}

// SEO
useHead({
  title: 'Connexion - StageBoost'
})
</script>