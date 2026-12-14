<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-brand-darkest/60 p-4">
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-panel-title"
      class="w-full max-w-md space-y-5 rounded border-2 border-black bg-brand-cream p-6"
    >
      <div class="flex items-start justify-between gap-4">
        <div class="space-y-1">
          <h2 id="login-panel-title" class="text-2xl font-bold text-brand-darkest">Log in</h2>
          <p class="text-sm text-brand-muted">Order food and track your deliveries.</p>
        </div>
        <button
          type="button"
          aria-label="Close login"
          class="text-2xl leading-none text-brand-darkest"
        >
          ×
        </button>
      </div>

      <div role="tablist" aria-label="Login type" class="grid grid-cols-2 gap-2">
        <button
          type="button"
          role="tab"
          aria-selected="true"
          class="rounded border-2 border-black bg-brand-deep px-4 py-2 font-bold text-brand-cream"
        >
          User
        </button>
        <button
          type="button"
          role="tab"
          aria-selected="false"
          class="rounded border-2 border-black bg-transparent px-4 py-2 font-bold text-brand-darkest"
        >
          Admin
        </button>
      </div>

      <form class="space-y-3">
        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold text-brand-darkest">Email</span>
          <input
            type="email"
            autocomplete="username"
            class="rounded border border-gray-400 bg-white px-3 py-2 focus:border-brand-deep focus:outline-none"
          />
        </label>

        <label class="flex flex-col gap-1">
          <span class="text-sm font-bold text-brand-darkest">Password</span>
          <input
            type="password"
            autocomplete="current-password"
            class="rounded border border-gray-400 bg-white px-3 py-2 focus:border-brand-deep focus:outline-none"
          />
        </label>

        <button
          type="submit"
          class="w-full rounded border border-black bg-brand-deep px-4 py-2 font-bold text-brand-cream"
        >
          Log in as user
        </button>
      </form>
    </div>
  </div>
</template>
