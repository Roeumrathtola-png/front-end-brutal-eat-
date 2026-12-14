<!-- TODO: build this screen. Use the Options API or the Composition API. -->
<template>
  <section class="mx-auto max-w-lg space-y-4">
    <h1 class="text-2xl font-bold">Edit review</h1>

    <div class="space-y-4 rounded border-2 border-black p-4">
      <p class="text-sm text-gray-600">Restaurant name</p>

      <label class="flex flex-col gap-1">
        <span class="font-bold">Rating</span>
        <select class="rounded border border-gray-400 px-3 py-2">
          <option value="5">★★★★★ (5)</option>
          <option value="4">★★★★ (4)</option>
          <option value="3">★★★ (3)</option>
          <option value="2">★★ (2)</option>
          <option value="1">★ (1)</option>
        </select>
      </label>

      <label class="flex flex-col gap-1">
        <span class="font-bold">Comment</span>
        <textarea rows="5" class="rounded border border-gray-400 px-3 py-2"></textarea>
      </label>

      <div class="flex justify-end gap-3">
        <button type="button" class="rounded border border-gray-400 px-4 py-2">Cancel</button>
        <button type="button" class="rounded border border-black bg-black px-4 py-2 font-bold text-white">
          Save changes
        </button>
      </div>
    </div>
  </section>
</template>
