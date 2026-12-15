import { request } from './api.js'

// Restaurant API calls. Each function returns the parsed JSON body and throws
// an Error carrying the server's message on failure (see api.js).
// State management lives in stores/restaurants.js, not here.

// Builds a query string, dropping empty values so the server never receives
// "undefined" or a blank parameter.
function toQueryString(params) {
  const entries = Object.entries(params).filter(
    ([, value]) => value !== undefined && value !== null && value !== '',
  )
  return new URLSearchParams(entries).toString()
}

/**
 * GET /api/restaurants :
 * this function is designed for one page at a time—ideal for UI tables, search bars, or paginated lists where the user controls the current page, sort order, or search query. EX page? : requird param page
 * @param {{ page?: number, limit?: number, sortBy?: string, sortOrder?: 'asc' | 'desc', search?: string }} [filters]
 * @returns {Promise<{ success: boolean, restaurants: object[], totalCount: number, page: number, totalPages: number }>}
 */
export function getAllRestaurants(filters = {}) {
  const query = toQueryString(filters)
  return request(`/restaurants${query ? `?${query}` : ''}`)
}

/** GET /api/restaurants/:id */
export function getRestaurant(id) {
  return request(`/restaurants/${encodeURIComponent(id)}`)
}

/** POST /api/restaurants */
export function createRestaurant(data) {
  return request('/restaurants', { method: 'POST', body: data })
}

/** PUT /api/restaurants/:id */
export function updateRestaurant(id, data) {
  return request(`/restaurants/${encodeURIComponent(id)}`, { method: 'PUT', body: data })
}

/** DELETE /api/restaurants/:id */
export function deleteRestaurant(id) {
  return request(`/restaurants/${encodeURIComponent(id)}`, { method: 'DELETE' })
}
