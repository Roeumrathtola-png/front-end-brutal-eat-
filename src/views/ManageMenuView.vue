<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <RouterLink to="/staff/restaurants" class="text-sm underline">← Back to restaurants</RouterLink>
        <h1 class="text-2xl font-bold">Manage menu</h1>
      </div>
    </div>

    <div class="overflow-x-auto rounded border-2 border-black">
      <table class="w-full text-left">
        <thead class="border-b-2 border-black bg-gray-50">
          <tr>
            <th class="px-4 py-2">Item</th>
            <th class="px-4 py-2">Description</th>
            <th class="px-4 py-2">Price</th>
            <th class="px-4 py-2">Available</th>
            <th class="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-gray-300">
            <td class="px-4 py-2 font-bold">Item name</td>
            <td class="px-4 py-2 text-sm">Short description</td>
            <td class="px-4 py-2">$0.00</td>
            <td class="px-4 py-2">Yes</td>
            <td class="px-4 py-2 space-x-3">
              <button type="button" class="underline">Edit</button>
              <button type="button" class="text-red-600 underline">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="space-y-3 rounded border-2 border-black p-4">
      <h2 class="text-lg font-bold">Add a menu item</h2>
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Name</span>
          <input type="text" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Price</span>
          <input type="number" step="0.01" min="0" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1 sm:col-span-2">
          <span class="text-sm font-bold">Description</span>
          <textarea rows="2" class="rounded border border-gray-400 px-3 py-2"></textarea>
        </label>
        <label class="flex items-center gap-2">
          <input type="checkbox" />
          <span>Available</span>
        </label>
      </div>
      <div class="flex justify-end">
        <button type="button" class="rounded border border-black bg-black px-4 py-2 font-bold text-white">
          Add item
        </button>
      </div>
    </div>
  </section>
</template>
