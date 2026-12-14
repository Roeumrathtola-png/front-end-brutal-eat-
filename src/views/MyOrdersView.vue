<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-4">
    <h1 class="text-2xl font-bold">My orders</h1>

    <ul class="space-y-3">
      <li class="flex flex-wrap items-center justify-between gap-3 rounded border-2 border-black p-4">
        <div>
          <p class="font-bold">Restaurant name</p>
          <p class="text-sm text-gray-600">Placed on date · 2 items · $0.00</p>
        </div>
        <span class="rounded border border-gray-400 px-2 py-1 text-sm">Preparing</span>
        <button type="button" class="rounded border border-black px-3 py-1 font-bold">
          Track order
        </button>
      </li>
    </ul>

    <p class="text-center text-sm text-gray-600">You have no other orders.</p>
  </section>
</template>
