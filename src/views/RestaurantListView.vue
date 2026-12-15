<template>
  <section class="space-y-6">
    <div class="space-y-1">
      <h1 class="text-2xl font-bold">Restaurants</h1>
      <p class="text-sm text-gray-600">Search by name, or change the sort order.</p>
    </div>

    <div class="grid gap-3 sm:grid-cols-[1fr_auto]">
      <label class="sr-only" for="restaurant-search">Search restaurants</label>
      <input
        id="restaurant-search"
        v-model="search"
        type="search"
        placeholder="Search by name"
        class="rounded border-2 border-black px-3 py-2"
      />

      <label class="sr-only" for="restaurant-sort">Sort restaurants</label>
      <select
        id="restaurant-sort"
        v-model="sortIndex"
        class="rounded border-2 border-black px-3 py-2"
      >
        <option v-for="(option, index) in SORT_OPTIONS" :key="option.label" :value="index">
          {{ option.label }}
        </option>
      </select>
    </div>

    <p v-if="loading" class="text-sm text-gray-600" role="status">Loading restaurants…</p>

    <div v-else-if="error" class="space-y-2 rounded border-2 border-red-700 p-4" role="alert">
      <p class="text-red-700">Could not load restaurants: {{ error }}</p>
      <button type="button" class="rounded border border-black px-3 py-1 font-bold" @click="reload">
        Try again
      </button>
    </div>

    <p v-else-if="items.length === 0" class="text-sm text-gray-600">
      No restaurants match your search.
    </p>

    <ul v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="restaurant in items" :key="restaurant._id">
        <RestaurantCard :restaurant="restaurant" />
      </li>
    </ul>

    <nav class="flex items-center justify-between gap-4" aria-label="Pagination">
      <button
        type="button"
        class="rounded border-2 border-black px-3 py-1 font-bold disabled:opacity-40"
        :disabled="loading || page <= 1"
        @click="goToPage(page - 1)"
      >
        Previous
      </button>
      <span class="text-sm">Page {{ page }} of {{ totalPages }}</span>
      <button
        type="button"
        class="rounded border-2 border-black px-3 py-1 font-bold disabled:opacity-40"
        :disabled="loading || page >= totalPages"
        @click="goToPage(page + 1)"
      >
        Next
      </button>
    </nav>
  </section>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useRestaurantsStore } from '@/stores/restaurants.js'
import RestaurantCard from '@/components/RestaurantCard.vue'

const PAGE_SIZE = 6
const SEARCH_DEBOUNCE_MS = 300//time user search///it improve api request 

// Each dropdown label maps to the sortBy/sortOrder values the API expects.
const SORT_OPTIONS = [
  { label: 'Name (A–Z)', sortBy: 'name', sortOrder: 'asc' },
  { label: 'Name (Z–A)', sortBy: 'name', sortOrder: 'desc' },
  { label: 'Rating (high to low)', sortBy: 'rating', sortOrder: 'desc' },
  { label: 'Rating (low to high)', sortBy: 'rating', sortOrder: 'asc' },
]

const restaurants = useRestaurantsStore()
const { items, loading, error, page, totalPages } = storeToRefs(restaurants)

const search = ref('')
const sortIndex = ref(0)

// Builds the query for one page from the current search and sort choices.
function buildFilters(pageNumber) {
  const { sortBy, sortOrder } = SORT_OPTIONS[sortIndex.value]
  return {
    page: pageNumber,
    limit: PAGE_SIZE,
    search: search.value.trim(),
    sortBy,
    sortOrder,
  }
}

function load(pageNumber) {
  restaurants.fetchAll(buildFilters(pageNumber))
}

function reload() {
  load(page.value)
}

function goToPage(pageNumber) {
  load(pageNumber)
}

// Wait for the user to pause typing before querying, to avoid one request per keystroke.
let searchTimer = null
watch(search, () => {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => load(1), SEARCH_DEBOUNCE_MS)
})

// A new sort order starts again from the first page.
watch(sortIndex, () => load(1))

onMounted(() => load(1))
onBeforeUnmount(() => clearTimeout(searchTimer))
</script>
