<template>
  <div class="space-y-8">
    <!-- Welcome Section -->
    <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-8">
      <h1 class="text-3xl font-bold mb-2">
        Bonjour {{ user?.profile?.firstName || user?.email }} 👋
      </h1>
      <p class="text-blue-100">
        Bienvenue sur votre tableau de bord StageBoost
      </p>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <UCard>
        <div class="flex items-center">
          <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <UIcon name="i-heroicons-briefcase" class="w-6 h-6 text-blue-600" />
          </div>
          <div class="ml-4">
            <p class="text-2xl font-semibold">{{ stats.offers }}</p>
            <p class="text-gray-600">
              {{ isFreelance ? 'Mes offres' : 'Offres vues' }}
            </p>
          </div>
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center">
          <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <UIcon name="i-heroicons-document-text" class="w-6 h-6 text-green-600" />
          </div>
          <div class="ml-4">
            <p class="text-2xl font-semibold">{{ stats.applications }}</p>
            <p class="text-gray-600">
              {{ isFreelance ? 'Candidatures reçues' : 'Candidatures envoyées' }}
            </p>
          </div>
        </div>
      </UCard>

      <UCard>
        <div class="flex items-center">
          <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
            <UIcon name="i-heroicons-check-circle" class="w-6 h-6 text-purple-600" />
          </div>
          <div class="ml-4">
            <p class="text-2xl font-semibold">{{ stats.matches }}</p>
            <p class="text-gray-600">Matchs réussis</p>
          </div>
        </div>
      </UCard>
    </div>

    <!-- Quick Actions -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Actions pour freelances -->
      <div v-if="isFreelance">
        <h2 class="text-xl font-semibold mb-4">Actions rapides</h2>
        <div class="space-y-3">
          <UButton
              to="/dashboard/offers/create"
              block
              size="lg"
              icon="i-heroicons-plus"
          >
            Publier une nouvelle offre
          </UButton>

          <UButton
              to="/dashboard/applications"
              variant="outline"
              block
              icon="i-heroicons-inbox"
          >
            Voir les candidatures
          </UButton>
        </div>
      </div>

      <!-- Actions pour étudiants -->
      <div v-if="isStudent">
        <h2 class="text-xl font-semibold mb-4">Actions rapides</h2>
        <div class="space-y-3">
          <UButton
              to="/offers"
              block
              size="lg"
              icon="i-heroicons-magnifying-glass"
          >
            Parcourir les offres
          </UButton>

          <UButton
              to="/dashboard/applications"
              variant="outline"
              block
              icon="i-heroicons-document-text"
          >
            Mes candidatures
          </UButton>
        </div>
      </div>

      <!-- Recent Activity -->
      <div>
        <h2 class="text-xl font-semibold mb-4">Activité récente</h2>
        <UCard>
          <div class="space-y-4">
            <div v-for="activity in recentActivity" :key="activity.id" class="flex items-start space-x-3">
              <div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <p class="text-sm">{{ activity.description }}</p>
                <p class="text-xs text-gray-500">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </UCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Middleware
definePageMeta({
  middleware: 'auth'
})

const { user, isStudent, isFreelance } = useAuth()

// Mock data - à remplacer par de vraies données API
const stats = reactive({
  offers: 5,
  applications: 12,
  matches: 3
})

const recentActivity = ref([
  {
    id: 1,
    description: 'Nouvelle candidature pour "Développeur Frontend React"',
    time: 'Il y a 2 heures'
  },
  {
    id: 2,
    description: 'Votre profil a été consulté 5 fois',
    time: 'Il y a 1 jour'
  },
  {
    id: 3,
    description: 'Nouvelle offre correspondant à vos critères',
    time: 'Il y a 2 jours'
  }
])

// SEO
useHead({
  title: 'Dashboard - StageBoost'
})
</script>