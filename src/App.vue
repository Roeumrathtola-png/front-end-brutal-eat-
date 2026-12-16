<script setup>
import AppLogo from '@/components/AppLogo.vue';
import { useTheme } from '@/composables/useTheme';

const { theme, toggleTheme } = useTheme();
</script>

<template>
  <nav
    class="flex flex-wrap items-center gap-6 border-b-2 p-4 font-bold transition-colors bg-brand-cream text-black border-black dark:bg-brand-darkest dark:text-brand-cream dark:border-brand-cream/40"
  >
    <RouterLink to="/">
      <AppLogo class="h-20 w-auto" />
    </RouterLink>
    <RouterLink to="/resturants" class="hover:opacity-70"
      >Restaurants</RouterLink
    >

    <RouterLink to="/orders" class="hover:opacity-70">My orders</RouterLink>
    <RouterLink to="/staff/orders" class="hover:opacity-70"
      >Order desk</RouterLink
    >
    <RouterLink to="/staff/restaurants" class="hover:opacity-70"
      >Manage restaurants</RouterLink
    >
    <RouterLink to="/staff/drivers" class="hover:opacity-70"
      >Drivers</RouterLink
    >

    <!-- ml-auto pushes this group to the far right; Night mode sits right after Cart -->
    <div class="ml-auto flex items-center gap-6">
      <RouterLink to="/cart" class="hover:opacity-70"> Cart </RouterLink>
    </div>

    <button
      type="button"
      class="flex items-center gap-2 rounded border-2 border-current px-3 py-1 text-sm font-bold transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2"
      :aria-label="
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      "
      :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
      @click="toggleTheme"
    >
      <!-- Sun icon shown in dark mode (click to go light) -->
      <svg
        v-if="theme === 'dark'"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="h-4 w-4"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
        />
      </svg>
      <!-- Moon icon shown in light mode (click to go dark) -->
      <svg
        v-else
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
    </button>
  </nav>
  <main class="mx-auto max-w-4xl p-4">
    <RouterView />
  </main>
</template>
