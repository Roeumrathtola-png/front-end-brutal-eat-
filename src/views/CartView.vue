<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-bold">Cart and checkout</h1>

    <div class="rounded border-2 border-black p-4">
      <h2 class="mb-3 text-lg font-bold">Your items</h2>
      <ul class="divide-y divide-gray-300">
        <li class="flex flex-wrap items-center justify-between gap-4 py-3">
          <div>
            <p class="font-bold">Item name</p>
            <p class="text-sm text-gray-600">Restaurant name</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="rounded border border-gray-400 px-2 py-1">−</button>
            <span>1</span>
            <button type="button" class="rounded border border-gray-400 px-2 py-1">+</button>
          </div>
          <p class="font-bold">$0.00</p>
          <button type="button" class="text-sm underline">Remove</button>
        </li>
      </ul>
    </div>

    <div class="space-y-2 rounded border-2 border-black p-4">
      <div class="flex justify-between">
        <span>Subtotal</span>
        <span>$0.00</span>
      </div>
      <div class="flex justify-between">
        <span>Delivery fee</span>
        <span>$0.00</span>
      </div>
      <div class="flex justify-between border-t border-gray-300 pt-2 font-bold">
        <span>Total</span>
        <span>$0.00</span>
      </div>
    </div>

    <div class="space-y-3 rounded border-2 border-black p-4">
      <h2 class="text-lg font-bold">Delivery details</h2>

      <div class="grid gap-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Name</span>
          <input type="text" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Phone</span>
          <input type="tel" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1 sm:col-span-2">
          <span class="text-sm font-bold">Address</span>
          <input type="text" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1 sm:col-span-2">
          <span class="text-sm font-bold">Notes for the restaurant</span>
          <textarea rows="3" class="rounded border border-gray-400 px-3 py-2"></textarea>
        </label>
      </div>

      <button type="button" class="w-full rounded border border-black bg-black px-4 py-2 font-bold text-white">
        Place order
      </button>
    </div>
  </section>
</template>
