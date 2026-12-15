<script setup>
defineProps({
  restaurant: { type: Object, required: true },
})
</script>

<template>
  <RouterLink
    :to="`/restaurants/${restaurant._id}`"
    class="flex h-full flex-col gap-2 rounded border-2 border-black p-4 hover:opacity-80"
  >
    <div class="flex items-start justify-between gap-2">
      <h2 class="text-lg font-bold">{{ restaurant.name }}</h2>
      <span
        class="shrink-0 rounded border border-black px-2 py-0.5 text-xs font-bold"
      >
        {{ restaurant.isOpen ? 'Open' : 'Closed' }}
      </span>
    </div>
    <p class="text-sm text-gray-600">
      {{ restaurant.category }} · ★ {{ (restaurant.rating ?? 0).toFixed(1) }}
    </p>
    <p class="text-sm">{{ restaurant.address }}</p>
  </RouterLink>
</template>
