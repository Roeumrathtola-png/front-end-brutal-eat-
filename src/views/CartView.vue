<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-bold">Cart and checkout</h1>

    <div class="rounded border-2 border-black p-4">
      <h2 class="mb-3 text-lg font-bold">Your items</h2>

      <p v-if="itemCount === 0" class="py-3 text-gray-600">
        Your cart is empty.
      </p>

      <ul v-else class="divide-y divide-gray-300">
        <li
          v-for="line in items"
          :key="line.menuItemId"
          class="flex flex-wrap items-center justify-between gap-4 py-3"
        >
          <div>
            <p class="font-bold">{{ line.name }}</p>
            <!-- Shows the restaurant id until the store saves a restaurant name -->
            <p class="text-sm text-gray-600">{{ line.restaurantId }}</p>
          </div>
          <div class="flex items-center gap-2">
            <button
              type="button"
              class="rounded border border-gray-400 px-2 py-1"
              @click="setQuantity(line.menuItemId, line.quantity - 1)"
            >
              −
            </button>
            <span>{{ line.quantity }}</span>
            <button
              type="button"
              class="rounded border border-gray-400 px-2 py-1"
              @click="setQuantity(line.menuItemId, line.quantity + 1)"
            >
              +
            </button>
          </div>
          <p class="font-bold">{{ formatMoney(line.price * line.quantity) }}</p>
          <button
            type="button"
            class="text-sm underline"
            @click="removeItem(line.menuItemId)"
          >
            Remove
          </button>
        </li>
      </ul>
    </div>

    <div class="space-y-2 rounded border-2 border-black p-4">
      <div class="flex justify-between">
        <span>Subtotal</span>
        <span>{{ formatMoney(subtotal) }}</span>
      </div>
      <div class="flex justify-between">
        <span>Delivery fee</span>
        <span>{{ formatMoney(deliveryFee) }}</span>
      </div>
      <div class="flex justify-between border-t border-gray-300 pt-2 font-bold">
        <span>Total</span>
        <span>{{ formatMoney(total) }}</span>
      </div>
    </div>

    <form
      class="space-y-3 rounded border-2 border-black p-4"
      @submit.prevent="placeOrder"
    >
      <h2 class="text-lg font-bold">Delivery details</h2>

      <div class="grid gap-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Name</span>
          <input
            v-model="form.name"
            type="text"
            class="rounded border border-gray-400 px-3 py-2"
          />
          <span v-if="errors.name" class="text-sm text-red-600">{{
            errors.name
          }}</span>
        </label>

        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Phone</span>
          <input
            v-model="form.phone"
            type="tel"
            class="rounded border border-gray-400 px-3 py-2"
          />
          <span v-if="errors.phone" class="text-sm text-red-600">{{
            errors.phone
          }}</span>
        </label>

        <label class="flex flex-col gap-1 sm:col-span-2">
          <span class="text-sm font-bold">Address</span>
          <input
            v-model="form.address"
            type="text"
            class="rounded border border-gray-400 px-3 py-2"
          />
          <span v-if="errors.address" class="text-sm text-red-600">{{
            errors.address
          }}</span>
        </label>

        <label class="flex flex-col gap-1 sm:col-span-2">
          <span class="text-sm font-bold">Notes for the restaurant</span>
          <textarea
            v-model="form.notes"
            rows="3"
            class="rounded border border-gray-400 px-3 py-2"
          ></textarea>
        </label>
      </div>

      <p v-if="errors.cart" class="text-sm text-red-600">{{ errors.cart }}</p>
      <p v-if="submitError" class="text-sm text-red-600">{{ submitError }}</p>

      <button
        type="submit"
        :disabled="submitting"
        class="w-full rounded border border-black bg-black px-4 py-2 font-bold text-white disabled:opacity-50"
      >
        {{ submitting ? 'Placing order...' : 'Place order' }}
      </button>
    </form>
  </section>
</template>

<script>
import { mapState, mapActions } from 'pinia';
import { useCartStore } from '@/stores/cart.js';
import { createOrder } from '@/services/orderService.js';

export default {
  name: 'CartView',

  data() {
    return {
      form: { name: '', phone: '', address: '', notes: '' },
      errors: {},
      submitting: false,
      submitError: '',
      deliveryFee: 0, // placeholder: a constant for now, or from the API later
    };
  },

  computed: {
    // State and getters from the cart store, read-only in the view
    ...mapState(useCartStore, ['items', 'itemCount', 'subtotal']),

    total() {
      return this.subtotal + this.deliveryFee;
    },
  },

  methods: {
    // Store actions, called from the template and from placeOrder
    ...mapActions(useCartStore, ['setQuantity', 'removeItem', 'clear']),

    formatMoney(value) {
      return `$${value.toFixed(2)}`;
    },

    validate() {// check empty field when user input and through error
      const errors = {};
      if (!this.form.name.trim()) errors.name = 'Name is required.';
      if (!this.form.phone.trim()) errors.phone = 'Phone is required.';
      if (!this.form.address.trim()) errors.address = 'Address is required.';
      if (this.items.length === 0) {
        errors.cart = 'Your cart is empty.';
      } else if (new Set(this.items.map((line) => line.restaurantId)).size > 1) {
        // An order can only come from one restaurant
        errors.cart = 'Your cart has items from more than one restaurant. Place a separate order for each.';
      }
      this.errors = errors;
      return Object.keys(errors).length === 0;
    },

    async placeOrder() {
      this.submitError = '';
      if (!this.validate()) return;

      this.submitting = true;
      try {
        // The server prices the order from the menu, so the total is not sent
        const order = await createOrder({
          customerName: this.form.name.trim(),
          customerPhone: this.form.phone.trim(),
          restaurant: this.items[0].restaurantId,
          items: this.items.map((line) => ({
            menuItem: line.menuItemId,
            quantity: line.quantity,
          })),
        });
        this.clear(); // clear the cart only after the order is saved
        this.$router.push({ name: 'order', params: { id: order._id } });
      } catch (err) {
        this.submitError = 'Could not place your order. Please try again.';
      } finally {
        this.submitting = false;
      }
    },
  },
};
</script>
