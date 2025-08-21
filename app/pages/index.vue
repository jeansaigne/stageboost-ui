<template>
  <div>
    <!-- Hero Section -->
    <section class="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
      <UContainer>
        <div class="text-center">
          <h1 class="text-5xl font-bold mb-6">
            Connectez étudiants et freelances
          </h1>
          <p class="text-xl mb-8 max-w-2xl mx-auto text-blue-100">
            Une plateforme innovante pour mettre en relation des étudiants en recherche
            de stages avec des freelances souhaitant déléguer certaines tâches.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <UButton
                to="/offers"
                size="xl"
                color="white"
                variant="solid"
                icon="i-heroicons-briefcase"
            >
              Voir les offres
            </UButton>
            <UButton
                to="/auth/register"
                size="xl"
                color="blue"
                variant="outline"
                icon="i-heroicons-user-plus"
            >
              S'inscrire gratuitement
            </UButton>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-white">
      <UContainer>
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">Pourquoi choisir StageBoost ?</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Une approche moderne pour faciliter les rencontres professionnelles
          </p>
        </div>

        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center p-6">
            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-academic-cap" class="w-8 h-8 text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Pour les étudiants</h3>
            <p class="text-gray-600">
              Trouvez des stages enrichissants auprès de freelances expérimentés
            </p>
          </div>

          <div class="text-center p-6">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-briefcase" class="w-8 h-8 text-green-600" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Pour les freelances</h3>
            <p class="text-gray-600">
              Déléguez vos tâches et formez la nouvelle génération
            </p>
          </div>

          <div class="text-center p-6">
            <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UIcon name="i-heroicons-heart" class="w-8 h-8 text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold mb-3">Gagnant-gagnant</h3>
            <p class="text-gray-600">
              Une relation bénéfique pour tous les participants
            </p>
          </div>
        </div>
      </UContainer>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-gray-50">
      <UContainer>
        <div class="text-center">
          <h2 class="text-3xl font-bold mb-4">Prêt à commencer ?</h2>
          <p class="text-gray-600 mb-8">
            Rejoignez notre communauté dès maintenant
          </p>
          <UButton
              to="/auth/register"
              size="xl"
              color="primary"
              icon="i-heroicons-arrow-right"
          >
            S'inscrire maintenant
          </UButton>
        </div>
      </UContainer>
    </section>
  </div>
</template>

<script setup lang="ts">
// SEO Meta
useHead({
  title: 'StageBoost - Connectez étudiants et freelances',
  meta: [
    {
      name: 'description',
      content: 'Plateforme innovante de mise en relation entre étudiants en recherche de stages et freelances souhaitant déléguer certaines tâches.'
    }
  ]
})
</script>