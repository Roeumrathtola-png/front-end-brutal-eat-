<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-8">
    <div>
      <RouterLink to="/resturants" class="text-sm underline">← All restaurants</RouterLink>
      <h1 class="text-2xl font-bold">Restaurant name</h1>
      <p class="text-sm">Category · ★ 0.0 · Open</p>
    </div>

    <div class="space-y-3">
      <h2 class="text-lg font-bold">Menu</h2>
      <ul class="grid gap-3 sm:grid-cols-2">
        <li class="flex flex-col justify-between gap-3 rounded border-2 border-black p-4">
          <div>
            <p class="font-bold">Item name</p>
            <p class="text-sm text-gray-600">Short description</p>
          </div>
          <div class="flex items-center justify-between">
            <span class="font-bold">$0.00</span>
            <button type="button" class="rounded border border-black bg-black px-3 py-1 font-bold text-white">
              Add to cart
            </button>
          </div>
        </li>
      </ul>
    </div>

    <div class="space-y-3">
      <h2 class="text-lg font-bold">Reviews</h2>
      <article class="space-y-1 rounded border-2 border-black p-4">
        <p class="text-sm">★ 0 · Reviewer name · Date</p>
        <p>Review comment goes here.</p>
        <div class="space-x-3 text-sm">
          <button type="button" class="underline">Edit</button>
          <button type="button" class="text-red-600 underline">Delete</button>
        </div>
      </article>
    </div>
  </section>
</template>
