<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <NuxtLink to="/" class="text-3xl font-bold text-primary">
          StageBoost
        </NuxtLink>
        <p class="text-gray-600 mt-2">
          Connectez étudiants et freelances
        </p>
      </div>

      <slot />
    </div>
  </div>
</template>