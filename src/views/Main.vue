<!-- TODO: build this screen. Use the Options API or the Composition API. -->

<template>
  <section class="space-y-8 py-8 text-center">
    <div class="space-y-3">
      <h1 class="text-4xl font-bold ">Hungry? Get it delivered.</h1>
      <p class="mx-auto max-w-xl text-gray-700">
        Browse restaurants near you, build your order and track it all the way
        to your door.
      </p>
    </div>

    <div class="flex flex-wrap justify-center gap-4">
      <RouterLink
        to="/resturants"
        class="rounded border-2 border-black bg-black px-5 py-2 font-bold text-white"
      >
        Browse restaurants
      </RouterLink>
      <RouterLink
        to="/cart"
        class="rounded border-2 border-black px-5 py-2 font-bold"
      >
        View cart
      </RouterLink>
    </div>

    <div class="grid gap-4 text-left sm:grid-cols-3">
      <div class="rounded border-2 border-black p-4">
        <h2 class="font-bold">Pick a restaurant</h2>
        <p class="text-sm">Search by name or filter by category and rating.</p>
      </div>
      <div class="rounded border-2 border-black p-4">
        <h2 class="font-bold">Order your meal</h2>
        <p class="text-sm">
          Add menu items to your cart and check out in one step.
        </p>
      </div>
      <div class="rounded border-2 border-black p-4">
        <h2 class="font-bold">Track delivery</h2>
        <p class="text-sm">
          Follow your order from the kitchen to your driver.
        </p>
      </div>
    </div>
  </section>
</template>
