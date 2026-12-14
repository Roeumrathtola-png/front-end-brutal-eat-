<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-bold">Order desk</h1>
      <select aria-label="Filter by status" class="rounded border border-gray-400 px-3 py-2">
        <option value="all">All statuses</option>
        <option value="placed">Placed</option>
        <option value="preparing">Preparing</option>
        <option value="ready">Ready for pickup</option>
        <option value="delivering">On the way</option>
        <option value="delivered">Delivered</option>
      </select>
    </div>

    <div class="overflow-x-auto rounded border-2 border-black">
      <table class="w-full text-left">
        <thead class="border-b-2 border-black bg-gray-50">
          <tr>
            <th class="px-4 py-2">Order</th>
            <th class="px-4 py-2">Customer</th>
            <th class="px-4 py-2">Restaurant</th>
            <th class="px-4 py-2">Total</th>
            <th class="px-4 py-2">Status</th>
            <th class="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="border-b border-gray-300">
            <td class="px-4 py-2 font-bold">#0000</td>
            <td class="px-4 py-2">Customer name</td>
            <td class="px-4 py-2">Restaurant name</td>
            <td class="px-4 py-2">$0.00</td>
            <td class="px-4 py-2">Placed</td>
            <td class="px-4 py-2">
              <button type="button" class="rounded border border-black px-3 py-1 font-bold">
                Next status
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
