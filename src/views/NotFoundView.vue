<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-4 py-12 text-center">
    <p class="text-6xl font-bold">404</p>
    <h1 class="text-2xl font-bold">Page not found</h1>
    <p class="text-gray-700">The page you are looking for does not exist or has moved.</p>

    <div class="flex flex-wrap justify-center gap-4 pt-4">
      <RouterLink to="/" class="rounded border-2 border-black bg-black px-5 py-2 font-bold text-white">
        Go home
      </RouterLink>
      <RouterLink to="/resturants" class="rounded border-2 border-black px-5 py-2 font-bold">
        Browse restaurants
      </RouterLink>
    </div>
  </section>
</template>
