<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
  restaurant: { type: Object, required: true },
});

// Open restaurants are links to their page; closed ones are shown dimmed and cannot be opened
const tag = computed(() => (props.restaurant.isOpen ? RouterLink : 'div'));
const linkAttrs = computed(() =>
  props.restaurant.isOpen
    ? { to: `/restaurants/${props.restaurant._id}` }
    : { 'aria-disabled': 'true' },
);
</script>

<template>
  <component
    :is="tag"
    v-bind="linkAttrs"
    class="block h-full rounded p-4"
    :class="
      restaurant.isOpen
        ? 'border-2 border-black hover:bg-amber-100'
        : 'border-2 border-dashed border-gray-300 text-gray-400'
    "
  >
    <h3 class="font-bold">{{ restaurant.name }}</h3>
    <p class="text-sm">
      {{ restaurant.category }} · ★ {{ restaurant.rating }} ·
      {{ restaurant.isOpen ? 'Open' : 'Closed' }}
    </p>
  </component>
</template>
