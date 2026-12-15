import { defineStore } from 'pinia'

const STORAGE_KEY = 'brutaleats-cart'

// Reads the saved cart. A missing or corrupt value starts an empty cart.
function loadItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    // Each line: { menuItemId, name, price, restaurantId, quantity }
    items: loadItems(),
  }),

  getters: {
    itemCount: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: (state) =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  },

  actions: {
    addItem(menuItem) {
      const line = this.items.find((item) => item.menuItemId === menuItem._id)
      if (line) {
        line.quantity += 1
      } else {
        this.items.push({
          menuItemId: menuItem._id,
          name: menuItem.name,
          price: menuItem.price,
          restaurantId: menuItem.restaurant,
          quantity: 1,
        })
      }
      this.save()
    },

    setQuantity(menuItemId, quantity) {
      if (quantity < 1) return this.removeItem(menuItemId)
      const line = this.items.find((item) => item.menuItemId === menuItemId)
      if (line) {
        line.quantity = quantity
        this.save()
      }
    },

    removeItem(menuItemId) {
      this.items = this.items.filter((item) => item.menuItemId !== menuItemId)
      this.save()
    },

    clear() {
      this.items = []
      this.save()
    },

    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items))
      } catch {
        // Storage can be unavailable (privacy mode); the cart still works for this session
      }
    },
  },
})
