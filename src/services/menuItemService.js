import { fetchAllPages } from './pagination.js';

/**
 * Returns the menu items that belong to one restaurant.
 *
 * The API has no restaurant filter yet, so every menu item is fetched and the
 * matches are kept here. This is fine for a small menu catalogue; a
 * `?restaurant=<id>` filter on the backend would remove the extra requests.
 *
 * @param {string} restaurantId
 * @returns {Promise<object[]>}
 */
export async function getMenuItemsForRestaurant(restaurantId) {
  const items = await fetchAllPages('/menu-items', 'menuItems');
  return items.filter((item) => item.restaurant === restaurantId);
}
