<template>
  <footer class="bg-gray-900 text-white py-12 mt-auto">
    <UContainer>
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Logo et description -->
        <div class="col-span-1">
          <h3 class="text-xl font-bold mb-4">StageBoost</h3>
          <p class="text-gray-400 text-sm">
            Plateforme de mise en relation entre étudiants et freelances
          </p>
        </div>

        <!-- Liens utiles -->
        <div>
          <h4 class="font-semibold mb-4">Liens utiles</h4>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/offers" class="text-gray-400 hover:text-white">Offres</NuxtLink></li>
            <li><NuxtLink to="/about" class="text-gray-400 hover:text-white">À propos</NuxtLink></li>
            <li><NuxtLink to="/contact" class="text-gray-400 hover:text-white">Contact</NuxtLink></li>
          </ul>
        </div>

        <!-- Légal -->
        <div>
          <h4 class="font-semibold mb-4">Légal</h4>
          <ul class="space-y-2 text-sm">
            <li><NuxtLink to="/legal/terms" class="text-gray-400 hover:text-white">CGU</NuxtLink></li>
            <li><NuxtLink to="/legal/privacy" class="text-gray-400 hover:text-white">Confidentialité</NuxtLink></li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="font-semibold mb-4">Contact</h4>
          <p class="text-gray-400 text-sm">
            contact@stageboost.fr
          </p>
        </div>
      </div>

      <div class="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
        <p>&copy; 2024 StageBoost. Tous droits réservés.</p>
      </div>
    </UContainer>
  </footer>
</template>