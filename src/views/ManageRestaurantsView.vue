<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-bold">Manage restaurants</h1>

    <div class="overflow-x-auto rounded border-2 border-black">
      <table class="w-full text-left">
        <thead class="border-b-2 border-black bg-gray-50">
          <tr>
            <th class="px-4 py-2">Name</th>
            <th class="px-4 py-2">Category</th>
            <th class="px-4 py-2">Rating</th>
            <th class="px-4 py-2">Status</th>
            <th class="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-gray-300">
            <td class="px-4 py-2 font-bold">Restaurant name</td>
            <td class="px-4 py-2">Category</td>
            <td class="px-4 py-2">★ 0.0</td>
            <td class="px-4 py-2">Open</td>
            <td class="px-4 py-2 space-x-3">
              <button type="button" class="underline">Edit</button>
              <button type="button" class="underline">Menu</button>
              <button type="button" class="text-red-600 underline">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="space-y-3 rounded border-2 border-black p-4">
      <h2 class="text-lg font-bold">Add a restaurant</h2>
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Name</span>
          <input type="text" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Category</span>
          <input type="text" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex items-center gap-2 sm:col-span-2">
          <input type="checkbox" />
          <span>Open for orders</span>
        </label>
      </div>
      <div class="flex justify-end">
        <button type="button" class="rounded border border-black bg-black px-4 py-2 font-bold text-white">
          Add restaurant
        </button>
      </div>
    </div>
  </section>
</template>
