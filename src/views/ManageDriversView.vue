<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-bold">Manage drivers</h1>

    <div class="overflow-x-auto rounded border-2 border-black">
      <table class="w-full text-left">
        <thead class="border-b-2 border-black bg-gray-50">
          <tr>
            <th class="px-4 py-2">Name</th>
            <th class="px-4 py-2">Phone</th>
            <th class="px-4 py-2">Status</th>
            <th class="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-gray-300">
            <td class="px-4 py-2 font-bold">Driver name</td>
            <td class="px-4 py-2">000-000-0000</td>
            <td class="px-4 py-2">Available</td>
            <td class="px-4 py-2 space-x-3">
              <button type="button" class="underline">Edit</button>
              <button type="button" class="text-red-600 underline">Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="space-y-3 rounded border-2 border-black p-4">
      <h2 class="text-lg font-bold">Add a driver</h2>
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Name</span>
          <input type="text" class="rounded border border-gray-400 px-3 py-2" />
        </label>
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold">Phone</span>
          <input type="tel" class="rounded border border-gray-400 px-3 py-2" />
        </label>
      </div>
      <div class="flex justify-end">
        <button type="button" class="rounded border border-black bg-black px-4 py-2 font-bold text-white">
          Add driver
        </button>
      </div>
    </div>
  </section>
</template>
