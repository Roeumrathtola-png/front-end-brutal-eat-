import { request } from './api.js'
import { fetchAllPages } from './pagination.js'
import { toQueryString } from './queryString.js'

// Order API calls. Errors are thrown as Error objects carrying the server's message (see api.js).
// Functions that return one order hand back the order itself, not the { order } wrapper.
// Lists return the response body, which holds the orders and a `pagination` object.

/**
 * POST /api/orders (endpoint 11)
 * The server prices the order from the menu, so send only the customer details and item ids.
 * @param {{ customerName: string, customerPhone: string, restaurant: string, items: { menuItem: string, quantity: number }[] }} data
 * @returns {Promise<object>} the saved order
 */
export async function createOrder(data) {
  const body = await request('/orders', { method: 'POST', body: data })
  return body.order
}

/**
 * GET /api/orders (endpoint 12): one page at a time.
 * @param {{ page?: number, limit?: number }} [filters]
 * @returns {Promise<{ success: boolean, orders: object[], pagination: object }>}
 */
export function getOrders(filters = {}) {
  const query = toQueryString(filters)
  return request(`/orders${query ? `?${query}` : ''}`)
}

/**
 * GET /api/orders (endpoint 12): collects every order across all pages.
 * @returns {Promise<object[]>}
 */
export function getAllOrders() {
  return fetchAllPages('/orders', 'orders')
}

/** GET /api/orders/:id (endpoint 13) */
export async function getOrder(id) {
  const body = await request(`/orders/${encodeURIComponent(id)}`)
  return body.order
}

/**
 * PATCH /api/orders/:id/status (endpoint 14)
 * @param {string} id
 * @param {string} status
 * @returns {Promise<object>} the response body
 */
export function updateOrderStatus(id, status) {
  return request(`/orders/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: { status },
  })
}

/** DELETE /api/orders/:id (endpoint 15) */
export function deleteOrder(id) {
  return request(`/orders/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

/**
 * PATCH /api/orders/:id/driver (endpoint 25)
 * An order gets one driver, and only while it is pending or preparing.
 * @param {string} orderId
 * @param {string} driverId
 * @returns {Promise<object>} the updated order, with the driver's name and phone
 */
export async function assignDriverToOrder(orderId, driverId) {
  const body = await request(`/orders/${encodeURIComponent(orderId)}/driver`, {
    method: 'PATCH',
    body: { driver: driverId },
  })
  return body.data
}
