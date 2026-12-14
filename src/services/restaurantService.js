import { request } from './api.js'

// TODO: endpoints 2-5 (get one, create, update, delete).

// GET /api/restaurants (endpoint 1)
// Query: page, limit (1-100), sortBy, sortOrder, search. Returns { restaurants, hasNextPage, ... }.
export const getRestaurants = (query = {}) => {
  const params = new URLSearchParams(query)
  return request(`/restaurants?${params}`)
}

// Loads every restaurant by asking for pages of 100 until the API says there are no more.
export const getAllRestaurants = async () => {
  const restaurants = []
  let page = 1
  let hasNextPage = true

  while (hasNextPage) {
    const data = await getRestaurants({ page, limit: 100 })
    restaurants.push(...data.restaurants)
    hasNextPage = data.hasNextPage
    page += 1
  }

  return restaurants
}
