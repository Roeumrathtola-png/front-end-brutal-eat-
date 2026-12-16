// The one function every service uses to call the backend.
// Pass a path that starts after /api, for example request('/restaurants?page=1').
// Most errors are sent as { success: false, message }; the order-driver endpoint uses { success: false, error }.
// Both are read, so the Error carries the server's text either way.
export async function request(path, options = {}) {
  const baseUrl = import.meta.env.VITE_API_URL
  if (!baseUrl) {
    throw new Error('VITE_API_URL is not set. Copy .env.example to .env and restart npm run dev')
  }

  const { body, headers, ...rest } = options
  const response = await fetch(`${baseUrl}/api${path}`, {
    ...rest,
    headers: body === undefined ? headers : { 'Content-Type': 'application/json', ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  // 204 No Content has no body to read
  if (response.status === 204) return null

  const data = await response.json().catch(() => null)
  if (response.status >= 400) {
    throw new Error(data?.message || data?.error || `Request failed with status ${response.status}`)
  }
  return data
}
