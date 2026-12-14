<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import RestaurantCard from '@/components/RestaurantCard.vue';
import { getAllRestaurants } from '@/services/restaurantService';

const PAGE_SIZE = 6;

const SORT_OPTIONS = {
  name: { label: 'Name A–Z', compare: (a, b) => a.name.localeCompare(b.name) },
  rating: {
    label: 'Rating: high to low',
    compare: (a, b) => b.rating - a.rating,
  },
};

// ---- Data from the API ----
const restaurants = ref([]);
const isLoading = ref(false);
const loadError = ref('');

// ---- Controls ----
const search = ref('');
const category = ref('all');
const sortKey = ref('name');
const page = ref(1);

// ---- Derived data ----
const categories = computed(() =>
  [...new Set(restaurants.value.map((r) => r.category))].sort(),
);

const filteredRestaurants = computed(() => {
  const term = search.value.trim().toLowerCase();

  return restaurants.value
    .filter((r) => r.name.toLowerCase().includes(term))
    .filter((r) => category.value === 'all' || r.category === category.value)
    .sort(SORT_OPTIONS[sortKey.value].compare);
});

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredRestaurants.value.length / PAGE_SIZE)),
);

const pageRestaurants = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return filteredRestaurants.value.slice(start, start + PAGE_SIZE);
});

// ---- Actions ----
// A new search or filter starts again from page 1
watch([search, category, sortKey], () => {
  page.value = 1;
});

const previousPage = () => {
  if (page.value > 1) page.value -= 1;
};

const nextPage = () => {
  if (page.value < totalPages.value) page.value += 1;
};

async function loadRestaurants() {
  isLoading.value = true;
  loadError.value = '';
  try {
    restaurants.value = await getAllRestaurants();
  } catch (error) {
    loadError.value = error.message;
  } finally {
    isLoading.value = false;
  }
}

onMounted(loadRestaurants);
</script>

<template>
  <section class="space-y-4">
    <div class="flex flex-wrap gap-3">
      <input
        v-model="search"
        type="search"
        placeholder="Search by name..."
        aria-label="Search by name"
        class="min-w-0 flex-1 rounded border border-gray-400 px-3 py-2"
      />

      <select
        v-model="category"
        aria-label="Category"
        class="rounded border border-gray-400 px-3 py-2"
      >
        <option value="all">All categories</option>
        <option v-for="name in categories" :key="name" :value="name">
          {{ name }}
        </option>
      </select>

      <select
        v-model="sortKey"
        aria-label="Sort"
        class="rounded border border-gray-400 px-3 py-2"
      >
        <option v-for="(option, key) in SORT_OPTIONS" :key="key" :value="key">
          {{ option.label }}
        </option>
      </select>
    </div>

    <p v-if="isLoading">Loading restaurants...</p>
    <p v-else-if="loadError" role="alert" class="text-red-600">
      Could not load restaurants: {{ loadError }}
    </p>
    <p v-else-if="pageRestaurants.length === 0">
      No restaurants match your search.
    </p>

    <ul v-else class="grid gap-3 sm:grid-cols-2">
      <li v-for="restaurant in pageRestaurants" :key="restaurant._id">
        <RestaurantCard :restaurant="restaurant" />
      </li>
    </ul>

    <nav
      v-if="!isLoading && !loadError"
      aria-label="Pagination"
      class="flex items-center justify-center gap-4"
    >
      <button
        type="button"
        :disabled="page === 1"
        class="rounded border border-gray-400 px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
        @click="previousPage"
      >
        ← Previous
      </button>
      <span>Page {{ page }} of {{ totalPages }}</span>
      <button
        type="button"
        :disabled="page === totalPages"
        class="rounded border border-black px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
        @click="nextPage"
      >
        Next →
      </button>
    </nav>
  </section>
</template>
