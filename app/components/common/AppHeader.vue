<template>
  <header class="bg-white border-b border-gray-200">
    <UContainer>
      <nav class="flex items-center justify-between py-4">
        <!-- Logo -->
        <NuxtLink to="/" class="text-2xl font-bold text-primary">
          StageBoost
        </NuxtLink>

        <!-- Navigation -->
        <div class="hidden md:flex items-center space-x-6">
          <UButton to="/offers" variant="ghost">
            Offres
          </UButton>
          <UButton to="/about" variant="ghost">
            À propos
          </UButton>
        </div>

        <!-- Auth Buttons -->
        <div class="flex items-center space-x-3">
          <template v-if="!isAuthenticated">
            <UButton to="/auth/login" variant="ghost">
              Connexion
            </UButton>
            <UButton to="/auth/register" color="primary">
              Inscription
            </UButton>
          </template>

          <template v-else>
            <UButton to="/dashboard" variant="ghost" icon="i-heroicons-squares-2x2">
              Dashboard
            </UButton>

            <UDropdownMenu :items="userMenuItems">
              <UAvatar
                  :src="user?.profile?.avatarUrl"
                  :alt="user?.profile?.firstName"
                  size="sm"
              />
            </UDropdownMenu>
          </template>
        </div>
      </nav>
    </UContainer>
  </header>
</template>

<script setup lang="ts">
import {useAuth} from "~/composables/useAuth";

const { isAuthenticated, user, logout } = useAuth()

const userMenuItems = computed(() => [
  [{
    label: user.value?.email,
    slot: 'account',
    disabled: true
  }],
  [{
    label: 'Mon profil',
    icon: 'i-heroicons-user-circle',
    to: `/profile/${user.value?.id}`
  }],
  [{
    label: 'Déconnexion',
    icon: 'i-heroicons-arrow-left-on-rectangle',
    click: logout
  }]
])
</script>