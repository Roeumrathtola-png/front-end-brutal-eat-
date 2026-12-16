import { request } from './api.js'
import { fetchAllPages } from './pagination.js'
import { toQueryString } from './queryString.js'

// Driver API calls. Errors are thrown as Error objects carrying the server's message (see api.js).
// Functions that return one driver hand back the driver itself, not the { driver } wrapper.
// Lists return the response body, which holds the drivers and a `pagination` object.

/**
 * GET /api/drivers (endpoint 21): one page at a time.
 * @param {{ page?: number, limit?: number, isAvailable?: boolean }} [filters]
 * @returns {Promise<{ success: boolean, drivers: object[], pagination: object }>}
 */
export function getDrivers(filters = {}) {
  const query = toQueryString(filters)
  return request(`/drivers${query ? `?${query}` : ''}`)
}

/**
 * GET /api/drivers (endpoint 21): collects every driver across all pages.
 * @returns {Promise<object[]>}
 */
export function getAllDrivers() {
  return fetchAllPages('/drivers', 'drivers')
}

/** GET /api/drivers/:id */
export async function getDriver(id) {
  const body = await request(`/drivers/${encodeURIComponent(id)}`)
  return body.driver
}

/**
 * POST /api/drivers (endpoint 22)
 * @param {{ name: string, phone: string, vehicle: string }} data
 * @returns {Promise<object>} the saved driver
 */
export async function createDriver(data) {
  const body = await request('/drivers', { method: 'POST', body: data })
  return body.driver
}

/**
 * PUT /api/drivers/:id (endpoint 23)
 * The Postman collection calls this PATCH, but the server route is PUT.
 * @param {string} id
 * @param {object} data fields to change
 * @returns {Promise<object>} the updated driver
 */
export async function updateDriver(id, data) {
  const body = await request(`/drivers/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: data,
  })
  return body.driver
}

/** DELETE /api/drivers/:id (endpoint 24) */
export function deleteDriver(id) {
  return request(`/drivers/${encodeURIComponent(id)}`, { method: 'DELETE' })
}
