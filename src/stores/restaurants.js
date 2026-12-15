import { defineStore } from 'pinia'
import { getAllRestaurants } from '@/services/restaurantService.js'

export const useRestaurantsStore = defineStore('restaurants', {
  state: () => ({
    items: [], // restaurants on the current page
    totalCount: 0, // matches across all pages
    page: 1,
    totalPages: 1,
    loading: false,
    error: '',
  }),

  actions: {
    async fetchAll(filters = {}) {
      this.loading = true
      this.error = ''
      try {
        // The API wraps the list in a paginated object, so unpack it here.
        const data = await getAllRestaurants(filters)
        this.items = data.restaurants
        this.totalCount = data.totalCount
        this.page = data.page
        this.totalPages = data.totalPages
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
  },
})
