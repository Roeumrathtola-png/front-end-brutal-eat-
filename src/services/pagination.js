import { request } from './api.js'

// The backend caps ?limit at 100 (see parsePagination in brutaleats-api/utils/helper.js)
const MAX_PAGE_SIZE = 100

/**
 * Collects every document from a paginated list endpoint by requesting each page in turn.
 * @param {string} path     Endpoint path after /api, e.g. '/menu-items'
 * @param {string} docsKey  Key that holds the documents in each response, e.g. 'menuItems'
 * @returns {Promise<object[]>}
 */
export async function fetchAllPages(path, docsKey) {
  const docs = []
  let page = 1
  let hasNextPage = true

  while (hasNextPage) {
    const query = new URLSearchParams({ page, limit: MAX_PAGE_SIZE })
    const data = await request(`${path}?${query}`)
    docs.push(...data[docsKey])

    // Some endpoints nest the page info under `pagination`; others keep it at the top level.
    hasNextPage = (data.pagination ?? data).hasNextPage
    page += 1
  }

  return docs
}
