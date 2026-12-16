<template>
  <section class="space-y-8">
    <div class="space-y-2">
      <RouterLink to="/resturants" class="text-sm underline"
        >← All restaurants</RouterLink
      >

      <p v-if="loading" class="text-sm text-gray-600" role="status">
        Loading restaurant…
      </p>

      <div
        v-else-if="error"
        class="space-y-2 rounded border-2 border-red-700 p-4"
        role="alert"
      >
        <p class="text-red-700">Could not load this restaurant: {{ error }}</p>
        <button
          type="button"
          class="rounded border border-black px-3 py-1 font-bold"
          @click="load"
        >
          Try again
        </button>
      </div>

      <template v-else-if="restaurant">
        <h1 class="text-2xl font-bold">{{ restaurant.name }}</h1>
        <p class="text-sm">
          {{ restaurant.category }} · ★ {{ averageRating }} ·
          {{ restaurant.isOpen ? 'Open' : 'Closed' }}
        </p>
        <p class="text-sm text-gray-600">
          {{ restaurant.address }} · {{ restaurant.phone }}
        </p>
      </template>
    </div>

    <template v-if="restaurant">
      <div class="space-y-3">
        <h2 class="text-lg font-bold">Menu</h2>

        <p v-if="menuItems.length === 0" class="text-sm text-gray-600">
          No menu items yet.
        </p>

        <ul v-else class="grid gap-3 sm:grid-cols-2">
          <li
            v-for="item in menuItems"
            :key="item._id"
            class="flex flex-col justify-between gap-3 rounded border-2 border-black p-4"
          >
            <div>
              <p class="font-bold">{{ item.name }}</p>
              <p class="text-sm text-gray-600">{{ item.description }}</p>
            </div>
            <div class="flex items-center justify-between">
              <span class="font-bold">{{ formatPrice(item.price) }}</span>
              <button
                type="button"
                class="rounded border border-black bg-black px-3 py-1 font-bold text-white disabled:opacity-40"
                :disabled="!canOrder(item)"
                @click="addToCart(item)"
              >
                {{ item.isAvailable ? 'Add to cart' : 'unavailable' }}
              </button>
            </div>
          </li>
        </ul>

        <p class="min-h-5 text-sm" role="status">{{ lastAdded }}</p>
      </div>

      <div class="space-y-3">
        <h2 class="text-lg font-bold">Reviews</h2>

        <p v-if="reviews.length === 0" class="text-sm text-gray-600">
          No reviews yet.
        </p>

        <article
          v-for="review in reviews"
          :key="review._id"
          class="space-y-1 rounded border-2 border-black p-4"
        >
          <p class="text-sm">
            ★ {{ review.rating }} · {{ review.customerName }}
          </p>
          <p>{{ review.comment }}</p>
        </article>
      </div>
    </template>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { getRestaurant } from '@/services/restaurantService.js';
import { getMenuItemsForRestaurant } from '@/services/menuItemService.js';
import { getReviewsForRestaurant } from '@/services/reviewService.js';
import { useCartStore } from '@/stores/cart.js';

const route = useRoute();
const cart = useCartStore();

const restaurant = ref(null);
const menuItems = ref([]);
const reviews = ref([]);
const loading = ref(false);
const error = ref('');
const lastAdded = ref('');

const currency = new Intl.NumberFormat('en-US', {
  //it look more pro , format currency
  style: 'currency',
  currency: 'USD',
});
const formatPrice = (value) => currency.format(value);

const averageRating = computed(() =>
  (restaurant.value?.rating ?? 0).toFixed(1),
);

// Items can be ordered only when the item is available and the restaurant is open.
const canOrder = (item) => item.isAvailable && restaurant.value?.isOpen;

function addToCart(item) {
  cart.addItem(item);
  lastAdded.value = `Added ${item.name} to your cart.`;
}

// Each load gets a number. If the user opens another restaurant while this one is
// still loading, the older response is ignored.
let latestLoad = 0;

async function load() {
  const id = route.params.id;
  const loadId = ++latestLoad;

  loading.value = true;
  error.value = '';
  restaurant.value = null;
  menuItems.value = [];
  reviews.value = [];
  lastAdded.value = '';

  try {
    const [restaurantData, items, reviewList] = await Promise.all([
      getRestaurant(id),
      getMenuItemsForRestaurant(id),
      getReviewsForRestaurant(id),
    ]);
    if (loadId !== latestLoad) return;
    restaurant.value = restaurantData.restaurant;
    menuItems.value = items;
    reviews.value = reviewList;
  } catch (err) {
    if (loadId !== latestLoad) return;
    error.value = err.message;
  } finally {
    if (loadId === latestLoad) loading.value = false;
  }
}

watch(() => route.params.id, load, { immediate: true });
</script>
