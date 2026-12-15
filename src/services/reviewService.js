import { fetchAllPages } from './pagination.js'

/**
 * Returns the reviews written for one restaurant.
 *
 * The backend's review list ignores the restaurant id in the path, so every
 * review is fetched and the matches are kept here.
 *
 * @param {string} restaurantId
 * @returns {Promise<object[]>}
 */
export async function getReviewsForRestaurant(restaurantId) {
  const reviews = await fetchAllPages(
    `/restaurants/${encodeURIComponent(restaurantId)}/reviews`,
    'reviews',
  )
  return reviews.filter((review) => review.restaurant === restaurantId)
}
