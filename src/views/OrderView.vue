<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="mx-auto max-w-2xl space-y-6">
    <div>
      <RouterLink to="/orders" class="text-sm underline">← My orders</RouterLink>
      <h1 class="text-2xl font-bold">Order tracking</h1>
      <p class="text-sm text-gray-600">Order #0000 · Restaurant name</p>
    </div>

    <ol class="grid gap-2 sm:grid-cols-4">
      <li class="rounded border-2 border-black bg-black p-3 text-center text-sm font-bold text-white">
        Placed
      </li>
      <li class="rounded border-2 border-black bg-black p-3 text-center text-sm font-bold text-white">
        Preparing
      </li>
      <li class="rounded border-2 border-gray-300 p-3 text-center text-sm text-gray-400">
        On the way
      </li>
      <li class="rounded border-2 border-gray-300 p-3 text-center text-sm text-gray-400">
        Delivered
      </li>
    </ol>

    <div class="space-y-2 rounded border-2 border-black p-4">
      <h2 class="font-bold">Driver</h2>
      <p>Driver name · 000-000-0000</p>
    </div>

    <div class="space-y-2 rounded border-2 border-black p-4">
      <h2 class="font-bold">Items</h2>
      <ul class="divide-y divide-gray-300">
        <li class="flex justify-between py-2">
          <span>1× Item name</span>
          <span>$0.00</span>
        </li>
      </ul>
      <div class="flex justify-between border-t border-gray-300 pt-2 font-bold">
        <span>Total</span>
        <span>$0.00</span>
      </div>
    </div>
  </section>
</template>
